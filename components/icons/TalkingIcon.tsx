import React from "react";
import Svg, {
  ClipPath,
  Defs,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from "react-native-svg";

export default function TalkingIcon({
  size,
  color,
  focused,
  width,
  height,
}: {
  size?: number;
  color?: string;
  focused?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <Svg
      width={width || size}
      height={height || size}
      viewBox="0 0 32 32"
      fill="none"
    >
      <Defs>
        <LinearGradient id="talkingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#FF9A66" />
          <Stop offset="80.62%" stopColor="#FF6670" />
        </LinearGradient>
        <ClipPath id="clip0_1533_3100">
          <Rect width={width || size} height={height || size} fill="white" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0_1533_3100)">
        <Path
          d="M28 14.2173C28 8.58533 22.612 4 16 4C9.388 4 4 8.58533 4 14.2173C4 19.2613 8.268 23.4947 14.036 24.2973C15.44 24.616 15.2787 25.156 14.964 27.1413C14.912 27.4587 14.7187 28.384 16 27.824C17.28 27.264 22.9067 23.556 25.4307 20.5173C27.1693 18.512 28 16.4787 28 14.2307V14.2173Z"
          stroke={focused ? "url(#talkingGradient)" : color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={focused ? "#FFCBB6" : "transparent"}
        />
      </G>
    </Svg>
  );
}
