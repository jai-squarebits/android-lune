import { Ionicons } from "@expo/vector-icons";
import { ReactElement, ReactNode } from "react";
import { TextInputProps, TextProps, TextStyle, ViewStyle } from "react-native";
import { Edge } from "react-native-safe-area-context";

// Common UI types
export interface SelectionModalProps<T> {
  visible: boolean;
  onClose: () => void;
  title: string;
  data: T[];
  renderItem: (item: T) => ReactElement;
  keyExtractor: (item: T) => string;
}

// Layout Props
export interface AuthLayoutProps {
  children: ReactNode;
  onBack?: () => void;
  footer?: ReactNode;
  title?: string;
  scrollEnabled?: boolean;
  containerStyle?: ViewStyle;
  edges?: Edge[];
}

export interface MainLayoutProps {
  children: ReactNode;
  headerTitle?: string;
  headerRight?: ReactNode;
  scrollEnabled?: boolean;
  containerStyle?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  edges?: Edge[];
  showLogo?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export interface AuthFooterProps {
  onAccountPress?: () => void;
  accountText?: string;
  style?: ViewStyle;
}

// Auth Screen Props
export interface IdentityOptionProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  isMulti?: boolean;
}

// UI Component Props
export interface BackButtonProps {
  onPress?: () => void;
  style?: ViewStyle;
}

export interface CountryPickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (country: any) => void; // Using any for now to avoid circular or missing import
}

export interface GradientTextProps extends TextProps {
  text: string;
  fontSize?: number;
  fontFamily?: string;
  colors?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export interface GradientTextButtonProps {
  title: string;
  onPress?: () => void;
  style?: ViewStyle;
  fontSize?: number;
  fontWeight?: TextStyle["fontWeight"];
  height?: number;
}

export interface LuneButtonProps {
  title: string;
  onPress?: () => void;
  variant?: "gradient" | "outline" | "outline-filled" | "ghost" | "social";
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: ReactNode;
  iconPosition?: "left" | "inline";
  textColor?: string;
  height?: number;
  borderRadius?: number;
  loading?: boolean;
  disabled?: boolean;
}

export interface LuneCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  style?: ViewStyle;
}

export interface LuneDropdownProps {
  label?: string;
  value: string;
  placeholder: string;
  onPress: () => void;
  style?: ViewStyle;
}

export interface LuneInputProps extends TextInputProps {
  label?: string;
  countryCode?: string;
  error?: string;
  touched?: boolean;
  isPassword?: boolean;
  onTogglePassword?: () => void;
  passwordVisible?: boolean;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  onCountryCodePress?: () => void;
  onPress?: () => void;
}

export interface LuneLogoProps {
  size?: "sm" | "md" | "lg";
  style?: ViewStyle;
}

export interface LuneOtpInputProps {
  code: string;
  onCodeChange: (code: string) => void;
  length?: number;
}

export interface LunePhoneInputProps {
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  touched?: boolean;
  onCountryChange?: (country: any) => void;
}

export interface SneakPeekRequiredModalProps {
  isVisible: boolean;
  onClose: () => void;
  onReturnToLogin: () => void;
}

export interface LuneModalProps {
  isVisible: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}
