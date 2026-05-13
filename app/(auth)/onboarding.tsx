import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GradientTextButton } from "@/components/ui/GradientTextButton";
import { LuneButton } from "@/components/ui/LuneButton";
import { LuneLogo } from "@/components/ui/LuneLogo";
import { SocialLoginButtons } from "@/components/ui/SocialLoginButtons";
import { useAppRouting } from "@/hooks/use-custom-navigate";

export default function OnBoardingScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const { push } = useAppRouting();
  const handlePushWithDirection = (
    direction: "right" | "left" | "bottom" | "fade",
    route: string,
  ) => {
    push({ route, dir: direction });
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          paddingTop: insets.top,
        },
      ]}
    >
      <StatusBar style="light" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(insets.bottom, Spacing.xl) },
          ]}
        >
          <LuneLogo />

          <Text style={[styles.loginTitle, { color: theme.text }]}>
            For love and all its reflections.
          </Text>

          <View style={styles.socialSection}>
            <LuneButton
              title="Create a Lune account"
              onPress={() => handlePushWithDirection("right", "/register")}
              // style={{ marginBottom: Spacing.sm }}
              height={44}
            />
            <SocialLoginButtons />
          </View>

          <GradientTextButton
            title="Login"
            onPress={() => handlePushWithDirection("right", "/login")}
            height={44}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    justifyContent: "flex-end",
    flex: 1,
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: Spacing.lg,
    fontFamily: Typography.fontFamily.bold,
  },
  socialSection: {
    gap: Spacing.sm,
  },
  inputSection: {
    marginTop: Spacing.lg,
  },
  linkText: {
    textAlign: "left",
    marginTop: Spacing.sm,
    fontSize: 14,
    opacity: 0.8,
    fontFamily: Typography.fontFamily.medium,
  },
  continueButton: {
    marginTop: Spacing.sm,
  },
});
