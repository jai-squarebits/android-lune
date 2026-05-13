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

export default function TideIcon({
  color,
  size,
  width,
  height,
  focused,
}: {
  color?: string;
  size?: number;
  width?: number;
  height?: number;
  focused?: boolean;
}) {
  return (
    <Svg
      width={width || size}
      height={height || size}
      viewBox="0 0 32 32"
      fill="none"
    >
      <Defs>
        <LinearGradient id="tideGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#FF9A66" />
          <Stop offset="80.62%" stopColor="#FF6670" />
        </LinearGradient>
        <ClipPath id="clip0_1533_5784">
          <Rect width={width || size} height={height || size} fill="white" />
        </ClipPath>
        <ClipPath id="clip1_1533_5784">
          <Rect width={width || size} height={height || size} fill="white" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0_1533_5784)">
        <G clipPath="url(#clip1_1533_5784)">
          <Path
            d="M13.7152 3.66226C14.2953 3.39829 14.8934 3.17697 15.5048 3L15.4302 3.05677C6.83639 12.2055 13.4728 27.343 25.9254 26.974L26 26.9645C24.484 27.933 22.7877 28.5744 21.0169 28.8485C19.246 29.1227 17.4385 29.0239 15.707 28.5582C13.9754 28.0925 12.3568 27.2699 10.9521 26.1417C9.54733 25.0135 8.38647 23.6037 7.5418 22.0003C6.69713 20.3969 6.18674 18.6342 6.04242 16.8218C5.8981 15.0095 6.12294 13.1864 6.70294 11.4661C7.28294 9.7458 8.20567 8.16513 9.41368 6.82254C10.6217 5.47995 12.0891 4.40419 13.7245 3.66226H13.7152Z"
            stroke={focused ? "url(#tideGradient)" : color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={focused ? "#FFCBB6" : "transparent"}
          />
        </G>
      </G>
    </Svg>
  );
}
