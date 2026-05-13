import React, { memo } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import Close_icon from "@/components/icons/Close_icon";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { IdentityOptionProps } from "@/types";

export const IdentityOption = memo(
  ({ label, selected, onPress, isMulti = false }: IdentityOptionProps) => {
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
        <View style={[selected ? { transform: [{ rotate: "45deg" }] } : {}]}>
          <Close_icon />
        </View>
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  optionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    height: 55,
    borderRadius: Radius.full,
    gap: Spacing.md,
  },
  optionLabel: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.regular,
    width: "90%",
  },
});
