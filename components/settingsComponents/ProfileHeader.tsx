import { Radius, Spacing, Typography } from "@/constants/theme";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface ProfileHeaderProps {
  name: string;
  avatar?: string;
  theme: any;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ name, avatar, theme }) => {
  return (
    <View style={styles.profileHeader}>
      <View style={[styles.avatarContainer, { borderColor: theme.primary }]}>
        <Image
          source={
            avatar
              ? { uri: avatar }
              : require("@/assets/images/tide_profile.png")
          }
          style={styles.avatar}
        />
      </View>
      <Text style={[styles.profileName, { color: theme.text }]}>
        {name}
      </Text>
    </View>
  );
};

export default ProfileHeader;

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: "center",
    marginTop: Spacing.xl,
    marginBottom: Spacing.xxl,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: Radius.full,
    borderWidth: 2,
    padding: 3,
    marginBottom: Spacing.md,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: Radius.full,
  },
  profileName: {
    fontSize: 22,
    fontFamily: Typography.fontFamily.bold,
  },
});
