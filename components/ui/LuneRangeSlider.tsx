import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useRef, useState } from "react";
import {
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

interface LuneRangeSliderProps {
  min: number;
  max: number;
  values: [number, number];
  onValuesChange: (values: [number, number]) => void;
  step?: number;
  minDistance?: number;
  style?: ViewStyle;
  barColor?: string;
}

export const LuneRangeSlider = ({
  min,
  max,
  values,
  onValuesChange,
  step = 1,
  minDistance = step,
  style,
  barColor,
}: LuneRangeSliderProps) => {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const [width, setWidth] = useState(0);
  const trackWidth = useRef(0);

  const getPositionFromValue = useCallback(
    (value: number) => {
      if (trackWidth.current === 0) return 0;
      return ((value - min) / (max - min)) * trackWidth.current;
    },
    [min, max],
  );

  const getValueFromPosition = useCallback(
    (position: number) => {
      const percentage = Math.max(
        0,
        Math.min(1, position / trackWidth.current),
      );
      const rawValue = percentage * (max - min) + min;
      return Math.round(rawValue / step) * step;
    },
    [min, max, step],
  );

  const propsRef = useRef({
    values,
    min,
    max,
    step,
    minDistance,
    onValuesChange,
  });
  propsRef.current = { values, min, max, step, minDistance, onValuesChange };

  const pos1 = getPositionFromValue(values[0]);
  const pos2 = getPositionFromValue(values[1]);

  const startValue = useRef(0);

  const handlePan1 = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        startValue.current = propsRef.current.values[0];
      },
      onPanResponderMove: (_, gestureState) => {
        const { min, max, step, minDistance, values, onValuesChange } =
          propsRef.current;
        const deltaValue = (gestureState.dx / trackWidth.current) * (max - min);
        const newValue =
          Math.round((startValue.current + deltaValue) / step) * step;
        const constrainedValue = Math.max(
          min,
          Math.min(values[1] - minDistance, newValue),
        );

        if (constrainedValue !== values[0]) {
          onValuesChange([constrainedValue, values[1]]);
        }
      },
    }),
  ).current;

  const handlePan2 = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        startValue.current = propsRef.current.values[1];
      },
      onPanResponderMove: (_, gestureState) => {
        const { min, max, step, minDistance, values, onValuesChange } =
          propsRef.current;
        const deltaValue = (gestureState.dx / trackWidth.current) * (max - min);
        const newValue =
          Math.round((startValue.current + deltaValue) / step) * step;
        const constrainedValue = Math.max(
          values[0] + minDistance,
          Math.min(max, newValue),
        );

        if (constrainedValue !== values[1]) {
          onValuesChange([values[0], constrainedValue]);
        }
      },
    }),
  ).current;

  const onLayout = (event: LayoutChangeEvent) => {
    const { width: layoutWidth } = event.nativeEvent.layout;
    setWidth(layoutWidth);
    trackWidth.current = layoutWidth - 24;
  };

  const interpolateColor = (color1: string, color2: string, factor: number) => {
    const r1 = parseInt(color1.substring(1, 3), 16);
    const g1 = parseInt(color1.substring(3, 5), 16);
    const b1 = parseInt(color1.substring(5, 7), 16);

    const r2 = parseInt(color2.substring(1, 3), 16);
    const g2 = parseInt(color2.substring(3, 5), 16);
    const b2 = parseInt(color2.substring(5, 7), 16);

    const r = Math.round(r1 + factor * (r2 - r1));
    const g = Math.round(g1 + factor * (g2 - g1));
    const b = Math.round(b1 + factor * (b2 - b1));

    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  };

  const factor1 = (values[0] - min) / (max - min);
  const factor2 = (values[1] - min) / (max - min);

  const color1 = interpolateColor(theme.primary, theme.secondary, factor1);
  const color2 = interpolateColor(theme.primary, theme.secondary, factor2);

  return (
    <View style={[styles.container, style]} onLayout={onLayout}>
      <View
        style={[
          styles.trackBase,
          { backgroundColor: barColor || theme.inputBg, borderRadius: 15 },
        ]}
      />
      {width > 0 && (
        <View style={styles.flex1}>
          <LinearGradient
            colors={[color1, color2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[
              styles.trackActive,
              {
                left: pos1 + 12,
                width: Math.max(0, pos2 - pos1),
                height: 10,
              },
            ]}
          />
          <View
            {...handlePan1.panHandlers}
            style={[styles.thumb, { left: pos1, backgroundColor: color1 }]}
          />
          <View
            {...handlePan2.panHandlers}
            style={[styles.thumb, { left: pos2, backgroundColor: color2 }]}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 40,
    width: "100%",
    justifyContent: "center",
  },
  flex1: {
    flex: 1,
    justifyContent: "center",
  },
  trackBase: {
    height: 10,
    borderRadius: 15,
    width: "100%",
    position: "absolute",
    alignSelf: "center",
    backgroundColor: Colors.light.glass,
  },
  trackActive: {
    height: 10,
    borderRadius: 15,
    backgroundColor: Colors.light.glass,
    position: "absolute",
    alignSelf: "center",
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    position: "absolute",
    borderWidth: 1,
    borderColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
    top: 8,
    overflow: "hidden",
  },
});
