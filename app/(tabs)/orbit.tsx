import { Colors, Radius, Spacing } from "@/constants/theme";
import { useAuth } from "@/context/auth";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MainLayout } from "@/components/layouts/MainLayout";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreScreen() {
  const { user } = useAuth();
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  interface SettingItemProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    value?: boolean;
    type?: "chevron" | "switch";
  }

  const SettingItem = ({
    icon,
    title,
    value,
    type = "chevron",
  }: SettingItemProps) => (
    <TouchableOpacity
      style={[styles.settingItem, { borderBottomColor: theme.border }]}
    >
      <View style={[styles.iconWrapper, { backgroundColor: theme.inputBg }]}>
        <Ionicons name={icon} size={20} color={theme.primary} />
      </View>
      <Text style={[styles.settingTitle, { color: theme.text }]}>{title}</Text>
      {type === "chevron" && (
        <Ionicons name="chevron-forward" size={16} color={theme.muted} />
      )}
      {type === "switch" && (
        <Switch
          value={value}
          trackColor={{ false: theme.border, true: theme.primary }}
          thumbColor="#fff"
        />
      )}
    </TouchableOpacity>
  );

  return (
    <MainLayout showLogo={false} headerTitle="Settings">
      <View style={styles.scrollContent}>
        {/* Profile Card */}
        <View
          style={[
            styles.profileCard,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <View
            style={[styles.profileAvatar, { backgroundColor: theme.primary }]}
          >
            <Text style={styles.avatarText}>
              {user?.displayName?.charAt(0) || user?.email?.charAt(0) || "G"}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: theme.text }]}>
              {user?.displayName || user?.email || "Guest User"}
            </Text>
            <Text style={[styles.profileEmail, { color: theme.muted }]}>
              Pro Account
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.editButton, { backgroundColor: theme.inputBg }]}
          >
            <Text style={[styles.editButtonText, { color: theme.primary }]}>
              Edit
            </Text>
          </TouchableOpacity>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeader, { color: theme.muted }]}>
            ACCOUNT
          </Text>
          <SettingItem icon="person-outline" title="Personal Information" />
          <SettingItem icon="shield-checkmark-outline" title="Security" />
          <SettingItem
            icon="notifications-outline"
            title="Notifications"
            type="switch"
            value={true}
          />
        </View>

        {/* App Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeader, { color: theme.muted }]}>
            APP SETTINGS
          </Text>
          <SettingItem
            icon="moon-outline"
            title="Dark Mode"
            type="switch"
            value={colorScheme === "dark"}
          />
          <SettingItem icon="globe-outline" title="Language" />
          <SettingItem icon="help-circle-outline" title="Help & Support" />
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeader, { color: theme.muted }]}>
            ABOUT
          </Text>
          <SettingItem
            icon="information-circle-outline"
            title="Terms of Service"
          />
          <SettingItem icon="document-text-outline" title="Privacy Policy" />
        </View>

        <Text style={[styles.versionText, { color: theme.muted }]}>
          LUNE Version 1.0.0
        </Text>
      </View>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "600",
    marginBottom: Spacing.xl,
    marginTop: Spacing.md,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: Radius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  profileInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "600",
  },
  profileEmail: {
    fontSize: 14,
  },
  editButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: Spacing.sm,
    paddingLeft: Spacing.sm,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  settingTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "400",
  },
  versionText: {
    textAlign: "center",
    fontSize: 12,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
    opacity: 0.5,
  },
});
