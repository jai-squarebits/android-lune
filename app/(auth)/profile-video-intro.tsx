import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneButton } from "@/components/ui/LuneButton";
import { ROUTES } from "@/constants/routes";
import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import NoFaceIcon from "@/assets/icons/NoFaceIcon";
import { useRegisterMutation } from "@/hooks/use-auth-query";
import { RootState } from "@/store";
import { RegisterPayload } from "@/types";
import { useSelector } from "react-redux";
// import FileIcon from "@/components/icons/VideoFilmIcon.png";

export default function ProfileVideoIntroScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const { push } = useAppRouting();

  const profileDetails = useSelector(
    (state: RootState) => state.auth.registrationData,
  );

  const { mutateAsync: register } = useRegisterMutation();

  const handleContinue = useCallback(async () => {
    // push({ route: ROUTES.EXPLORE, dir: "right" });
    const payload = {
      ...profileDetails,
      children: {
        ...profileDetails.children,
        hasChildren: profileDetails.children?.hasChildren === "Yes",
      },
    } as RegisterPayload;
    await register(payload);
  }, [push, profileDetails, register]);

  return (
    <AuthLayout
      title=""
      onBack={() => push({ route: ROUTES.UNAVAILABILITY, dir: "left" })}
    >
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <Image
            source={require("@/components/icons/VideoFilmIcon.png")}
            style={styles.mainIcon}
          />
        </View>

        <Text style={[styles.title, { color: theme.text }]}>
          Ready to make your profile videos?
        </Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>
          Lune lets you pick a question to answer in a short, 20-second video,
          giving potential matches a glimpse of your personality.
        </Text>

        <View style={styles.infoList}>
          <View style={[styles.infoCard, { backgroundColor: theme.glass }]}>
            <View style={styles.infoIconWrapper}>
              <Ionicons name="sparkles" size={24} color={theme.primary} />
            </View>
            <Text style={[styles.infoText, { color: theme.text }]}>
              No filters
            </Text>
          </View>

          <View style={[styles.infoCard, { backgroundColor: theme.glass }]}>
            <View style={styles.infoIconWrapper}>
              <NoFaceIcon />
            </View>
            <Text style={[styles.infoText, { color: theme.text }]}>
              No face coverings
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <LuneButton
            title="Yes, I'm ready"
            onPress={handleContinue}
            variant="gradient"
          />
        </View>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: Spacing.xl,
  },
  iconContainer: {
    marginBottom: 40,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  mainIcon: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.regular,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  infoList: {
    width: "100%",
    gap: 15,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  infoIconWrapper: {
    marginRight: 15,
  },
  infoText: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
  },
  footer: {
    marginTop: "auto",
    width: "100%",
    paddingBottom: Spacing.xl,
  },
  infoIcon: {
    width: 24,
    height: 24,
  },
});
