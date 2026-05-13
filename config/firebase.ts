import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  // @ts-ignore
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { Platform } from "react-native";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkIL1va4ZmaZsWRQh4P_UvOEldPSHHaaM",
  authDomain: "lune-app1.firebaseapp.com",
  projectId: "lune-app1",
  storageBucket: "lune-app1.firebasestorage.app",
  messagingSenderId: "80485220466",
  appId: "1:80485220466:web:4d8e9ab9cbb58e91cec2eb",
  measurementId: "G-REE03SD2Q2",
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firebase Auth with persistence for the correct platform
const auth =
  Platform.OS === "web"
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });

export { app, auth };
