export type NavigationDirection = "left" | "right" | "bottom" | "fade";

export interface NavigateOptions {
  route: string;
  dir?: NavigationDirection;
}
