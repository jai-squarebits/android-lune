import { Colors, Spacing, Typography } from "@/constants/theme";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneButton } from "@/components/ui/LuneButton";
import { LuneOtpInput } from "@/components/ui/LuneOtpInput";
import { ROUTES } from "@/constants/routes";
import {
  useResendOtpMutation,
  useVerifyOtpMutation,
} from "@/hooks/use-auth-query";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useAppRouting } from "@/hooks/use-custom-navigate";

export default function VerifyScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const [code, setCode] = useState("");

  const { mobile } = useLocalSearchParams<{ mobile: string }>();
  const { push } = useAppRouting();

  const { mutate: verifyOtp, isPending: isVerifying } = useVerifyOtpMutation();
  const { mutate: resendOtp, isPending: isResending } = useResendOtpMutation();

  const handleVerify = () => {
    if (code.length < 6) return;

    verifyOtp(
      { mobile: mobile || "", otp: code },
      {
        onSuccess: () => {
          push({ route: ROUTES.VERIFY_SUCCESS, dir: "right" });
        },
      },
    );
  };

  const handleResend = () => {
    if (mobile) {
      resendOtp(mobile);
    }
  };

  return (
    <AuthLayout
      onBack={() => {
        push({ route: ROUTES.REGISTER, dir: "left" });
      }}
      footer={
        <LuneButton
          title="Continue"
          onPress={handleVerify}
          variant="gradient"
          style={styles.continueButton}
          loading={isVerifying}
          disabled={code.length < 6}
        />
      }
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.headerSection}>
          <Text style={[styles.title, { color: theme.text }]}>
            Verify your number
          </Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>
            We have sent you a code to the phone number
          </Text>
          <Text style={[styles.phoneNumber, { color: theme.secondary }]}>
            {mobile || "Your number"}
          </Text>
        </View>

        <View style={styles.otpSection}>
          <LuneOtpInput code={code} onCodeChange={setCode} length={6} />
          <TouchableOpacity
            style={styles.resendContainer}
            onPress={handleResend}
            disabled={isResending}
          >
            <Text style={[styles.resendText, { color: theme.secondary }]}>
              {isResending ? "Sending..." : "Send new code"}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    marginLeft: Spacing.lg,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  headerSection: {
    alignItems: "center",
    marginBottom: Spacing.xxl,
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    lineHeight: 22,
    opacity: 0.8,
    marginBottom: Spacing.sm,
  },
  phoneNumber: {
    fontSize: 18,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
  },
  otpSection: {
    width: "100%",
    alignItems: "center",
    marginTop: Spacing.xl,
  },
  resendContainer: {
    marginTop: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.secondary,
  },
  resendText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.medium,
    paddingBottom: 2,
  },
  footerSection: {
    marginTop: "auto",
    width: "100%",
    // paddingBottom: Spacing.lg,
  },
  continueButton: {
    width: "100%",
  },
});
