import type {
  AuthTokens,
  LoginPayload,
  OtpPayload,
  RegisterPayload,
  SendOtpPayload,
} from "@/types";
import { request, TokenManager } from "./api/api-client";
import { ENDPOINTS } from "./api/endpoints";

export const AuthService = {
  login: async (payload: LoginPayload): Promise<AuthTokens> => {
    const data = await request<AuthTokens>({
      method: "POST",
      url: ENDPOINTS.AUTH.LOGIN,
      data: payload,
      successToast: true,
      errorToast: true,
    });
    // await TokenManager.setTokens(data.accessToken, data.refreshToken);
    return data;
  },

  register: async (payload: RegisterPayload): Promise<AuthTokens> => {
    const data = await request<AuthTokens>({
      method: "POST",
      url: ENDPOINTS.AUTH.REGISTER,
      data: payload,
      successToast: true,
      errorToast: true,
    });
    await TokenManager.setTokens(data.accessToken, data.refreshToken);
    return data;
  },

  sendOtp: async (payload: SendOtpPayload): Promise<{ success: boolean }> => {
    return request({
      method: "POST",
      url: ENDPOINTS.AUTH.SEND_OTP,
      data: payload,
      successToast: true,
      errorToast: true,
    });
  },

  verifyOtp: async (payload: OtpPayload): Promise<{ success: boolean }> => {
    return request({
      method: "POST",
      url: ENDPOINTS.AUTH.VERIFY_OTP,
      data: payload,
      successToast: true,
      errorToast: true,
    });
  },

  resendOtp: async (mobile: string): Promise<{ success: boolean }> => {
    return request({
      method: "POST",
      url: ENDPOINTS.AUTH.RESEND_OTP,
      data: { mobile },
      successToast: true,
      errorToast: true,
    });
  },

  forgotPassword: async (phone: string): Promise<{ success: boolean }> => {
    return request({
      method: "POST",
      url: ENDPOINTS.AUTH.FORGOT_PASSWORD,
      data: { phone },
      successToast: true,
      errorToast: true,
    });
  },

  updateProfile: async (payload: any): Promise<any> => {
    return request({
      method: "PATCH",
      url: ENDPOINTS.USER.UPDATE,
      data: payload,
      successToast: true,
      errorToast: true,
    });
  },

  logout: async (): Promise<void> => {
    await request({
      method: "POST",
      url: ENDPOINTS.AUTH.LOGOUT,
      successToast: true,
      errorToast: true,
    });
    await TokenManager.clearTokens();
  },
};
