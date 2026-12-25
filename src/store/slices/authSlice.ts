import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SupabaseUser } from "../../types/types";

interface AuthState {
  user: SupabaseUser;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: {
    id: "",
    email: "",
  },
  token: localStorage.getItem("supabase_token") || null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signupRequest: (
      state,
      action: PayloadAction<{
        email: string;
        password: string;
        name?: string;
        phone?: string;
      }>,
    ) => {
      void action;
      state.isLoading = true;
      state.error = null;
    },
    signupSuccess: (
      state,
      action: PayloadAction<{ accessToken: string; user: SupabaseUser }>,
    ) => {
      state.isLoading = false;
      state.token = action.payload.accessToken;
      state.user = action.payload.user;
    },
    signupFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.token = null;
      state.user = { id: "", email: "" };
      localStorage.removeItem("supabase_token");
      localStorage.removeItem("supabase_refresh_token");
    },
    signinRequest: (state, action: PayloadAction<{email: string, password: string}>) => {
      void action;
      state.isLoading = true;
      state.error = null;
    },
    signinSuccess: (state, action: PayloadAction<{ accessToken: string }>) => {
      state.isLoading = false;
      state.token = action.payload.accessToken;
    },
    signinFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    fetchUserRequest: (state, action: PayloadAction<{token: string}>) => {
      void action;
      state.isLoading = true;
      state.error = null;
    },
    fetchUserSuccess: (
      state,
      action: PayloadAction<{ user: SupabaseUser }>,
    ) => {
      state.isLoading = false;
      state.user = action.payload.user;
    },
    fetchUserFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const {
  signupRequest,
  signupSuccess,
  signupFailure,
  logout,
  signinRequest,
  signinSuccess,
  signinFailure,
  fetchUserRequest,
  fetchUserSuccess,
  fetchUserFailure,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
