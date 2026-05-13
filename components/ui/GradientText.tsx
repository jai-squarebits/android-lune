import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text } from "react-native";

import { Colors, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { GradientTextProps } from "@/types";

export function GradientText({
  text,
  fontSize = 20,
  fontFamily = Typography.fontFamily.bold,
  style,
  ...props
}: GradientTextProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <MaskedView
      style={[style as any, { flexDirection: "row" }]}
      maskElement={
        <Text
          {...props}
          style={[style, { fontSize, fontFamily, color: "black" }]}
        >
          {text}
        </Text>
      }
    >
      <LinearGradient
        colors={[theme.primary, theme.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text {...props} style={[style, { fontSize, fontFamily, opacity: 0 }]}>
          {text}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
}

const styles = StyleSheet.create({});
