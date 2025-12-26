import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState } from "../../types";

const loadSavedAuth = (): AuthState | null => {
  try {
    const raw = localStorage.getItem("auth");
    return raw ? (JSON.parse(raw) as AuthState) : null;
  } catch (error) {
    console.warn("Failed to parse saved auth state", error);
    return null;
  }
};

const savedAuth = loadSavedAuth();

const initialState: AuthState = {
  isLoggedIn: savedAuth?.isLoggedIn ?? false,
  user: savedAuth?.user ?? null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ name: string; password: string }>
    ) => {
      const { name, password } = action.payload;

      if (name === "admin" && password === "admin") {
        state.isLoggedIn = true;
        state.user = { name };

        localStorage.setItem(
          "auth",
          JSON.stringify({
            isLoggedIn: true,
            user: { name },
          })
        );
      } else {
        alert("Wrong username or password");
      }
    },

    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;

      localStorage.removeItem("auth");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
