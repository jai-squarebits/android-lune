import { type ApiError } from "@/types";
import { showToast } from "@/utils/toast";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import Constants from "expo-constants";
import { Platform } from "react-native";
import { API_BASE_URL, ENDPOINTS } from "./endpoints";

export interface ApiRequestConfig extends AxiosRequestConfig {
  successToast?: boolean;
  errorToast?: boolean;
}

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  DEVICE_UID: "deviceUid",
} as const;

export const TokenManager = {
  getAccessToken: () => AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN),
  getRefreshToken: () => AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN),
  getDeviceUid: () => AsyncStorage.getItem(STORAGE_KEYS.DEVICE_UID),

  setTokens: async (
    accessToken: string,
    refreshToken: string,
    deviceUid?: string,
  ) => {
    if (!accessToken || !refreshToken) {
      console.error("TokenManager: Attempted to set null/undefined tokens", {
        accessToken: !!accessToken,
        refreshToken: !!refreshToken,
      });
      throw new Error("Invalid tokens received from server");
    }

    try {
      const pairs: [string, string][] = [
        [STORAGE_KEYS.ACCESS_TOKEN, String(accessToken)],
        [STORAGE_KEYS.REFRESH_TOKEN, String(refreshToken)],
      ];

      if (deviceUid) {
        pairs.push([STORAGE_KEYS.DEVICE_UID, String(deviceUid)]);
      }

      await AsyncStorage.multiSet(pairs);
      console.log("TokenManager: Session data saved successfully");
    } catch (error) {
      console.error("TokenManager: Error saving session data", error);
      throw error;
    }
  },

  clearTokens: async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
      ]);
    } catch (error) {
      console.error("TokenManager: Error clearing tokens", error);
    }
  },
};

const normalizeError = (error: AxiosError): ApiError => {
  if (!error.response) {
    if (error.code === "ECONNABORTED") {
      return {
        message: "Request timed out. Please check your connection.",
        status: null,
        code: "TIMEOUT",
      };
    }
    if (error.code === "ERR_NETWORK") {
      return {
        message: "No internet connection. Please check your network.",
        status: null,
        code: "NETWORK_ERROR",
      };
    }
    return {
      message: "Unexpected network error.",
      status: null,
      code: "UNKNOWN_NETWORK",
    };
  }

  const status = error.response.status;
  const responseData: any = error.response.data;
  const serverMessage =
    responseData?.message ||
    responseData?.error ||
    responseData?.msg ||
    "Something went wrong.";

  const codeMap: Record<number, string> = {
    400: "BAD_REQUEST",
    401: "UNAUTHORIZED",
    403: "FORBIDDEN",
    404: "NOT_FOUND",
    408: "REQUEST_TIMEOUT",
    409: "CONFLICT",
    422: "VALIDATION_ERROR",
    429: "TOO_MANY_REQUESTS",
    500: "SERVER_ERROR",
    502: "BAD_GATEWAY",
    503: "SERVICE_UNAVAILABLE",
    504: "GATEWAY_TIMEOUT",
  };

  const humanMessages: Record<number, string> = {
    400: `Bad request: ${serverMessage}`,
    401: "Your session has expired. Please login again.",
    403: "You don't have permission to perform this action.",
    404: "The requested resource was not found.",
    408: "Request timed out. Please try again.",
    409: `Conflict: ${serverMessage}`,
    422: `Validation failed: ${serverMessage}`,
    429: "Too many requests. Please slow down and try again.",
    500: "Server error. Our team has been notified.",
    502: "Server is temporarily unavailable.",
    503: "Service is under maintenance.",
    504: "Gateway timeout. Please try again.",
  };

  return {
    message: humanMessages[status] ?? serverMessage,
    status,
    code: codeMap[status] ?? `HTTP_${status}`,
    data: responseData,
  };
};

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    error ? prom.reject(error) : prom.resolve(token!);
  });
  failedQueue = [];
};

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Access-Control-Allow-Origin": "*",
    "device-type": Platform.OS.toUpperCase(),
    "device-name": Constants.deviceName || "Mobile",
    "device-id": Constants.sessionId || "unknown",
    "app-environment": process.env.NODE_ENV || "development",
  },
});

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const [token, deviceUid] = await Promise.all([
        TokenManager.getAccessToken(),
        TokenManager.getDeviceUid(),
      ]);

      if (config.headers) {
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        if (deviceUid) {
          config.headers["deviceuid"] = deviceUid;
        }
      }
    } catch {
      // Silent fail — request goes out without additional headers
    }
    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequest;

    // ── 401: Attempt Token Refresh ──
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((newToken) => {
            originalRequest.headers!.Authorization = `Bearer ${newToken}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(normalizeError(err)));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = await TokenManager.getRefreshToken();

        if (!refreshToken) throw new Error("No refresh token available");

        const refreshResponse = await axios.post(
          `${API_BASE_URL}${ENDPOINTS.AUTH.REFRESH_TOKEN}`,
          { refreshToken },
          { headers: { "Content-Type": "application/json" } },
        );

        const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
          refreshResponse.data;

        await TokenManager.setTokens(newAccessToken, newRefreshToken);
        apiClient.defaults.headers.common["Authorization"] =
          `Bearer ${newAccessToken}`;

        processQueue(null, newAccessToken);

        originalRequest.headers!.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
      } catch (refreshError: any) {
        processQueue(refreshError, null);
        await TokenManager.clearTokens();
        return Promise.reject({
          message: "Session expired. Please login again.",
          status: 401,
          code: "SESSION_EXPIRED",
        } as ApiError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(normalizeError(error));
  },
);

export async function request<T = any>(config: ApiRequestConfig): Promise<T> {
  const { successToast, errorToast, ...axiosConfig } = config;

  try {
    const response: AxiosResponse<T> = await apiClient(axiosConfig);

    if (successToast === true) {
      const apiMessage = (response.data as any)?.message;
      if (apiMessage) {
        showToast.success(apiMessage);
      }
    }

    return response.data;
  } catch (error: any) {
    const apiError = error as ApiError;

    if (errorToast === true) {
      showToast.error(apiError.message ?? "Something went wrong.");
    }

    throw apiError;
  }
}

export default apiClient;
