import { Formik, FormikHelpers } from "formik";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { withoutAuth } from "@/components/hoc/withoutAuth";
import { AuthFooter } from "@/components/layouts/AuthFooter";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { GradientText } from "@/components/ui/GradientText";
import { LuneButton } from "@/components/ui/LuneButton";
import { LuneInput } from "@/components/ui/LuneInput";
import { LuneLogo } from "@/components/ui/LuneLogo";
import { LunePhoneInput } from "@/components/ui/LunePhoneInput";
import { SocialLoginButtons } from "@/components/ui/SocialLoginButtons";
import { ROUTES } from "@/constants/routes";
import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { RootState } from "@/store";
import { handleSignIn } from "@/store/slices/authSlice";
import { LoginFormValues } from "@/types";
import { LOGIN_INITIAL_VALUES, LoginSchema } from "@/utils/validation";

// ─── Component ────────────────────────────────────────────────────────────────

function LoginScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { push } = useAppRouting();
  const dispatch = useDispatch<any>();
  const { loading } = useSelector((state: RootState) => state.auth);

  const handleLogin = useCallback(
    (values: LoginFormValues, _helpers: FormikHelpers<LoginFormValues>) => {
      dispatch(
        handleSignIn({
          mobile: values.phone,
          password: values.password || "",
          countryCode: values.countryCode || "",
        }),
      )
        .unwrap()
        .then(() => {
          push({ route: ROUTES.HOME, dir: "right" });
        })
        .catch((error: any) => {
          console.error("Login failed:", error);
        });
    },
    [dispatch, push],
  );

  const handleBack = useCallback(
    () => push({ route: ROUTES.ONBOARDING, dir: "left" }),
    [push],
  );

  const handleForgotPassword = useCallback(
    () => push({ route: ROUTES.FORGOT_PASSWORD, dir: "right" }),
    [push],
  );

  const handleRegister = useCallback(
    () => push({ route: ROUTES.REGISTER, dir: "right" }),
    [push],
  );

  return (
    <AuthLayout onBack={handleBack} edges={["bottom"]}>
      <Formik
        initialValues={LOGIN_INITIAL_VALUES}
        validationSchema={LoginSchema}
        onSubmit={handleLogin}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
        }) => (
          <View style={styles.flex1}>
            <LuneLogo />

            <Text style={[styles.loginTitle, { color: theme.text }]}>
              Login
            </Text>

            <View style={styles.socialSection}>
              <SocialLoginButtons />
            </View>

            <View style={styles.inputSection}>
              <LunePhoneInput
                value={values.phone}
                onChangeText={handleChange("phone")}
                onCountryChange={(country) =>
                  handleChange("countryCode")(country?.dial_code)
                }
                error={errors.phone}
                touched={touched.phone}
              />

              <LuneInput
                placeholder="Password"
                isPassword
                passwordVisible={passwordVisible}
                onTogglePassword={() => setPasswordVisible((prev) => !prev)}
                onChangeText={handleChange("password")}
                onBlur={handleBlur("password")}
                value={values.password}
                error={errors.password}
                touched={touched.password}
              />
            </View>

            <TouchableOpacity onPress={handleForgotPassword}>
              <GradientText
                text="Forgot your password?"
                fontSize={16}
                fontFamily={Typography.fontFamily.semibold}
              />
            </TouchableOpacity>

            <AuthFooter
              accountText="Don't have an account?"
              onAccountPress={handleRegister}
            />

            <View style={styles.footerSection}>
              <LuneButton
                title="Continue"
                onPress={() => handleSubmit()}
                loading={loading}
              />
            </View>
          </View>
        )}
      </Formik>
    </AuthLayout>
  );
}

export default withoutAuth(LoginScreen);

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: Spacing.lg,
    fontFamily: Typography.fontFamily.bold,
  },
  socialSection: {
    gap: Spacing.sm,
  },
  inputSection: {
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
  linkText: {
    textAlign: "left",
    marginTop: Spacing.sm,
    fontSize: 16,
    opacity: 0.8,
    fontFamily: Typography.fontFamily.semibold,
  },
  footerSection: {
    width: "100%",
    marginTop: "auto",
    marginBottom: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
});
