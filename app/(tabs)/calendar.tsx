import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function CalendarScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <MainLayout headerTitle="Calendar" showLogo={false}>
      <View style={styles.container}>
        <Text style={[styles.text, { color: theme.text }]}>Calendar Screen</Text>
      </View>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "600",
  },
});
