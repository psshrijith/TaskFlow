import { authService } from "../api/authService";
import { store } from "../store";
import { signinSuccess } from "../store/slices/authSlice";
import { handleForceLogout, isTokenExpired } from "./handleForceLogout";

// Shared, so requests made at the same time wait for one refresh
let refreshing: Promise<string> | null = null;

const refresh = async () => {
  const accessToken = await authService.refreshSession();

  if (!accessToken) {
    handleForceLogout();
    throw new Error("Session expired. Please log in again.");
  }

  store.dispatch(signinSuccess({ accessToken }));
  return accessToken;
};

export const getValidToken = async (token: string) => {
  if (!isTokenExpired(token)) return token;

  refreshing ??= refresh().finally(() => {
    refreshing = null;
  });
  return refreshing;
};
