import { Ionicons } from "@expo/vector-icons";

export interface SettingItemProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title?: string;
  value?: string;
  onPress?: () => void;
  showChevron?: boolean;
  isLast?: boolean;
}
