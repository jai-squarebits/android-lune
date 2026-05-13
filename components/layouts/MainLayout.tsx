import { Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { MainLayoutProps } from "@/types";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  headerTitle,
  headerRight,
  scrollEnabled = true,
  containerStyle,
  contentContainerStyle,
  edges = [],
  showLogo = true,
  refreshing = false,
  onRefresh,
}) => {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const content = <View style={styles.flex1}>{children}</View>;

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

      {headerRight && <View style={styles.headerRight}>{headerRight}</View>}

      {scrollEnabled ? (
        <ScrollView
          style={styles.flex1}
          contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            onRefresh ? (
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={theme.primary}
                colors={[theme.primary]}
              />
            ) : undefined
          }
        >
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.flex1, styles.paddingX, contentContainerStyle]}>
          {content}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex1: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xxl,
    height: 60,
    backgroundColor: "transparent",
  },
  headerLeft: {
    flex: 1,
    justifyContent: "center",
  },
  headerRight: {
    position: "absolute",
    top: 30,
    right: 30,
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  logoStyle: {
    marginVertical: 0,
    alignItems: "flex-start",
  },
  paddingX: {
    paddingHorizontal: Spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    flexGrow: 1,
  },
});
