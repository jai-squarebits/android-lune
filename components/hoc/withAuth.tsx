import { ROUTES } from "@/constants/routes";
import { RootState } from "@/store";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

/**
 * A Higher-Order Component (HOC) that protects routes by checking the user's authentication state.
 * If the user is not authenticated, they are automatically redirected to the login screen.
 *
 * @param WrappedComponent The component to protect (usually a Screen)
 * @returns A component that only renders the WrappedComponent if authenticated
 */
export function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
) {
  return function WithAuthComponent(props: P) {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);

    const router = useRouter();

    useEffect(() => {
      if (!isAuthenticated) {
        router.replace(ROUTES.LOGIN);
      }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
}
