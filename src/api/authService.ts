import { getValidToken } from "../utils/getValidToken";
import { handleForceLogout } from "../utils/handleForceLogout";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

type Session = { access_token: string; refresh_token: string };

const saveSession = (session: Session) => {
  localStorage.setItem("supabase_token", session.access_token);
  localStorage.setItem("supabase_refresh_token", session.refresh_token);
};

export const authService = {
  async signUp(email: string, password: string, name?: string, phone?: string) {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        email,
        password,
        data: {
          ...(name ? { name } : {}),
          ...(phone ? { phone } : {}),
        },
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error_description || data.msg || "Sign up failed");
    
    if (data.access_token) {
      saveSession(data);
    } else if (data.session?.access_token) {
      saveSession(data.session);
    }
    return data;
  },

  async signIn(email: string, password: string) {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error_description || data.msg || "Sign in failed");
    
    if (data.access_token) {
      saveSession(data);
    }
    return data;
  },

  async refreshSession(): Promise<string | null> {
    const refreshToken = localStorage.getItem("supabase_refresh_token");
    if (!refreshToken) return null;

    const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    if ([400, 401, 403].includes(response.status)) return null;
    if (!response.ok) throw new Error("Could not refresh your session. Please try again.");

    const data = (await response.json()) as Session;
    saveSession(data);
    return data.access_token;
  },

  async signOut() {
    const token = localStorage.getItem("supabase_token");
    if (token) {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${token}`,
        },
      });
      localStorage.removeItem("supabase_token");
      localStorage.removeItem("supabase_refresh_token");
    }
  },

  getToken(): string | null {
    return localStorage.getItem("supabase_token");
  },

  async getCurrentUser(token: string) {
    const validToken = await getValidToken(token);
    const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      method: "GET",
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${validToken}`,
      },
    });

    const data = await response.json();
    if (response.status === 401 || data.error_code === "jwt_expired") {
      handleForceLogout();
      throw new Error("Session expired. Please log in again.");
    }
    if (!response.ok) throw new Error(data.error_description || data.msg || "Failed to fetch user");
    return data;
  },

  async resetPassword(email: string) {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/recover`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        email,
        options: {
          redirectTo: `${window.location.origin}/reset-password`,
        },
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error_description || data.msg || "Failed to send reset link");
    return data;
  },

  async updatePassword(password: string, accessToken: string) {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        password,
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error_description || data.msg || "Failed to update password");
    return data;
  },
};
