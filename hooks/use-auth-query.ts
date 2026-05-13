import { AuthService } from "@/services/auth-service";
import type { LoginPayload, OtpPayload, RegisterPayload, SendOtpPayload } from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";

// ─────────────────────────────────────────────
//  QUERY KEYS (centralized to avoid typos)
// ─────────────────────────────────────────────

export const AUTH_KEYS = {
  profile: ["auth", "profile"] as const,
};

// ─────────────────────────────────────────────
//  MUTATIONS (POST actions)
// ─────────────────────────────────────────────

/** Login with phone + password */
export const useLoginMutation = () =>
  useMutation({
    mutationFn: (payload: LoginPayload) => AuthService.login(payload),
  });

/** Register a new user */
export const useRegisterMutation = () =>
  useMutation({
    mutationFn: (payload: RegisterPayload) => AuthService.register(payload),
  });

/** Send OTP to phone */
export const useSendOtpMutation = () =>
  useMutation({
    mutationFn: (payload: SendOtpPayload) => AuthService.sendOtp(payload),
  });

/** Verify OTP */
export const useVerifyOtpMutation = () =>
  useMutation({
    mutationFn: (payload: OtpPayload) => AuthService.verifyOtp(payload),
  });

/** Resend OTP */
export const useResendOtpMutation = () =>
  useMutation({
    mutationFn: (phone: string) => AuthService.resendOtp(phone),
  });

/** Forgot password */
export const useForgotPasswordMutation = () =>
  useMutation({
    mutationFn: (phone: string) => AuthService.forgotPassword(phone),
  });

/** Update profile info */
export const useUpdateProfileMutation = () =>
  useMutation({
    mutationFn: (payload: any) => AuthService.updateProfile(payload),
  });

// ─────────────────────────────────────────────
//  QUERIES (GET data)
// ─────────────────────────────────────────────

/** Fetch user profile */
export const useProfileQuery = () =>
  useQuery({
    queryKey: AUTH_KEYS.profile,
    queryFn: () =>
      AuthService.login({ mobile: "", countryCode: "", password: "" }), // replace with real profile service
    enabled: false, // only fetch when explicitly enabled
  });
