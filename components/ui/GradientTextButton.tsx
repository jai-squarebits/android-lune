import React from "react";
import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";
import Svg, {
  Defs,
  LinearGradient,
  Stop,
  Text as SvgText,
} from "react-native-svg";

import { Colors, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { GradientTextButtonProps } from "@/types";

export function GradientTextButton({
  title,
  onPress,
  style,
  fontSize = 16,
  fontWeight = "700",
  height = 54,
}: GradientTextButtonProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.container, { height }, style]}
    >
      <Svg height={fontSize * 1.5} width="100%">
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={theme.primary} />
            <Stop offset="1" stopColor={theme.secondary} />
          </LinearGradient>
        </Defs>
        <SvgText
          fill="url(#grad)"
          fontSize={fontSize}
          fontWeight={fontWeight}
          fontFamily={Typography.fontFamily.bold}
          x="50%"
          y="70%"
          textAnchor="middle"
        >
          {title}
        </SvgText>
      </Svg>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
  },
});
