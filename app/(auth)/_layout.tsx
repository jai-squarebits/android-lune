import { RoutingProvider, useAppRouting } from "@/hooks/use-custom-navigate";
import { Stack } from "expo-router";

function AuthStack() {
  const { navAnim } = useAppRouting();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        gestureDirection: "horizontal",
        animation: navAnim || "default",
      }}
    >
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="verify" />
      <Stack.Screen name="verifySuccess" />
      <Stack.Screen name="registration" />
      <Stack.Screen name="identity" />
      <Stack.Screen name="children" />
      <Stack.Screen name="contact-preferences" />
      <Stack.Screen name="preferences" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="sneak-peek" />
    </Stack>
  );
}

export default function AuthLayout() {
  return (
    <RoutingProvider>
      <AuthStack />
    </RoutingProvider>
  );
}
