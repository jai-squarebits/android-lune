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

export default function NoFaceIcon() {
  return (
    <Svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <G clipPath="url(#clip0_34_22545)">
        <Path
          d="M10 5H7.5L3.75 17.5"
          stroke="url(#paint0_linear_34_22545)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M20 5H22.5L26.25 17.5"
          stroke="url(#paint1_linear_34_22545)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M12.5 20H17.5"
          stroke="url(#paint2_linear_34_22545)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M26.25 20.625C26.25 21.7853 25.7891 22.8981 24.9686 23.7186C24.1481 24.5391 23.0353 25 21.875 25C20.7147 25 19.6019 24.5391 18.7814 23.7186C17.9609 22.8981 17.5 21.7853 17.5 20.625V17.5H26.25V20.625Z"
          stroke="url(#paint3_linear_34_22545)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M12.5 20.625C12.5 21.7853 12.0391 22.8981 11.2186 23.7186C10.3981 24.5391 9.28532 25 8.125 25C6.96468 25 5.85188 24.5391 5.03141 23.7186C4.21094 22.8981 3.75 21.7853 3.75 20.625V17.5H12.5V20.625Z"
          stroke="url(#paint4_linear_34_22545)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M5 17.5L10.625 23.125"
          stroke="url(#paint5_linear_34_22545)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M18.75 17.5L24.375 23.125"
          stroke="url(#paint6_linear_34_22545)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <LinearGradient
          id="paint0_linear_34_22545"
          x1="6.875"
          y1="6.875"
          x2="6.875"
          y2="17.5"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#F2BC79" />
          <Stop offset="1" stopColor="#E48147" />
        </LinearGradient>
        <LinearGradient
          id="paint1_linear_34_22545"
          x1="23.125"
          y1="6.875"
          x2="23.125"
          y2="17.5"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#F2BC79" />
          <Stop offset="1" stopColor="#E48147" />
        </LinearGradient>
        <LinearGradient
          id="paint2_linear_34_22545"
          x1="15"
          y1="20"
          x2="15"
          y2="21.0481"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF9A66" />
          <Stop offset="0.769231" stopColor="#FF6670" />
        </LinearGradient>
        <LinearGradient
          id="paint3_linear_34_22545"
          x1="21.875"
          y1="17.5"
          x2="21.875"
          y2="25.3606"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF9A66" />
          <Stop offset="0.769231" stopColor="#FF6670" />
        </LinearGradient>
        <LinearGradient
          id="paint4_linear_34_22545"
          x1="8.125"
          y1="17.5"
          x2="8.125"
          y2="25.3606"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF9A66" />
          <Stop offset="0.769231" stopColor="#FF6670" />
        </LinearGradient>
        <LinearGradient
          id="paint5_linear_34_22545"
          x1="7.8125"
          y1="17.5"
          x2="7.8125"
          y2="23.3954"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF9A66" />
          <Stop offset="0.769231" stopColor="#FF6670" />
        </LinearGradient>
        <LinearGradient
          id="paint6_linear_34_22545"
          x1="21.5625"
          y1="17.5"
          x2="21.5625"
          y2="23.3954"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF9A66" />
          <Stop offset="0.769231" stopColor="#FF6670" />
        </LinearGradient>
        <ClipPath id="clip0_34_22545">
          <Rect width="30" height="30" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
