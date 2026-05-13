import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import React from "react";
import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { LuneRangeSlider } from "./LuneRangeSlider";

interface RangeSliderProps {
  label: string;
  values: [number, number];
  onValuesChange: (values: [number, number]) => void;
  min?: number;
  max?: number;
  unit?: string;
  minUnit?: string;
  barColor?: string;
  minDistance?: number;
  fontWeight?: string;
  fontSize?: number;
}

export default function RangeSlider({
  label,
  values,
  onValuesChange,
  min = 18,
  max = 60,
  unit = "yrs",
  minUnit,
  minDistance = 5,
  barColor,
  fontSize = 16,
  fontWeight = "500",
}: RangeSliderProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const [val1, val2] = values;

  return (
    <View>
      <View style={styles.sliderHeader}>
        <Text
          style={[
            styles.sliderLabel,
            { color: theme.text, fontSize: 16, fontWeight: "500" },
          ]}
        >
          {label}
        </Text>
        <View
          style={[
            styles.valueBadge,
            { backgroundColor: theme.inputBg, borderColor: "#757575" },
          ]}
        >
          <Text style={[styles.badgeText, { color: theme.text }]}>
            {val1}
            {minUnit} - {val2}
            {unit}
          </Text>
        </View>
      </View>
      <LuneRangeSlider
        min={min}
        max={max}
        values={values}
        onValuesChange={onValuesChange}
        minDistance={minDistance}
        barColor={barColor}
      />
    </View>
  );
}

const styles = StyleSheet.create({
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
    fontFamily: Typography.fontFamily.semibold,
  },
});
