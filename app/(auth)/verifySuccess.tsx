import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import * as Location from "expo-location";
import React from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

import { LocationIcon } from "@/components/icons/Location";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneButton } from "@/components/ui/LuneButton";
import { ROUTES } from "@/constants/routes";
import { useRegisterMutation } from "@/hooks/use-auth-query";
import { useAppRouting } from "@/hooks/use-custom-navigate";

export default function VerifySuccessScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const { push } = useAppRouting();

  const [isLocating, setIsLocating] = React.useState(false);

  const { mutate: register } = useRegisterMutation();

  const theme = Colors[colorScheme];

  const handlePushWithDirection = (
    direction: "right" | "left" | "bottom" | "fade",
    route: string,
  ) => {
    push({ route, dir: direction });
  };

  const handleRequestPermission = async () => {
    try {
      setIsLocating(true);
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const reverseGeocode = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });

        const address = reverseGeocode[0];
        const locationName = address
          ? `${address.city || address.region || ""}, ${address.country || ""}`
              .trim()
              .replace(/^,\s*/, "")
          : "Dublin, Ireland";

        // Call registration API with coordinates (Partial registration)
        register({
          coordinates: {
            longitude: location.coords.longitude || 0,
            latitude: location.coords.latitude || 0,
            name: locationName || "",
          },
        });

        handlePushWithDirection("right", ROUTES.REGISTRATION);
      } else {
        Alert.alert(
          "Permission Denied",
          "Location access is required to show you relevant people nearby. Please enable it in your phone settings.",
          [{ text: "OK" }],
        );
      }
    } catch (error) {
      console.error("Error requesting location permission:", error);
      Alert.alert(
        "Error",
        "Something went wrong while requesting location access.",
      );
    } finally {
      setIsLocating(false);
    }
  };

  return (
    <AuthLayout
      onBack={() => handlePushWithDirection("left", ROUTES.REGISTER)}
      footer={
        <LuneButton
          title={isLocating ? "Locating..." : "Allow location access"}
          onPress={handleRequestPermission}
          style={styles.acceptButton}
          variant="gradient"
          disabled={isLocating}
        />
      }
    >
      <View style={styles.iconContainer}>
        <LocationIcon size={180} />
      </View>

      <Text style={[styles.title, { color: theme.text }]}>
        To be seen by the right people, we need access to your location.
      </Text>

      <Text style={[styles.consentText, { color: theme.muted }]}>
        This helps us match you with people nearby and improve your experience
        on Lune.
      </Text>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: "absolute",
    top: Spacing.xxl,
    left: Spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xl,
    flexGrow: 1,
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: Spacing.xl,
    marginTop: Spacing.md,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  description: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: Spacing.xl * 1.5,
    opacity: 0.9,
  },
  consentText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
    textAlign: "center",
    marginBottom: Spacing.xxl,
    opacity: 0.8,
  },
  footerSection: {
    marginTop: "auto",
    width: "100%",
  },
  acceptButton: {
    flex: 1,
  },
  declineButton: {
    flex: 1,
  },
});
