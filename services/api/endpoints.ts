export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REGISTER: "/auth/register",
    FORGOT_PASSWORD: "/auth/forgot-password",
    REFRESH_TOKEN: "/auth/refresh",
    VERIFY_OTP: "/verify/verify-otp",
    RESEND_OTP: "/verify/resend-otp",
    SEND_OTP: "/verify/send-otp",
  },
  USER: {
    PROFILE: "/user/profile",
    UPDATE: "/user/update",
    USER_LIST: "/user/user-list",
  },
};
