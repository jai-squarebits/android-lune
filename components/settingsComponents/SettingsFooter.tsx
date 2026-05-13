import { Spacing } from "@/constants/theme";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface SettingsFooterProps {
  theme: any;
  onSneakPeak?: () => void;
  onTermsOfService?: () => void;
  onDeleteAccount?: () => void;
}

const SettingsFooter: React.FC<SettingsFooterProps> = ({
  theme,
  onSneakPeak,
  onTermsOfService,
  onDeleteAccount,
}) => {
  return (
    <View style={styles.footer}>
      <TouchableOpacity onPress={onSneakPeak}>
        <Text style={[styles.footerLink, { color: theme.text }]}>sneak peak</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onTermsOfService}>
        <Text style={[styles.footerLink, { color: theme.text }]}>Terms of service</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onDeleteAccount}>
        <Text style={[styles.footerLink, { color: theme.text }]}>
          Delete account
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SettingsFooter;

const styles = StyleSheet.create({
  footer: {
    marginTop: Spacing.xl,
    gap: Spacing.md,
    paddingHorizontal: Spacing.xs,
  },
  footerLink: {
    fontSize: 14,
    opacity: 0.8,
  },
});
