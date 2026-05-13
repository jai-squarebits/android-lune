// hooks/useRouting.ts
import { Href, router, useNavigation, usePathname } from "expo-router";
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { BackHandler } from "react-native";

export type StackAnimationTypes =
  | "default"
  | "fade"
  | "fade_from_bottom"
  | "flip"
  | "none"
  | "simple_push"
  | "slide_from_bottom"
  | "slide_from_right"
  | "slide_from_left"
  | "ios_from_right"
  | "ios_from_left";

type Direction = "right" | "left" | "bottom" | "top" | "fade";
type Params = Record<string, string | number | boolean>;

const ANIMATION_MAP: Record<Direction, StackAnimationTypes> = {
  right: "slide_from_right",
  left: "slide_from_left",
  bottom: "slide_from_bottom",
  top: "slide_from_bottom",
  fade: "fade",
};

declare global {
  var __navAnim: StackAnimationTypes | null;
  var __isNavigating: boolean;
}

// Type-safe route helper
export const createRoute = <T extends Params = Params>(
  pathname: string,
  params?: T,
): Href => {
  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    return (queryString ? `${pathname}?${queryString}` : pathname) as Href;
  }
  return pathname as Href;
};

export const useRouting = () => {
  const navigation = useNavigation();
  const pathname = usePathname();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isNavigatingRef = useRef<boolean>(false);
  const [navAnim, setNavAnim] = useState<StackAnimationTypes | null>(null);

  const setAnim = useCallback((dir: Direction) => {
    // Clear existing timeout
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    const animation = ANIMATION_MAP[dir] || "default";
    global.__navAnim = animation;
    global.__isNavigating = true;
    isNavigatingRef.current = true;
    setNavAnim(animation);

    console.log(`🎬 Setting animation: ${animation} for direction: ${dir}`);

    // Clear animation after navigation completes
    timerRef.current = setTimeout(() => {
      if (isNavigatingRef.current) {
        global.__navAnim = null;
        global.__isNavigating = false;
        isNavigatingRef.current = false;
        setNavAnim(null);
        console.log(`✨ Animation cleared for direction: ${dir}`);
      }
    }, 800); // Increased timeout for left animation
  }, []);

  const push = useCallback(
    ({
      route,
      dir = "right",
      params,
    }: {
      route: string;
      dir?: Direction;
      params?: Params;
    }) => {
      setAnim(dir);
      const href = createRoute(route, params);

      // Small delay to ensure animation is set
      setTimeout(() => {
        router.push(href);
      }, 10);
    },
    [setAnim],
  );

  const replace = useCallback(
    (route: string, dir: Direction = "right", params?: Params) => {
      console.log(`🔄 Replacing to ${route} with direction ${dir}`);
      setAnim(dir);
      const href = createRoute(route, params);

      setTimeout(() => {
        router.replace(href);
      }, 10);
    },
    [setAnim],
  );

  const back = useCallback(
    (dir: Direction = "left") => {
      console.log(`⬅️ Going back with direction ${dir}`);
      setAnim(dir);

      setTimeout(() => {
        router.back();
      }, 10);
    },
    [setAnim],
  );

  const reset = useCallback(
    (route: string, dir: Direction = "right", params?: Params) => {
      console.log(`🔄 Resetting to ${route} with direction ${dir}`);
      setAnim(dir);
      router.dismissAll();
      setTimeout(() => {
        const href = createRoute(route, params);
        router.push(href);
      }, 100);
    },
    [setAnim],
  );

  const canGoBack = useCallback(
    (): boolean => navigation.canGoBack(),
    [navigation],
  );

  useEffect(() => {
    const handler = BackHandler.addEventListener("hardwareBackPress", () => {
      if (navigation.canGoBack()) {
        back("left");
        return true;
      }
      return false;
    });
    return () => handler.remove();
  }, [back, navigation]);

  return {
    push,
    replace,
    back,
    reset,
    canGoBack,
    currentRoute: pathname,
    navAnim,
  };
};

type RoutingType = ReturnType<typeof useRouting>;

const RoutingCtx = createContext<RoutingType | null>(null);

export const RoutingProvider = ({ children }: { children: ReactNode }) => {
  const routing = useRouting();
  return <RoutingCtx.Provider value={routing}>{children}</RoutingCtx.Provider>;
};

export const useAppRouting = (): RoutingType => {
  const ctx = useContext(RoutingCtx);
  if (!ctx)
    throw new Error("useAppRouting must be used within RoutingProvider");
  return ctx;
};
