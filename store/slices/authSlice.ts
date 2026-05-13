import { AuthService } from "@/services/auth-service";
import { AuthUser, LoginPayload } from "@/types";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

export const handleSignIn = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, thunkAPI) => {
    try {
      const response = await AuthService.login(payload);
      return thunkAPI.fulfillWithValue(response);
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message || "Login failed");
    }
  },
);

interface AuthState {
  registrationData?:
    | AuthUser
    | (Partial<AuthUser> & {
        password?: string;
        mobile?: string;
        countryCode?: string;
      });
  isAuthenticated: boolean;
  token: string | null;
  refreshToken: string | null;
  loading: boolean;
}

const initialState: AuthState = {
  registrationData: undefined,
  isAuthenticated: false,
  token: null,
  refreshToken: null,
  loading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setRegistrationData: (
      state,
      action: PayloadAction<Partial<AuthState["registrationData"]>>,
    ) => {
      state.registrationData = {
        ...(state.registrationData || {}),
        ...(action.payload as any),
      };
    },
    clearRegistrationData: (state) => {
      state.registrationData = initialState.registrationData;
    },
    setAuth: (state, action: PayloadAction<{ token: string; user: any }>) => {
      state.token = action.payload.token;
      state.registrationData = action.payload.user;
      state.isAuthenticated = true;
    },
    logout: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(handleSignIn.pending, (state) => {
        state.loading = true;
      })
      .addCase(handleSignIn.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.token = action.payload.accessToken ?? null;
          state.refreshToken = action.payload.refreshToken ?? null;
          state.registrationData = action.payload.user;
          state.isAuthenticated = true;
        }
      })
      .addCase(handleSignIn.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setRegistrationData, clearRegistrationData, setAuth, logout } =
  authSlice.actions;
export default authSlice.reducer;
