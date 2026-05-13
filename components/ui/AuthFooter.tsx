import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { GradientText } from "./GradientText";
import { AuthFooterProps } from "@/types";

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
            fontSize={20}
            fontFamily={Typography.fontFamily.semibold}
          />
        </TouchableOpacity>
      )}

      <Text style={[styles.termsText, { color: theme.muted }]}>
        By pressing continue you are agreeing to our
      </Text>
      <View style={styles.linkRow}>
        <TouchableOpacity>
          <GradientText
            text="Terms of Service"
            fontSize={14}
            fontFamily={Typography.fontFamily.semibold}
          />
        </TouchableOpacity>
        <Text style={[styles.andText, { color: theme.muted }]}>and</Text>
        <TouchableOpacity>
          <GradientText
            text="Privacy Policy"
            fontSize={14}
            fontFamily={Typography.fontFamily.semibold}
          />
        </TouchableOpacity>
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
  termsText: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: Typography.fontFamily.regular,
    lineHeight: 22,
    marginTop: Spacing.md,
    opacity: 0.8,
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "center",
    gap: Spacing.xs,
    marginBottom: Spacing.xl,
  },
  andText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
    lineHeight: 14,
  },
});
