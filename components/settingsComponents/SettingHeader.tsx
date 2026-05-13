import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { StyleSheet, Text } from "react-native";

const SettingHeader = ({ title }: { title: string }) => {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  return (
    <Text style={[styles.sectionHeader, { color: theme.text }]}>{title}</Text>
  );
};

export default SettingHeader;

const styles = StyleSheet.create({
  sectionHeader: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.bold,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.xs,
  },
});
