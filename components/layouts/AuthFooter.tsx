import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

import { AuthFooterProps } from "@/types";
import { GradientText } from "../ui/GradientText";

export const AuthFooter: React.FC<AuthFooterProps> = ({
  onAccountPress,
  accountText = "Already have an account?",
  style,
}) => {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <View style={[styles.container, style]}>
      {onAccountPress && (
        <TouchableOpacity
          onPress={onAccountPress}
          style={styles.alreadyAccount}
        >
          <GradientText
            text={accountText}
            fontSize={16}
            fontFamily={Typography.fontFamily.semibold}
          />
        </TouchableOpacity>
      )}

      <View style={styles.termsContainer}>
        <Text style={[styles.termsText, { color: theme.muted }]}>
          By pressing continue you are agreeing to our
        </Text>
        <View style={styles.linkRow}>
          <TouchableOpacity activeOpacity={0.7}>
            <GradientText
              text="Terms of Service"
              fontSize={14}
              fontFamily={Typography.fontFamily.semibold}
            />
          </TouchableOpacity>
          <Text style={[styles.andText, { color: theme.muted }]}>and</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <GradientText
              text="Privacy Policy"
              fontSize={14}
              fontFamily={Typography.fontFamily.semibold}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
  },
  alreadyAccount: {
    marginTop: Spacing.xl,
  },
  alreadyAccountText: {
    fontSize: 20,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
  },
  termsContainer: {
    marginTop: Spacing.md,
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  termsText: {
    fontSize: 14,
    textAlign: "center",
    fontFamily: Typography.fontFamily.regular,
    opacity: 0.8,
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    marginTop: 4,
  },
  andText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
    marginHorizontal: 4,
  },
});
