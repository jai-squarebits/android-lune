import { ApiRequestConfig, request } from "./api/api-client";
import { ENDPOINTS } from "./api/endpoints";

export const UserService = {
  getUserList: async (config?: ApiRequestConfig): Promise<any> => {
    return request({
      method: "GET",
      url: ENDPOINTS.USER.USER_LIST,
      errorToast: true,
      ...config,
    });
  },
};
