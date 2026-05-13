export const ROUTES = {
  INDEX: "/",
  MODAL: "/modal",

  FORGOT_PASSWORD: "/forgot-password",
  CHILDREN: "/children",
  CONTACT_PREFERENCES: "/contact-preferences",
  IDENTITY: "/identity",
  LOGIN: "/login",
  ONBOARDING: "/onboarding",
  PREFERENCES: "/preferences",
  REGISTER: "/register",
  REGISTRATION: "/registration",
  SNEAK_PEEK: "/sneak-peek",
  VERIFY: "/verify",
  VERIFY_SUCCESS: "/verifySuccess",
  UNAVAILABILITY: "/unavailability",
  PROFILE_VIDEO_INTRO: "/profile-video-intro",

  HOME: "/tide",
  ORBIT: "/orbit",
  TALKING: "/talking",
  CALENDAR: "/calendar",
  SETTINGS: "/settings",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

export const getRoute = (key: keyof typeof ROUTES): AppRoute => {
  return ROUTES[key];
};
