import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneButton } from "@/components/ui/LuneButton";
import { LuneInput } from "@/components/ui/LuneInput";
import { ROUTES } from "@/constants/routes";
import { useForgotPasswordMutation } from "@/hooks/use-auth-query";
import { useAppRouting } from "@/hooks/use-custom-navigate";

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const [phone, setPhone] = useState("");

  const { push } = useAppRouting();
  const { mutate: forgotPassword, isPending } = useForgotPasswordMutation();

  const handleSubmit = () => {
    if (!phone) return;
    forgotPassword(phone, {
      onSuccess: () => {
        push({ route: ROUTES.VERIFY, dir: "right", params: { mobile: phone } });
      },
    });
  };

  return (
    <AuthLayout onBack={() => push({ route: ROUTES.LOGIN, dir: "left" })}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.headerSection}>
          <Text style={[styles.title, { color: theme.text }]}>
            Forgot your password
          </Text>
          <Text style={[styles.description, { color: theme.muted }]}>
            You will receive a message that will help you create a new password
            for your account.
          </Text>
        </View>

        <View style={styles.inputSection}>
          <LuneInput
            placeholder="Mobile number"
            countryCode="+61"
            keyboardType="number-pad"
            value={phone}
            onChangeText={(text) => setPhone(text.replace(/[^0-9]/g, ""))}
          />
        </View>

        <View style={styles.footerSection}>
          <LuneButton
            title="Submit"
            onPress={handleSubmit}
            variant="gradient"
            style={styles.continueButton}
            loading={isPending}
          />
        </View>
      </KeyboardAvoidingView>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerSection: {
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginBottom: Spacing.lg,
    paddingTop: Spacing.xxl,
  },
  description: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    lineHeight: 22,
    opacity: 0.8,
    paddingHorizontal: Spacing.sm,
  },
  inputSection: {
    width: "100%",
    marginTop: Spacing.xl,
  },
  footerSection: {
    marginTop: "auto",
    width: "100%",
  },
  continueButton: {
    width: "100%",
  },
});
