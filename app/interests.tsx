import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { MainLayout } from "@/components/layouts/MainLayout";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const INTERESTS_DATA = [
  {
    category: "Creativity",
    items: [
      "Art",
      "Photography",
      "Music",
      "Design",
      "Painting",
      "Fashion",
      "Crafts",
      "Knitting",
      "Crochet",
      "Dancing",
    ],
  },
  {
    category: "Food and drink",
    items: [
      "Coffee",
      "Wine",
      "Bar",
      "Cafe's",
      "Tea",
      "Cocktails",
      "Fine dining",
      "Wine tasting",
      "Vegan",
      "Vegetarian",
    ],
  },
  {
    category: "Health and fitness",
    items: [
      "Gym",
      "Running",
      "Tennis",
      "Bouldering",
      "Golf",
      "Surfing",
      "Skiing",
      "Badminton",
      "Squash",
      "Cold Plunging",
      "Self-Care",
    ],
  },
  {
    category: "Travelling",
    items: [
      "Islands",
      "Beach",
      "Hiking",
      "Culture",
      "Cities",
      "Wineries",
      "Pool Resorts",
      "Ski Resorts",
      "Mountains",
      "Rustic Camping",
      "Glamping",
      "4WD",
    ],
  },
  {
    category: "At home",
    items: ["Movies", "Cooking", "Gaming", "Coffee"],
  },
];

const MAX_SELECTION = 5;

export default function InterestsScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const router = useRouter();

  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) => {
      if (prev.includes(interest)) {
        return prev.filter((item) => item !== interest);
      }
      if (prev.length < MAX_SELECTION) {
        return [...prev, interest];
      }
      return prev;
    });
  };

  return (
    <MainLayout showLogo={false} scrollEnabled={false} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: "rgba(255,255,255,0.1)" }]}
        >
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: theme.text }]}>Choose your interests</Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>
            Max of {MAX_SELECTION}
          </Text>
        </View>

        {INTERESTS_DATA.map((section) => (
          <View key={section.category} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              {section.category}
            </Text>
            <View style={styles.chipsContainer}>
              {section.items.map((item) => {
                const isSelected = selectedInterests.includes(item);
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => toggleInterest(item)}
                    activeOpacity={0.7}
                    style={[
                      styles.chip,
                      { backgroundColor: "rgba(255,255,255,0.08)" },
                      isSelected && { borderColor: theme.secondary, borderWidth: 1.5 },
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        { color: theme.text },
                        isSelected && { color: theme.text, fontFamily: Typography.fontFamily.bold },
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  titleContainer: {
    alignItems: "center",
    marginVertical: Spacing.xl,
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.regular,
    opacity: 0.6,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Typography.fontFamily.bold,
    marginBottom: Spacing.md,
  },
  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.xl,
    justifyContent: "center",
    alignItems: "center",
  },
  chipText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.medium,
  },
});
