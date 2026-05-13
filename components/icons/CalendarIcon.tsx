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

export default function CalendarIcon({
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
        <LinearGradient id="calendarGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#FF9A66" />
          <Stop offset="80.62%" stopColor="#FF6670" />
        </LinearGradient>
        <ClipPath id="clip0_1533_3106">
          <Rect width={width || size} height={height || size} fill="white" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0_1533_3106)">
        <Rect
          x="6"
          y="7"
          width="20"
          height="7"
          fill={focused ? "#FFCBB6" : ""}
        />
        <Path
          d="M15.3333 28H7.99998C7.29274 28 6.61446 27.719 6.11436 27.2189C5.61426 26.7188 5.33331 26.0405 5.33331 25.3333V9.33329C5.33331 8.62605 5.61426 7.94777 6.11436 7.44767C6.61446 6.94758 7.29274 6.66663 7.99998 6.66663H24C24.7072 6.66663 25.3855 6.94758 25.8856 7.44767C26.3857 7.94777 26.6666 8.62605 26.6666 9.33329V14.6666"
          stroke={focused ? "url(#calendarGradient)" : color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M21.3333 4V9.33333"
          stroke={focused ? "url(#calendarGradient)" : color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M10.6667 4V9.33333"
          stroke={focused ? "url(#calendarGradient)" : color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M5.33331 14.6666H26.6666"
          stroke={focused ? "url(#calendarGradient)" : color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M24 29.3333L28.4667 24.9547C28.7406 24.6889 28.9585 24.3709 29.1075 24.0195C29.2564 23.6681 29.3335 23.2904 29.3341 22.9087C29.3348 22.527 29.2589 22.1491 29.1111 21.7972C28.9632 21.4454 28.7464 21.1267 28.4733 20.86C27.9162 20.3151 27.1683 20.0093 26.389 20.0078C25.6097 20.0064 24.8606 20.3092 24.3013 20.852L24.0027 21.1453L23.7053 20.852C23.1482 20.3075 22.4006 20.002 21.6216 20.0005C20.8426 19.999 20.0938 20.3016 19.5347 20.844C19.2607 21.1097 19.0427 21.4276 18.8936 21.779C18.7445 22.1303 18.6673 22.508 18.6665 22.8896C18.6658 23.2713 18.7415 23.6493 18.8892 24.0012C19.037 24.3531 19.2537 24.6719 19.5267 24.9387L24 29.3333Z"
          stroke={focused ? "url(#calendarGradient)" : color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={focused ? "#FFCBB6" : "transparent"}
        />
      </G>
    </Svg>
  );
}
