import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { memo, useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneCheckbox } from "@/components/ui/LuneCheckbox";
import { LuneInput } from "@/components/ui/LuneInput";
import { ROUTES } from "@/constants/routes";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { RootState } from "@/store";
import { setRegistrationData } from "@/store/slices/authSlice";
import { ChildrenFormData } from "@/types";

import { IdentityOption } from "@/components/ui/IdentityOption";
import { LuneButton } from "@/components/ui/LuneButton";
import { LuneGradientIcon } from "@/components/ui/LuneGradientIcon";

const Option = memo(
  ({
    label,
    selected,
    onPress,
  }: {
    label: string;
    selected: boolean;
    onPress: () => void;
  }) => {
    const colorScheme = useColorScheme() ?? "dark";
    const theme = Colors[colorScheme];

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[
          styles.optionContainer,
          {
            backgroundColor: theme.inputBg,
            borderColor: selected ? theme.secondary : "transparent",
            borderWidth: 1,
          },
        ]}
      >
        <Text style={[styles.optionLabel, { color: theme.text }]}>{label}</Text>
        <LuneGradientIcon name={selected ? "close" : "add"} size={24} />
      </TouchableOpacity>
    );
  },
);

const AGE_RANGES = ["0-3", "4-10", "11-18", "19+"];
const CHILDREN_OPTIONS = ["Yes", "No"];

export default function ChildrenScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const { push } = useAppRouting();
  const dispatch = useDispatch();
  const { registrationData } = useSelector((state: RootState) => state.auth);

  const [formData, setFormData] = useState<ChildrenFormData>({
    hasChildren: (registrationData.children?.hasChildren as string) || "",
    count: registrationData.children?.count || "",
    ageRanges: registrationData.children?.ageRanges || [],
  });

  const handleToggleAgeRange = useCallback((range: string) => {
    setFormData((prev) => {
      const alreadySelected = prev.ageRanges.includes(range);
      const nextRanges = alreadySelected
        ? prev.ageRanges.filter((r) => r !== range)
        : [...prev.ageRanges, range];
      return { ...prev, ageRanges: nextRanges };
    });
  }, []);

  const handleContinue = useCallback(() => {
    dispatch(setRegistrationData({ children: formData }));
    push({ route: ROUTES.CONTACT_PREFERENCES, dir: "right" });
  }, [push, formData, dispatch]);

  return (
    <AuthLayout
      onBack={() => push({ route: ROUTES.PREFERENCES, dir: "left" })}
      footer={
        <LuneButton
          title="Continue"
          onPress={handleContinue}
          variant="gradient"
          disabled={!formData.hasChildren}
        />
      }
    >
      <Text style={[styles.subtitle, { color: theme.text }]}>
        Do you have children?
      </Text>

      <View style={styles.selectionSection}>
        {CHILDREN_OPTIONS.map((opt) => (
          <IdentityOption
            key={opt}
            label={opt}
            selected={formData.hasChildren === opt}
            onPress={() => setFormData({ ...formData, hasChildren: opt })}
          />
        ))}
      </View>

      {formData.hasChildren === "Yes" && (
        <View style={styles.detailsSection}>
          <LuneInput
            label="How many children?"
            placeholder="1"
            value={formData.count}
            onChangeText={(text) =>
              setFormData({ ...formData, count: text.replace(/[^0-9]/g, "") })
            }
            keyboardType="number-pad"
          />

          <Text style={[styles.ageRangeTitle, { color: theme.text }]}>
            What are their age ranges (optional)
          </Text>

          <View style={styles.rangesContainer}>
            {AGE_RANGES.map((range) => (
              <LuneCheckbox
                key={range}
                label={range}
                checked={formData.ageRanges.includes(range)}
                onChange={() => handleToggleAgeRange(range)}
                style={styles.checkbox}
              />
            ))}
          </View>
        </View>
      )}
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
  selectionSection: {
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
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
  detailsSection: {
    marginTop: Spacing.md,
  },
  ageRangeTitle: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  rangesContainer: {
    gap: Spacing.md,
  },
  checkbox: {
    marginBottom: Spacing.xs,
  },
});
