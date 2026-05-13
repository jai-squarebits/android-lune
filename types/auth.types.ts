export interface Country {
  name: string;
  code: string;
  flag: string;
  dial_code: string;
  min_digits: number;
  max_digits: number;
}

export interface LoginPayload {
  mobile: string;
  countryCode: string;
  password: string;
}

export interface LoginFormValues {
  phone: string;
  password: string;
  countryCode: string;
}

// export interface RegisterPayload {
//   phone: string;
//   password: string;
// }

export interface OtpPayload {
  mobile: string;
  otp: string;
}

/** Payload used only to send OTP during registration initiation */
export interface SendOtpPayload {
  mobile: string;
  password: string;
  countryCode: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export interface AuthUser {
  id: string;
  userRef: string;
  loginMethod: string;
  isVerified: boolean;
  onboardingStep: number;
  profileCompleted: boolean;
  sneakPeekConsent: boolean;
  profileMode: string;
  personalDetails: PersonalDetails;
  identity: UserIdentity;
  relationship: Relationship;
  children: ChildrenDetails;
  quickCall: QuickCall;
  profileVideos: ProfileVideo[];
  media: UserMedia;
  preferences: UserPreferences;
}

export interface PersonalDetails {
  firstName: string;
  lastName: string;
  email: string | null;
  mobile: string;
  pronoun: string | null;
  showPronoun: boolean;
  dateOfBirth: string;
  showAge: boolean;
}

export interface UserIdentity {
  genderIdentity: string[];
  interestedIn: string[];
}

export interface Relationship {
  relationshipStatus: string | null;
  preferredAgeMin: number | null;
  preferredAgeMax: number | null;
  searchRadiusKm: number | null;
  coordinates: {
    longitude: number;
    latitude: number;
    name: string;
  };
}

export interface ChildrenDetails {
  hasChildren: boolean | null;
  numberOfChildren: number | null;
  childrenAgeRanges: string[];
}

export interface QuickCall {
  allowQuickCallWhileActive: boolean;
  allowQuickCallNotificationsOffline: boolean;
  useUnavailableTimeSlots: boolean;
  unavailableTimeSlots: any[];
}

export interface ProfileVideo {
  id: string;
  question: string;
  videoUrl: string;
  thumbnailUrl: string;
  durationSeconds: number;
  order: number;
}

export interface UserMedia {
  photos: string[];
  bio: string | null;
}

export interface UserPreferences {
  sexualOrientation: string | null;
  interests: string[];
  height: number | null;
  heightUnit: string;
  education: string | null;
  occupation: string | null;
  smoker: string | null;
  drinker: string | null;
  physicalAttributes: string | null;
  religion: string | null;
}

export interface AuthState {
  registrationData: AuthUser | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface RegistrationFormData {
  firstName: string;
  lastName: string;
  email: string;
  mobile?: string;
  phone?: string;
  countryCode: string;
  pronouns: string;
  showPronouns: boolean;
  dob: string;
  displayAge: boolean;
}

export interface PreferencesFormData {
  status: string;
  minAge: number;
  maxAge: number;
  radius: number;
}

export interface ChildrenFormData {
  hasChildren: string;
  count: string;
  ageRanges: string[];
}

export interface ContactPreferencesFormData {
  options: string[];
}

export interface RegisterPayload {
  mobile?: string;
  phone?: string;
  profileDetails?: ProfileDetails;
  identity?: Identity;
  preference?: Preference;
  children?: Children;
  unavailable?: Unavailable[];
  password?: string;
  countryCode?: string;
  coordinates?: {
    longitude: number;
    latitude: number;
    name: string;
  };
}

export interface ProfileDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  countryCode: string;
  pronouns: string;
  showPronouns: boolean;
  dob: string;
  displayAge: boolean;
  password?: string;
}

export interface Identity {
  identifyAs: string;
  wantToSee: string;
}

export interface Preference {
  status: string;
  minAge: number;
  maxAge: number;
  radius: number;
}

export interface Children {
  hasChildren: boolean;
  count: string;
  ageRanges: string[];
}

export interface Unavailable {
  start: string;
  end: string;
  days: string[];
  id: string;
}
