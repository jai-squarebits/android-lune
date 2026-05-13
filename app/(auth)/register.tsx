import React, { useCallback, useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";

import { withoutAuth } from "@/components/hoc/withoutAuth";
import { AuthFooter } from "@/components/layouts/AuthFooter";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneButton } from "@/components/ui/LuneButton";
import { LuneInput } from "@/components/ui/LuneInput";
import { LuneLogo } from "@/components/ui/LuneLogo";
import { LunePhoneInput } from "@/components/ui/LunePhoneInput";
import { COUNTRIES } from "@/constants/countries";
import { ROUTES } from "@/constants/routes";
import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { RootState } from "@/store";
import { setRegistrationData } from "@/store/slices/authSlice";
import { Country } from "@/types";

// ─── Constants ────────────────────────────────────────────────────────────────

const DEFAULT_COUNTRY: Country = COUNTRIES[0];

// ─── Component ────────────────────────────────────────────────────────────────

function RegisterScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] =
    useState<Country>(DEFAULT_COUNTRY);
  const [showError, setShowError] = useState(false);

  const { push } = useAppRouting();
  const dispatch = useDispatch();
  const registrationData = useSelector(
    (state: RootState) => state.auth.registrationData,
  );

  useEffect(() => {
    if (registrationData?.personalDetails?.mobile) {
      setPhone(registrationData.personalDetails.mobile);
    }
  }, [registrationData?.personalDetails?.mobile]);

  const handlePhoneChange = useCallback((text: string) => {
    setPhone(text);
    setShowError(false);
  }, []);

  const handleBack = useCallback(
    () => push({ route: ROUTES.ONBOARDING, dir: "left" }),
    [push],
  );

  const handleLogin = useCallback(
    () => push({ route: ROUTES.LOGIN, dir: "left" }),
    [push],
  );

  const handleContinue = useCallback(() => {
    if (!phone) {
      Toast.show({
        type: "error",
        text1: "Required",
        text2: "Phone number is required",
      });
      setShowError(true);
      return;
    }

    if (phone.length < selectedCountry.min_digits) {
      Toast.show({
        type: "error",
        text1: "Invalid Number",
        text2: `${selectedCountry.name} numbers must be at least ${selectedCountry.min_digits} digits`,
      });
      setShowError(true);
      return;
    }

    if (!password || password.length < 6) {
      Toast.show({
        type: "error",
        text1: "Invalid Password",
        text2: "Password must be at least 6 characters",
      });
      return;
    }

    setShowError(false);

    const payload = {
      mobile: phone,
      password,
      countryCode: selectedCountry.dial_code,
    };

    dispatch(setRegistrationData(payload));

    push({
      route: ROUTES.SNEAK_PEEK,
      dir: "right",
      params: payload,
    });
  }, [phone, password, selectedCountry, dispatch, push]);

  return (
    <AuthLayout onBack={handleBack}>
      <View style={styles.logoContainer}>
        <LuneLogo />
      </View>

      <Text style={[styles.title, { color: theme.text }]}>
        Create your account{"\n"}with mobile!
      </Text>

      <View style={styles.inputSection}>
        <LunePhoneInput
          value={phone}
          onChangeText={handlePhoneChange}
          onCountryChange={setSelectedCountry}
          error={showError ? "Invalid phone number" : undefined}
          touched={showError}
        />

        <LuneInput
          placeholder="Password"
          isPassword
          passwordVisible={passwordVisible}
          onTogglePassword={() => setPasswordVisible((prev) => !prev)}
          value={password}
          onChangeText={setPassword}
        />

        <AuthFooter onAccountPress={handleLogin} />
      </View>

      <View style={styles.footerSection}>
        <LuneButton title="Continue" onPress={handleContinue} />
      </View>
    </AuthLayout>
  );
}

export default withoutAuth(RegisterScreen);

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginBottom: Spacing.xl * 1.5,
    lineHeight: 32,
  },
  inputSection: {
    width: "100%",
    gap: Spacing.sm,
  },
  footerSection: {
    width: "100%",
    marginTop: "auto",
    alignItems: "center",
    paddingTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
});
