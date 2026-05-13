const tintColorLight = "#FF8C42"; // LUNE Primary Orange
const tintColorDark = "#FF8C42";

export const Colors = {
  light: {
    text: "#11181C",
    background: "#020E27",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
    primary: "#FF9A66",
    secondary: "#FF6670",
    border: "#9E9E9E",
    inputBg: "#F5F5F5",
    muted: "#707070",
    card: "#F9F9F9",
    placeholder: "#999",
    glass: "#FFFFFF33",
    glassBorder: "rgba(0,0,0,0.1)",
    transparent: "transparent",
    tabsBar: "#020E27B2", // Added current background with opacity for light (adjust if needed)
  },
  dark: {
    text: "#ECEDEE",
    background: "#020E27", // LUNE Deep Navy
    tint: "#D66A31",
    icon: "#9BA1A6",
    tabsBar: "#020E27B2",
    tabIconDefault: "#CCCCCC",
    tabIconSelected: tintColorDark,
    primary: "#FF9A66",
    secondary: "#FF6670",
    border: "#757575",
    inputBg: "#14213C",
    placeholder: "#666",
    muted: "#CCCCCC",
    card: "rgba(255,255,255,0.03)",
    glass: "#FFFFFF33",
    glassBorder: "rgba(255,255,255,0.1)",
    transparent: "transparent",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 4,
  md: 8,
  lg: 14,
  xl: 24,
  full: 999,
};

export const Typography = {
  fontFamily: {
    regular: "Quicksand_400Regular",
    medium: "Quicksand_500Medium",
    semibold: "Quicksand_600SemiBold",
    bold: "Quicksand_700Bold",
  },
};
