import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";

import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { LuneDropdownProps } from "@/types";

export function LuneDropdown({
  label,
  value,
  placeholder,
  onPress,
  style,
}: LuneDropdownProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[
          styles.dropdown,
          {
            backgroundColor: theme.inputBg,
            borderColor: theme.border,
          },
        ]}
      >
        <Text style={[styles.value, { color: value ? theme.text : theme.placeholder }]}>
          {value || placeholder}
        </Text>
        <Ionicons name="chevron-down" size={20} color={theme.muted} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.sm,
  },
  label: {
    fontSize: 12,
    fontFamily: Typography.fontFamily.medium,
    marginBottom: Spacing.xs,
    marginLeft: Spacing.xs,
  },
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 55,
    borderRadius: Radius.lg,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
  },
  value: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.regular,
  },
});
