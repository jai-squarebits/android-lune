import { Colors, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { LuneButton } from "./LuneButton";

interface LuneDayPickerProps {
  days: { label: string; value: string }[];
  selectedDays: string[];
  onToggleDay: (day: string) => void;
}

export const LuneDayPicker = memo(
  ({ days, selectedDays, onToggleDay }: LuneDayPickerProps) => {
    const colorScheme = useColorScheme() ?? "dark";
    const theme = Colors[colorScheme];

    return (
      <View style={styles.daysRow}>
        {days.map((day, index) => {
          const isSelected = selectedDays.includes(day.value);
          return (
            <TouchableOpacity
              key={index}
              style={styles.dayBubble}
              onPress={() => onToggleDay(day.value)}
              activeOpacity={0.7}
            >
              <LuneButton
                title={day.label}
                onPress={() => onToggleDay(day.value)}
                variant={!isSelected ? "outline" : "gradient"}
                style={styles.dayOutline}
                height={64}
                borderRadius={15}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  daysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  dayBubble: {
    width: 42,
    height: 64,
    // borderRadius: 15,
    overflow: "hidden",
  },
  dayGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  dayOutline: {
    // flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
    // borderRadius: 12,
    // borderWidth: 1,
    // borderColor: "red",
  },
  dayText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.bold,
  },
  border: {
    padding: 2, // 👈 border thickness
    borderRadius: 12,
  },
  inner: {
    backgroundColor: "#0a0f1c", // your background
    borderRadius: 10, // slightly smaller than outer
    padding: 16,
  },
});
