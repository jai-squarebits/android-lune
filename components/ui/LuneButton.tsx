import { Colors, Radius, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { LuneButtonProps } from "@/types";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, {
  Defs,
  Rect,
  Stop,
  LinearGradient as SvgGradient,
} from "react-native-svg";
import { GradientText } from "./GradientText";

// ─── Types ────────────────────────────────────────────────────────────────────

type LuneButtonExtendedProps = LuneButtonProps & {
  iconPosition?: "left" | "inline";
  borderRadius?: number;
};

// ─── Subcomponents ────────────────────────────────────────────────────────────

function IconWrapper({
  icon,
  isLeft,
}: {
  icon: React.ReactNode;
  isLeft: boolean;
}) {
  return (
    <View
      className={isLeft ? "absolute left-5 justify-center h-full" : "mr-2.5"}
    >
      {icon}
    </View>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export function LuneButton({
  title,
  onPress,
  variant = "gradient",
  style,
  textStyle,
  icon,
  height = 52,
  loading = false,
  disabled = false,
  iconPosition = "inline",
  textColor,
  borderRadius,
}: LuneButtonExtendedProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const [layout, setLayout] = React.useState({ width: 0, height: 0 });

  const isDisabled = disabled || loading;
  const resolvedRadius = borderRadius ?? Radius.full;

  // ── Outline / Social / Outline-Filled ──────────────────────────────────────

  if (
    variant === "outline" ||
    variant === "outline-filled" ||
    variant === "social"
  ) {
    const isSocial = variant === "social";
    const isFilled = variant === "outline-filled";
    const gradId = `grad_${title.replace(/\s+/g, "_")}`;

    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.7}
        onLayout={(e) => {
          const { width, height: h } = e.nativeEvent.layout;
          setLayout({ width, height: h });
        }}
        style={[
          styles.container,
          { height, borderRadius: resolvedRadius },
          isSocial && { backgroundColor: "#FFFFFF33" },
          isFilled && { backgroundColor: theme.inputBg },
          isDisabled && styles.disabled,
          style,
        ]}
      >
        {/* SVG gradient border — must stay as-is (no className support) */}
        <View style={StyleSheet.absoluteFill}>
          <Svg height="100%" width="100%">
            <Defs>
              <SvgGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <Stop
                  offset="0"
                  stopColor={isDisabled ? theme.muted : theme.primary}
                />
                <Stop
                  offset="1"
                  stopColor={isDisabled ? theme.muted : theme.secondary}
                />
              </SvgGradient>
            </Defs>
            <Rect
              x="1"
              y="1"
              width={layout.width > 0 ? layout.width - 2 : "98%"}
              height={layout.height > 0 ? layout.height - 2 : "96%"}
              rx={
                borderRadius ??
                (layout.height > 0 ? layout.height / 2 : height / 2)
              }
              fill="transparent"
              stroke={`url(#${gradId})`}
              strokeWidth="2"
            />
          </Svg>
        </View>

        <View
          className="w-full h-full flex-row items-center justify-center bg-transparent"
          style={{ borderRadius: resolvedRadius }}
        >
          {loading ? (
            <ActivityIndicator color={theme.primary} />
          ) : (
            <>
              {icon && (
                <IconWrapper
                  icon={icon}
                  isLeft={isSocial || iconPosition === "left"}
                />
              )}
              {isSocial || isFilled || textColor ? (
                <Text
                  className="text-base text-center"
                  style={[
                    styles.title,
                    { color: textColor || theme.text },
                    textStyle,
                  ]}
                >
                  {title}
                </Text>
              ) : (
                <GradientText
                  text={title}
                  fontSize={16}
                  fontFamily={Typography.fontFamily.semibold}
                />
              )}
            </>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  // ── Ghost ──────────────────────────────────────────────────────────────────

  if (variant === "ghost") {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.7}
        style={[
          styles.container,
          {
            height,
            borderRadius: resolvedRadius,
            backgroundColor: "transparent",
          },
          isDisabled && styles.disabled,
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={theme.primary} />
        ) : (
          <View className="flex-row items-center justify-center">
            {icon && <View className="mr-2">{icon}</View>}
            {textColor ? (
              <Text
                className="text-base text-center"
                style={[styles.title, { color: textColor }, textStyle]}
              >
                {title}
              </Text>
            ) : (
              <Text
                className="gradient-text text-base text-center"
                style={styles.title}
              >
                {title}
              </Text>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  }

  // ── Gradient (default) ─────────────────────────────────────────────────────

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
      className="w-full justify-center items-center"
      style={[
        { height, borderRadius: resolvedRadius },
        isDisabled && styles.disabled,
        style,
      ]}
    >
      <LinearGradient
        colors={
          isDisabled
            ? [theme.muted, theme.muted]
            : [theme.primary, theme.secondary]
        }
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        className="w-full h-full justify-center items-center"
        style={[styles.gradientShadow, { borderRadius: resolvedRadius }, style]}
      >
        {loading ? (
          <ActivityIndicator color="#14213C" />
        ) : (
          <View className="flex-row items-center justify-center">
            {icon && iconPosition === "inline" && (
              <View className="mr-2">{icon}</View>
            )}
            <Text
              className="text-base text-center"
              style={[
                styles.title,
                { color: textColor || "#14213C" },
                textStyle,
              ]}
            >
              {title}
            </Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
// Only keeping styles that CANNOT be expressed in Tailwind:
// • Shadow (native platform-specific)
// • Dynamic/computed values

const styles = StyleSheet.create({
  container: {
    height: 54,
    borderRadius: Radius.full,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  gradientShadow: {
    shadowColor: Colors.dark.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  disabled: {
    opacity: 0.6,
  },
  title: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: Typography.fontFamily.bold,
  },
});
