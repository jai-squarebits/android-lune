import { Spacing } from "@/constants/theme";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { LuneLogoProps } from "@/types";

export function LuneLogo({ size = "lg", style }: LuneLogoProps) {
  const sizes = {
    sm: { width: 120, height: 40 },
    md: { width: 200, height: 64 },
    lg: { width: 250, height: 80 },
  };

  return (
    <View style={[styles.container, style]}>
      <Image
        source={require("@/assets/images/landingImages/login_logo.png")}
        style={sizes[size]}
        contentFit="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: Spacing.lg,
  },
});
