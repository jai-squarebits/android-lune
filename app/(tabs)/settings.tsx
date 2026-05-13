import { MainLayout } from "@/components/layouts/MainLayout";
import ProfileHeader from "@/components/settingsComponents/ProfileHeader";
import SettingItem from "@/components/settingsComponents/SettingItem";
import SettingsFooter from "@/components/settingsComponents/SettingsFooter";
import SettingsSection from "@/components/settingsComponents/SettingsSection";
import { Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { AuthService } from "@/services/auth-service";
import { logout } from "@/store/slices/authSlice";
import { SettingItemProps } from "@/types/setting.types";
import React, { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function SettingsScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const dispatch = useDispatch();
  const { push } = useAppRouting();

  const { registrationData } = useSelector((state: any) => state.auth);

  const fullName = useMemo(() => {
    if (!registrationData?.profileDetails) return "James Jameson";
    const { firstName, lastName } = registrationData.profileDetails;
    return `${firstName} ${lastName}`.trim();
  }, [registrationData]);

  const handleLogout = async () => {
    try {
      await AuthService.logout();
      dispatch(logout());
    } catch (error) {
      dispatch(logout());
    }
  };

  const profileItems: SettingItemProps[] = [
    { 
      icon: "location-outline", 
      title: "My location", 
      value: registrationData?.relationship?.locationName || "Dublin, Ireland" 
    },
    {
      icon: "grid-outline",
      title: "Interests",
      onPress: () => push({ route: "/interests", dir: "right" }),
    },
    { icon: "star-outline", title: "Preferences" },
    { icon: "videocam-outline", title: "My video's" },
    { icon: "person-outline", title: "Profile info" },
    { icon: "moon-outline", title: "Purchase Lune beams", value: "x10" },
    { icon: "sync-outline", title: "Profile mode", value: "Actively looking" },
    { icon: "star-outline", title: "Subscribe" },
    { icon: "heart-outline", title: "Previous matches" },
    { icon: "notifications-outline", title: "Notifications" },
  ];

  const accountItems: SettingItemProps[] = [
    { icon: "person-outline", title: "Account information" },
    { icon: "lock-closed-outline", title: "Change password" },
    { icon: "log-out-outline", title: "Logout", onPress: handleLogout },
  ];

  return (
    <MainLayout headerTitle="Settings" edges={["top"]}>
      <ProfileHeader
        name={fullName}
        avatar={registrationData?.profile?.avatar}
        theme={theme}
      />

      <SettingsSection title="Profile">
        {profileItems.map((item, index) => (
          <SettingItem
            key={item.title}
            {...item}
            isLast={index === profileItems.length - 1}
          />
        ))}
      </SettingsSection>

      <SettingsSection title="My account">
        {accountItems.map((item, index) => (
          <SettingItem
            key={item.title}
            {...item}
            isLast={index === accountItems.length - 1}
          />
        ))}
      </SettingsSection>

      <SettingsFooter theme={theme} />
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
  },
});
