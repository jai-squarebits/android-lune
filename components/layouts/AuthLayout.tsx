import { Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BackButton } from "../ui/BackButton";

import { AuthLayoutProps } from "@/types";

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  onBack,
  footer,
  scrollEnabled = true,
  containerStyle,
  edges = ["top"],
}) => {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const content = (
    <View style={styles.flex1}>
      {children}

      {scrollEnabled && footer && (
        <View style={styles.footerContainer}>{footer}</View>
      )}
    </View>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.background },
        containerStyle,
      ]}
      edges={edges}
    >
      <StatusBar style="light" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        // style={styles.flex1}
      > */}
      <View style={styles.header}>
        {onBack && <BackButton onPress={onBack} />}
      </View>

      {scrollEnabled ? (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.flex1, styles.paddingX]}>{content}</View>
      )}

      {!scrollEnabled && footer && (
        <View style={[styles.footerContainer, styles.paddingX]}>{footer}</View>
      )}
      {/* </KeyboardAvoidingView> */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 0,
    paddingBottom: 0,
  },
  flex1: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    height: 48,
    position: "absolute",
    zIndex: 1,
    top: 20,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
  },
  paddingX: {
    paddingHorizontal: Spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    flexGrow: 1,
    paddingTop: Spacing.xxl,
    marginTop: Spacing.xxl,
  },
  footerContainer: {
    marginTop: "auto",
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.lg,
  },
});
