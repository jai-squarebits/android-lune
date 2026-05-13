import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers, configureStore, Reducer } from "@reduxjs/toolkit";
import { Platform } from "react-native";
import {
  createTransform,
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import authReducer from "./slices/authSlice";

// Transform to blacklist the password field from registrationData
const authTransform = createTransform(
  // transform state on its way to being serialized and persisted.
  (inboundState: any) => {
    const { registrationData, ...rest } = inboundState;
    if (registrationData) {
      const { password, ...registrationDataWithoutPassword } = registrationData;
      return { ...rest, registrationData: registrationDataWithoutPassword };
    }
    return inboundState;
  },
  // transform state being rehydrated
  (outboundState) => outboundState,
  // define which reducers this transform gets applied to.
  { whitelist: ["auth"] },
);

const createNoopStorage = () => {
  return {
    getItem(_key: string) {
      return Promise.resolve(null);
    },
    setItem(_key: string, value: any) {
      return Promise.resolve(value);
    },
    removeItem(_key: string) {
      return Promise.resolve();
    },
  };
};

const storage =
  Platform.OS === "web" && typeof window === "undefined"
    ? createNoopStorage()
    : AsyncStorage;

const persistConfig = {
  key: "root",
  version: 1,
  storage,
  transforms: [authTransform],
};

const rootReducer = combineReducers({
  auth: authReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer as Reducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
