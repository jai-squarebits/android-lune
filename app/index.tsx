import { Stack, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";

import { ROUTES } from "@/constants/routes";
import { Colors } from "@/constants/theme";
import { RootState } from "@/store";
import { useSelector } from "react-redux";
import "./global.css";

const { width, height } = Dimensions.get("window");

SplashScreen.preventAutoHideAsync();

export default function WelcomeScreen() {
  const router = useRouter();

  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const navigateAfterDelay = async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      await SplashScreen.hideAsync();

      if (!isAuthenticated) {
        router.replace(ROUTES.LOGIN);
      } else {
        router.replace(ROUTES.HOME);
      }
    };
    // router.replace(ROUTES.SNEAK_PEEK);
    navigateAfterDelay();
  }, [isAuthenticated, router]);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />
      <Image
        source={require("../assets/images/landingImages/splash.png")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  backgroundImage: {
    width: width,
    height: height,
  },
});
