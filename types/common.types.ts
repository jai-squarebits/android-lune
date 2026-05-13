export type ColorScheme = "light" | "dark";

export type LoadingState = "idle" | "loading" | "success" | "error";

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface ImageAsset {
  uri: string;
  width?: number;
  height?: number;
  type?: string;
}
