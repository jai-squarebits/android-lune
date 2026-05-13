import { withAuth } from "@/components/hoc/withAuth";
import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import CalendarIcon from "@/components/icons/CalendarIcon";
import OrbitIcon from "@/components/icons/OrbitIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import TalkingIcon from "@/components/icons/TalkingIcon";
import TideIcon from "@/components/icons/TideIcon";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "dark"].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? "dark"].tabIconDefault,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: Colors[colorScheme ?? "dark"].tabsBar,
          borderTopWidth: 0,
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="tide"
        options={{
          title: "The Tide",
          tabBarIcon: ({ color, focused }) => (
            <TideIcon width={28} height={30} color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="orbit"
        options={{
          title: "Your Orbit",
          tabBarIcon: ({ color, focused }) => (
            <OrbitIcon width={32} height={30} color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="talking"
        options={{
          title: "Talking",
          tabBarIcon: ({ color, focused }) => (
            <TalkingIcon
              width={32}
              height={30}
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: "Calendar",
          tabBarIcon: ({ color, focused }) => (
            <CalendarIcon
              width={32}
              height={30}
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, focused }) => (
            <SettingsIcon
              width={32}
              height={28}
              color={color}
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
}

export default withAuth(TabLayout);
