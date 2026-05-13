import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { ROUTES } from "@/constants/routes";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { RootState } from "@/store";
import { setRegistrationData } from "@/store/slices/authSlice";

import { IdentityOption } from "@/components/ui/IdentityOption";
import { LuneButton } from "@/components/ui/LuneButton";

const IDENTITY_OPTIONS = [
  "Male",
  "Female",
  "Transgender",
  "Non-Binary",
  "Other - Let us know",
];

const SEE_OPTIONS = ["Men", "Women", "Non-binary", "Every one"];

export default function IdentityScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const { push } = useAppRouting();
  const dispatch = useDispatch();
  const { registrationData } = useSelector((state: RootState) => state.auth);

  const [choices, setChoices] = useState({
    identifyAs: registrationData.identity?.identifyAs || "",
    wantToSee: (registrationData.identity?.wantToSee as string) || "",
  });

  const handleSelection = useCallback(
    (key: keyof typeof choices, value: string) => {
      const newValue = choices[key] === value ? "" : value;
      setChoices((prev) => ({ ...prev, [key]: newValue }));
      dispatch(
        setRegistrationData({
          identity: {
            ...registrationData.identity,
            [key]: newValue,
          },
        }),
      );
    },
    [dispatch, registrationData.identity, choices],
  );

  const navigate = useCallback(
    (route: string, direction: "right" | "left") => {
      push({ route, dir: direction });
    },
    [push],
  );

  const handleContinue = useCallback(() => {
    dispatch(setRegistrationData({ identity: choices }));
    push({ route: ROUTES.PREFERENCES, dir: "right" });
  }, [push, choices, dispatch]);

  return (
    <AuthLayout onBack={() => navigate(ROUTES.REGISTRATION, "left")}>
      <Text style={[styles.title, { color: theme.text }]}>
        What do you identify as
      </Text>

      <View style={styles.optionsSection}>
        {IDENTITY_OPTIONS.map((opt) => (
          <IdentityOption
            key={opt}
            label={opt}
            selected={choices.identifyAs === opt}
            onPress={() => handleSelection("identifyAs", opt)}
            isMulti={false}
          />
        ))}
      </View>

      <Text
        style={[styles.title, { color: theme.text, marginTop: Spacing.xxl }]}
      >
        Who do you want to see
      </Text>

      <View style={styles.optionsSection}>
        {SEE_OPTIONS.map((opt) => (
          <IdentityOption
            key={opt}
            label={opt}
            selected={choices.wantToSee === opt}
            onPress={() => handleSelection("wantToSee", opt)}
            isMulti={false}
          />
        ))}
      </View>
      <View style={styles.footerSection}>
        <LuneButton
          title="Continue"
          onPress={handleContinue}
          variant="gradient"
          disabled={!choices.identifyAs || !choices.wantToSee}
        />
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    marginBottom: Spacing.xl,
    marginTop: Spacing.md,
  },
  optionsSection: {
    gap: Spacing.sm,
  },
  footerSection: {
    paddingVertical: Spacing.xxl,
    marginBottom: Spacing.lg,
  },
});
