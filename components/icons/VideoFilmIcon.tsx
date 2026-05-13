import React from "react";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

export const VideoFilmIcon = ({
  width = 141,
  height = 141,
}: {
  width?: number;
  height?: number;
}) => (
  <Svg width={width} height={height} viewBox="0 0 141 141" fill="none">
    <Path
      d="M23.499 35.2501C23.499 32.1338 24.737 29.1452 26.9405 26.9416C29.1441 24.7381 32.1327 23.5001 35.249 23.5001H105.749C108.865 23.5001 111.854 24.7381 114.058 26.9416C116.261 29.1452 117.499 32.1338 117.499 35.2501V105.75C117.499 108.866 116.261 111.855 114.058 114.059C111.854 116.262 108.865 117.5 105.749 117.5H35.249C32.1327 117.5 29.1441 116.262 26.9405 114.059C24.737 111.855 23.499 108.866 23.499 105.75V35.2501Z"
      stroke="url(#paint0_linear_34_22558)"
      strokeWidth={6.0973}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M47.001 23.5001V117.5"
      stroke="url(#paint1_linear_34_22558)"
      strokeWidth={6.0973}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M93.999 23.5001V117.5"
      stroke="url(#paint2_linear_34_22558)"
      strokeWidth={6.0973}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M23.499 46.9999H46.999"
      stroke="#F0A473"
      strokeWidth={6.0973}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M23.499 94.0001H46.999"
      stroke="#EB8365"
      strokeWidth={6.0973}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M23.499 70.5H117.499"
      stroke="#ED8F6B"
      strokeWidth={6.0973}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M93.999 46.9999H117.499"
      stroke="#F0A473"
      strokeWidth={6.0973}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M93.999 94.0001H117.499"
      stroke="#EB8365"
      strokeWidth={6.0973}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Defs>
      <LinearGradient
        id="paint0_linear_34_22558"
        x1={70.499}
        y1={23.5001}
        x2={70.4991}
        y2={122.019}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FF9A66" />
        <Stop offset={0.769231} stopColor="#FF6670" />
      </LinearGradient>
      <LinearGradient
        id="paint1_linear_34_22558"
        x1={47.501}
        y1={23.5001}
        x2={47.5063}
        y2={122.019}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FF9A66" />
        <Stop offset={0.769231} stopColor="#FF6670" />
      </LinearGradient>
      <LinearGradient
        id="paint2_linear_34_22558"
        x1={94.499}
        y1={23.5001}
        x2={94.5043}
        y2={122.019}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FF9A66" />
        <Stop offset={0.769231} stopColor="#FF6670" />
      </LinearGradient>
    </Defs>
  </Svg>
);
