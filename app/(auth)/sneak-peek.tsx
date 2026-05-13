import { ROUTES } from "@/constants/routes";
import { Colors, Spacing, Typography } from "@/constants/theme";
import { useSendOtpMutation } from "@/hooks/use-auth-query";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { SneakPeekIcon } from "@/components/icons";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneButton } from "@/components/ui/LuneButton";
import { SneakPeekRequiredModal } from "@/components/ui/SneakPeekRequiredModal";
import { useAppRouting } from "@/hooks/use-custom-navigate";

export default function SneakPeekScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const [modalVisible, setModalVisible] = React.useState(false);

  // ← Received from register.tsx
  const { mobile, password, countryCode } = useLocalSearchParams<{
    mobile: string;
    password: string;
    countryCode: string;
  }>();

  const { push } = useAppRouting();

  const { mutate: register, isPending } = useSendOtpMutation();

  const handleDecline = () => setModalVisible(true);

  const handleReturnToLogin = () => {
    setModalVisible(false);
    push({ route: ROUTES.LOGIN, dir: "left" });
  };

  const handleAccept = () => {
    register(
      {
        mobile: mobile ?? "",
        password: password ?? "",
        countryCode: countryCode ?? "",
      },
      {
        onSuccess: () => {
          push({ route: ROUTES.VERIFY, dir: "right", params: { mobile } });
        },
      },
    );
  };

  return (
    <AuthLayout onBack={() => push({ route: ROUTES.REGISTER, dir: "left" })}>
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <SneakPeekIcon size={180} />
        </View>

        <Text style={[styles.title, { color: theme.text }]}>Sneak Peek.</Text>

        <Text style={[styles.description, { color: theme.text }]}>
          Sneak Peek is an embedded safety tool in QuickCall, that gives you a
          3-second preview of your caller before they see you. If anything makes
          you uncomfortable, you can tap 'Hang up and report.' After 3 seconds,
          the call begins.
        </Text>

        <Text style={[styles.consentText, { color: theme.muted }]}>
          Please consent to Sneak Peek operating on your behalf to continue.
        </Text>

        <View style={styles.footerSection}>
          <LuneButton
            title="Thanks, I accept"
            onPress={handleAccept}
            style={styles.acceptButton}
            variant="gradient"
            loading={isPending}
          />
          <LuneButton
            title="No thanks, I decline"
            onPress={handleDecline}
            style={styles.declineButton}
            variant="outline"
          />
        </View>

        <SneakPeekRequiredModal
          isVisible={modalVisible}
          onClose={() => setModalVisible(false)}
          onReturnToLogin={handleReturnToLogin}
        />
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: Spacing.xl,
    marginTop: Spacing.md,
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  description: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: Spacing.xl * 1.5,
    opacity: 0.9,
  },
  consentText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
    textAlign: "center",
    marginBottom: Spacing.xxl,
    opacity: 0.8,
  },
  footerSection: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: "auto",
    marginBottom: Spacing.md,
    width: "100%",
  },
  acceptButton: {
    flex: 1,
  },
  declineButton: {
    flex: 1,
  },
});
