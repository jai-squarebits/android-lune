import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { LuneCheckboxProps } from "@/types";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function LuneCheckbox({
  label,
  checked,
  onChange,
  style,
}: LuneCheckboxProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const renderSquare = () => {
    if (checked) {
      return (
        <LinearGradient
          colors={[theme.primary, theme.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.checkbox, { borderWidth: 0 }]}
        >
          <Ionicons name="checkmark" size={14} color="#FFF" />
        </LinearGradient>
      );
    }
    return (
      <View
        style={[
          styles.checkbox,
          {
            borderColor: theme.border,
            backgroundColor: "transparent",
          },
        ]}
      />
    );
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onChange(!checked)}
      style={[styles.container, style]}
    >
      {renderSquare()}
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: Spacing.xs,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: Radius.sm,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    marginLeft: Spacing.sm,
    fontSize: 14,
    fontFamily: Typography.fontFamily.medium,
    opacity: 0.9,
  },
});
