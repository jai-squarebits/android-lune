import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { SettingItemProps } from "@/types/setting.types";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  title,
  value,
  onPress,
  showChevron = true,
  isLast = false,
}) => {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <TouchableOpacity
      style={[
        styles.settingItem,
        !isLast && {
          borderBottomColor: "rgba(255,255,255,0.05)",
          borderBottomWidth: 1,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.itemLeft}>
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={theme.primary}
            style={styles.itemIcon}
          />
        )}
        <Text style={[styles.itemTitle, { color: theme.text }]}>{title}</Text>
      </View>
      <View style={styles.itemRight}>
        {value && (
          <Text
            style={[styles.itemValue, { color: theme.text, fontWeight: 500 }]}
          >
            {value}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default SettingItem;

const styles = StyleSheet.create({
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemIcon: {
    marginRight: Spacing.md,
    width: 24,
  },
  itemTitle: {
    fontSize: 15,
    fontFamily: Typography.fontFamily.medium,
  },
  itemRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemValue: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.semibold,
    marginRight: Spacing.xs,
  },
});
