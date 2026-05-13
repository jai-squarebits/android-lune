import { ROUTES } from "@/constants/routes";
import { RootState } from "@/store";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

/**
 * A Higher-Order Component (HOC) that protects routes by ensuring the user is NOT authenticated.
 * If the user is already authenticated, they are automatically redirected to the home screen (Tide).
 * Useful for Login, Register, and Onboarding screens.
 *
 * @param WrappedComponent The component to protect (usually a Guest screen)
 * @returns A component that only renders the WrappedComponent if NOT authenticated
 */
export function withoutAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
) {
  return function WithoutAuthComponent(props: P) {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);
    const router = useRouter();

    useEffect(() => {
      if (isAuthenticated) {
        // Redirect to the home screen if already authenticated
        router.replace(ROUTES.HOME);
      }
    }, [isAuthenticated, router]);

    // Prevent rendering guest content while redirecting
    if (isAuthenticated) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
}
