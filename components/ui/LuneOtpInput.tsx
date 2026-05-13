import { Colors, Radius, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { LuneOtpInputProps } from "@/types";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export function LuneOtpInput({
  code,
  onCodeChange,
  length = 6,
}: LuneOtpInputProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const inputRef = useRef<TextInput>(null);

  const handlePress = () => {
    inputRef.current?.focus();
  };

  const renderDigit = (_: unknown, index: number) => {
    const digit = code[index] || "";
    const isFilled = digit.length > 0;

    return (
      <View key={index} style={styles.boxContainer}>
        {isFilled ? (
          <LinearGradient
            colors={[theme.primary, theme.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientBorder}
          >
            <View
              style={[styles.innerBox, { backgroundColor: theme.background }]}
            >
              <Text style={[styles.digit, { color: theme.text }]}>{digit}</Text>
            </View>
          </LinearGradient>
        ) : (
          <View
            style={[
              styles.emptyBox,
              { backgroundColor: theme.inputBg, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.digit, { color: "rgba(255,255,255,0.2)" }]}>
              0
            </Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <Pressable style={styles.container} onPress={handlePress}>
      <View style={styles.boxesRow} pointerEvents="none">
        {Array.from({ length }).map(renderDigit)}
      </View>
      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={(text) =>
          onCodeChange(text.replace(/[^0-9]/g, "").slice(0, length))
        }
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        caretHidden
        showSoftInputOnFocus
        style={styles.hiddenInput}
        autoFocus
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
  },
  boxesRow: {
    flexDirection: "row",
    gap: 12,
  },
  boxContainer: {
    width: 45,
    height: 60,
  },
  gradientBorder: {
    flex: 1,
    borderRadius: Radius.md,
    padding: 1.5, // The border thickness
  },
  innerBox: {
    flex: 1,
    borderRadius: Radius.md - 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyBox: {
    flex: 1,
    borderRadius: Radius.md,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  digit: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
  },
  hiddenInput: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    opacity: 0,
  },
});
