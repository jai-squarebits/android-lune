import { AppleLogo, FacebookLogo, GoogleLogo } from "@/components/icons";
import { ROUTES } from "@/constants/routes";
import { Spacing } from "@/constants/theme";
import { useAuth } from "@/context/auth";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { LuneButton } from "./LuneButton";

WebBrowser.maybeCompleteAuthSession();

export function SocialLoginButtons() {
  const { signInWithGoogle, signInWithApple, signInWithFacebook } = useAuth();

  const { push } = useAppRouting();

  // Google Sign-In Hook
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: "YOUR_IOS_CLIENT_ID.apps.googleusercontent.com",
    androidClientId: "YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com",
    webClientId: "YOUR_WEB_CLIENT_ID.apps.googleusercontent.com",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      handleGoogleLogin(id_token as string);
    }
  }, [response]);

  const handleGoogleLogin = async (idToken: string) => {
    try {
      await signInWithGoogle(idToken);
      push({ route: ROUTES.HOME, dir: "right" });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <LuneButton
        title="Continue with Apple"
        variant="social"
        icon={<AppleLogo color="#fff" />}
        onPress={async () => {
          await signInWithApple("dummy_apple_token");
          push({ route: ROUTES.HOME, dir: "right" });
        }}
        height={44}
      />
      <LuneButton
        title="Continue with Google"
        variant="social"
        icon={<GoogleLogo />}
        onPress={() => {
          promptAsync();
        }}
        height={44}
      />
      <LuneButton
        title="Continue with Facebook"
        variant="social"
        icon={<FacebookLogo />}
        onPress={async () => {
          await signInWithFacebook();
          push({ route: ROUTES.HOME, dir: "right" });
        }}
        height={44}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
});
