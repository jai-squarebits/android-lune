import React from "react";
import { View, ViewStyle } from "react-native";
import Close_icon from "../icons/Close_icon";

interface LuneGradientIconProps {
  name: "add" | "close" | string;
  size?: number;
  style?: ViewStyle;
}

export function LuneGradientIcon({
  name,
  size = 24,
  style,
}: LuneGradientIconProps) {
  const isClose = name === "close";

  const scale = size / 80;

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          justifyContent: "center",
          alignItems: "center",
          transform: [{ rotate: isClose ? "45deg" : "0deg" }, { scale: scale }],
        },
        style,
      ]}
    >
      <Close_icon size={size} />
    </View>
  );
}
