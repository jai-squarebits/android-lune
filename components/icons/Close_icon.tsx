import React from "react";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

export default function Close_icon({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 22 22" fill="none">
      <Path
        d="M10.5386 0.00812319L10.6494 -8.78709e-06C11.026 -8.76601e-06 11.3377 0.277501 11.3913 0.639162L11.3994 0.749991L11.3997 9.89925L20.5489 9.89949C20.9631 9.89949 21.2989 10.2353 21.2989 10.6495C21.2989 11.0637 20.9631 11.3995 20.5489 11.3995L11.3997 11.3997L11.3994 20.549C11.3994 20.9255 11.1219 21.2373 10.7602 21.2908L10.6494 21.299C10.2729 21.299 9.96111 21.0215 9.90755 20.6598L9.89941 20.549L9.89917 11.3997L0.749919 11.3995C0.335705 11.3995 -8.1248e-05 11.0637 -8.11005e-05 10.6495C-8.0953e-05 10.2353 0.335706 9.89949 0.74992 9.89949L9.89917 9.89925L9.89941 0.749991C9.89941 0.373434 10.1769 0.0616915 10.5386 0.00812319L10.6494 -8.78709e-06L10.5386 0.00812319Z"
        fill="url(#paint0_linear_1212_7290)"
      />
      <Defs>
        <LinearGradient
          id="paint0_linear_1212_7290"
          x1="16.1295"
          y1="5.16941"
          x2="4.64241"
          y2="16.6565"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF9A66" />
          <Stop offset="0.769231" stopColor="#FF6670" />
        </LinearGradient>
      </Defs>
    </Svg>
  );
}
