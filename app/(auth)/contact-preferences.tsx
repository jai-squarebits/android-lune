import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { IdentityOption } from "@/components/ui/IdentityOption";
import { LuneButton } from "@/components/ui/LuneButton";
import { ROUTES } from "@/constants/routes";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { RootState } from "@/store";
import { setRegistrationData } from "@/store/slices/authSlice";
import { ContactPreferencesFormData } from "@/types";

const CONTACT_OPTIONS = [
  "Allow QuickCall requests while I'm active on Lune.",
  "Send me QuickCall notifications even when I'm offline.",
  "Let me set my available time slots for scheduled QuickCalls.",
];

export default function ContactPreferencesScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const { push } = useAppRouting();
  const dispatch = useDispatch();
  const { registrationData } = useSelector((state: RootState) => state.auth);

  const [formData, setFormData] = useState<ContactPreferencesFormData>({
    options: registrationData.contactPreference?.options || [],
  });

  const handleToggleOption = useCallback((option: string) => {
    setFormData((prev) => {
      const alreadySelected = prev.options.includes(option);
      const nextOptions = alreadySelected
        ? prev.options.filter((o) => o !== option)
        : [...prev.options, option];
      return { ...prev, options: nextOptions };
    });
  }, []);

  const handleContinue = useCallback(() => {
    dispatch(setRegistrationData({ contactPreference: formData }));
    push({ route: ROUTES.UNAVAILABILITY, dir: "right" });
  }, [push, formData, dispatch]);

  return (
    <AuthLayout
      onBack={() => push({ route: ROUTES.CHILDREN, dir: "left" })}
      footer={
        <LuneButton
          title="Continue"
          onPress={handleContinue}
          variant="gradient"
        />
      }
    >
      <View style={styles.header}>
        <Text style={[styles.subtitle, { color: theme.text }]}>
          How do you like to be contacted?
        </Text>
        <Text style={[styles.description, { color: theme.muted }]}>
          Lune introduces your matches through a 1-minute video call and puts
          you in control of your availability. How would you like to handle
          QuickCall requests? You can choose one or more options below:
        </Text>
      </View>

      <View style={styles.optionsSection}>
        {CONTACT_OPTIONS.map((opt) => (
          <IdentityOption
            key={opt}
            label={opt}
            selected={formData.options.includes(opt)}
            onPress={() => handleToggleOption(opt)}
          />
        ))}
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "left",
    marginBottom: Spacing.xl,
    paddingTop: Spacing.md,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  description: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: Spacing.md,
  },
  optionsSection: {
    gap: Spacing.sm,
  },
  optionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    minHeight: 65,
    borderRadius: Radius.lg,
  },
  optionLabel: {
    fontSize: 15,
    fontFamily: Typography.fontFamily.regular,
    flex: 1,
    marginRight: Spacing.md,
    lineHeight: 20,
  },
});
