import { Radius, Spacing } from "@/constants/theme";
import React from "react";
import { StyleSheet, View } from "react-native";
import SettingHeader from "./SettingHeader";

interface SettingsSectionProps {
  title: string;
  children: React.ReactNode;
}

const SettingsSection: React.FC<SettingsSectionProps> = ({
  title,
  children,
}) => {
  return (
    <View style={styles.section}>
      <SettingHeader title={title} />
      <View style={styles.card}>{children}</View>
    </View>
  );
};

export default SettingsSection;

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing.xl,
  },
  card: {
    borderRadius: Radius.lg,
    overflow: "hidden",
    // backgroundColor: "rgba(255,255,255,0.02)",
  },
});
