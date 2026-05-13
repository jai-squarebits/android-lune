import { Ionicons } from "@expo/vector-icons";
import React, { useMemo } from "react";
import {
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { LuneInputProps } from "@/types";

export function LuneInput({
  label,
  countryCode,
  error,
  touched,
  isPassword,
  onTogglePassword,
  passwordVisible,
  rightIcon,
  onRightIconPress,
  onCountryCodePress,
  onPress,
  style,
  ...props
}: LuneInputProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = useMemo(() => Colors[colorScheme], [colorScheme]);

  const hasError = useMemo(() => !!(touched && error), [touched, error]);

  const InputContainer = onPress ? TouchableOpacity : View;

  const containerStyles = useMemo(
    () => [
      styles.inputWrapper,
      countryCode
        ? { borderColor: Colors.light.transparent, gap: Spacing.sm }
        : {
            backgroundColor: theme.inputBg,
            borderColor: hasError ? theme.secondary : theme.border,
          },
    ],
    [countryCode, theme.inputBg, theme.secondary, theme.border, hasError],
  );

  return (
    <View style={[styles.container, style as StyleProp<ViewStyle>]}>
      <InputContainer
        activeOpacity={0.7}
        onPress={onPress}
        style={[
          containerStyles as any,
          label && { height: 75, paddingVertical: Spacing.xs },
        ]}
      >
        {countryCode && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onCountryCodePress}
            style={[
              styles.countrySelector,
              {
                borderColor: theme.border,
                backgroundColor: theme.inputBg,
                borderRadius: Radius.lg,
                borderWidth: 1,
              },
            ]}
          >
            <Text style={[styles.countryCode, { color: theme.text }]}>
              {countryCode}
            </Text>
            <Ionicons name="caret-down" size={12} color={theme.muted} />
          </TouchableOpacity>
        )}

        <View style={styles.inputStack}>
          {label && (
            <Text
              style={[styles.internalLabel, { color: "rgba(255,255,255,0.4)" }]}
            >
              {label}
            </Text>
          )}
          <TextInput
            style={[
              styles.input,
              { color: theme.text, marginBottom: 1 },
              countryCode && {
                borderColor: hasError ? theme.secondary : theme.border,
                backgroundColor: theme.inputBg,
                borderRadius: Radius.lg,
                borderWidth: 1,
              },
              isPassword && {
                borderRightWidth: 0,
              },
              label && { height: "auto", marginTop: -2 },
            ]}
            placeholderTextColor={theme.placeholder}
            secureTextEntry={isPassword && !passwordVisible}
            underlineColorAndroid="transparent"
            pointerEvents={onPress ? "none" : "auto"}
            {...props}
          />
        </View>

        {isPassword && (
          <TouchableOpacity
            onPress={onTogglePassword}
            style={styles.rightIconWrapper}
          >
            <Ionicons
              name={passwordVisible ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={theme.text}
            />
          </TouchableOpacity>
        )}

        {rightIcon && !isPassword && (
          <View style={styles.rightIconWrapper}>
            <Ionicons name={rightIcon} size={20} color={theme.text} />
          </View>
        )}
      </InputContainer>
      {hasError && (
        <Text style={[styles.errorText, { color: theme.secondary }]}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  internalLabel: {
    fontSize: 12,
    fontFamily: Typography.fontFamily.medium,
    marginBottom: 2,
    paddingHorizontal: Spacing.md,
  },
  inputStack: {
    flex: 1,
    justifyContent: "center",
    height: "100%",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    height: 55,
    borderRadius: Radius.lg,
    borderWidth: 1,
    overflow: "hidden",
  },
  countrySelector: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    height: "100%",
    gap: 5,
  },
  countryCode: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
  },
  input: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
    height: "100%",
    fontFamily: Typography.fontFamily.regular,
    ...Platform.select({
      web: {
        outlineStyle: "none",
      } as React.CSSProperties as any, // outlineStyle is web-only
    }),
    width: "99.9%",
  },
  rightIconWrapper: {
    paddingHorizontal: Spacing.md,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 11,
    marginLeft: Spacing.sm,
    fontWeight: "500",
    marginTop: Spacing.xs,
    fontFamily: Typography.fontFamily.medium,
  },
});
