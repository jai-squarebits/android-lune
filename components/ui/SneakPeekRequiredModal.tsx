import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { LuneButton } from "./LuneButton";
import { SneakPeekRequiredModalProps } from "@/types";

export function SneakPeekRequiredModal({
  isVisible,
  onClose,
  onReturnToLogin,
}: SneakPeekRequiredModalProps) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <Modal
      transparent
      visible={isVisible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <View style={[styles.modalContainer, { backgroundColor: "#14213C" }]}>
          <Text style={[styles.message, { color: theme.text }]}>
            Sneak Peek is a built-in safety feature and is required to use Lune.
          </Text>

          <View style={styles.footer}>
            <LuneButton
              title="Close"
              onPress={onClose}
              variant="outline"
              style={styles.smallButton}
            />
            <LuneButton
              title="Return to login"
              onPress={onReturnToLogin}
              variant="gradient"
              style={styles.largeButton}
            />
          </View>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContainer: {
    width: "100%",
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  message: {
    fontSize: 20,
    lineHeight: 26,
    fontFamily: Typography.fontFamily.medium,
    marginBottom: Spacing.xl,
    textAlign: "left",
  },
  footer: {
    flexDirection: "row",
    gap: Spacing.sm,
    justifyContent: "space-between",
  },
  smallButton: {
    flex: 0.45,
    height: 48,
  },
  largeButton: {
    flex: 1,
    height: 48,
  },
});
