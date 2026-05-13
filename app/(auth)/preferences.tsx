import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneRangeSlider } from "@/components/ui/LuneRangeSlider";
import { ROUTES } from "@/constants/routes";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { RootState } from "@/store";
import { setRegistrationData } from "@/store/slices/authSlice";
import { PreferencesFormData } from "@/types";

const STATUS_OPTIONS = [
  "Single",
  "In an open relationship",
  "Divorced",
  "Seperated",
  "Looking for a third",
  "I'll explain later",
];

import { IdentityOption } from "@/components/ui/IdentityOption";
import { LuneButton } from "@/components/ui/LuneButton";

export default function PreferencesScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const { push } = useAppRouting();
  const dispatch = useDispatch();
  const { registrationData } = useSelector((state: RootState) => state.auth);

  const [formData, setFormData] = useState<PreferencesFormData>({
    status: registrationData.preference?.status || "Single",
    minAge: registrationData.preference?.minAge || 18,
    maxAge: registrationData.preference?.maxAge || 30,
    radius: registrationData.preference?.radius || 25,
  });

  const handleStatusSelect = useCallback((status: string) => {
    setFormData((prev) => ({ ...prev, status }));
  }, []);

  const handleContinue = useCallback(() => {
    dispatch(setRegistrationData({ preference: formData }));
    push({ route: ROUTES.CHILDREN, dir: "right" });
  }, [push, formData, dispatch]);

  return (
    <AuthLayout
      onBack={() => push({ route: ROUTES.REGISTRATION, dir: "left" })}
    >
      <Text style={[styles.subtitle, { color: theme.text }]}>
        What is your current status
      </Text>

      <View style={styles.listContainer}>
        {STATUS_OPTIONS.map((opt) => (
          <IdentityOption
            key={opt}
            label={opt}
            selected={formData.status === opt}
            onPress={() => handleStatusSelect(opt)}
          />
        ))}
      </View>

      <View style={styles.sliderSection}>
        <View style={styles.sliderHeader}>
          <Text style={[styles.sliderLabel, { color: theme.text }]}>
            Preferred age range
          </Text>
          <View style={[styles.valueBadge, { backgroundColor: theme.inputBg }]}>
            <Text style={[styles.badgeText, { color: theme.text }]}>
              {formData.minAge} - {formData.maxAge}yrs
            </Text>
          </View>
        </View>
        <LuneRangeSlider
          min={18}
          max={60}
          values={[formData.minAge, formData.maxAge]}
          onValuesChange={([minAge, maxAge]) =>
            setFormData((prev) => ({ ...prev, minAge, maxAge }))
          }
          minDistance={5}
        />
      </View>

      <View style={styles.sliderSection}>
        <View style={styles.sliderHeader}>
          <Text style={[styles.sliderLabel, { color: theme.text }]}>
            Search radius
          </Text>
          <View style={[styles.valueBadge, { backgroundColor: theme.inputBg }]}>
            <Text style={[styles.badgeText, { color: theme.text }]}>
              0km - {formData.radius}km
            </Text>
          </View>
        </View>
        <LuneRangeSlider
          min={0}
          max={100}
          values={[0, formData.radius]}
          onValuesChange={([_, radius]) =>
            setFormData((prev) => ({ ...prev, radius }))
          }
          minDistance={5}
        />
      </View>
      <View style={styles.buttonTag}>
        <LuneButton
          title="Continue"
          onPress={handleContinue}
          variant="gradient"
        />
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
  subtitle: {
    fontSize: 18,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  listContainer: {
    gap: Spacing.sm,
    marginBottom: Spacing.xxl,
  },
  optionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    height: 55,
    borderRadius: Radius.full,
  },
  optionLabel: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.regular,
  },
  sliderSection: {
    marginBottom: Spacing.xxl,
  },
  sliderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  sliderLabel: {
    fontSize: 18,
    fontFamily: Typography.fontFamily.medium,
    flex: 1,
  },
  valueBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.md,
    minWidth: 100,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  badgeText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
  },
  buttonTag: {
    paddingBottom: Spacing.xxl,
    marginBottom: Spacing.lg,
  },
});
