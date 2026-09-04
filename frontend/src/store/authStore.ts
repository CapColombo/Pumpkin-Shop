import { create } from "zustand";
import { authApi, usersApi } from "../api/index.ts";
import { User } from "../types";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

interface AuthActions {
  setUser: (user: User | null) => void;
  login: (payload: LoginPayload) => Promise<AuthResult>;
  register: (payload: RegisterPayload) => Promise<AuthResult>;
  logout: () => void;
  updateProfile: (payload: UpdateProfilePayload) => Promise<AuthResult>;
  clearError: () => void;
  init: () => void;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  email: string;
  password: string;
  name?: string;
  phone?: string;
}

interface UpdateProfilePayload {
  name?: string;
  phone?: string;
  address?: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
  data?: User;
}

const getUserFromStorage = (): User | null => {
  try {
    const data = localStorage.getItem("user");
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

const getTokenFromStorage = (): string | null => {
  return localStorage.getItem("token");
};

const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const exp = payload.exp;
    if (!exp) return true;
    return Date.now() >= exp * 1000;
  } catch {
    return true;
  }
};

export const useAuthStore = create<AuthState & AuthActions>((set, get) => ({
  user: getUserFromStorage(),
  token: getTokenFromStorage(),
  isAuthenticated: false,
  loading: false,
  error: null,

  setUser: (user) => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
    set({ user, isAuthenticated: !!user && !!get().token });
  },

  init: () => {
    const token = getTokenFromStorage();
    const user = getUserFromStorage();

    if (token && user) {
      if (isTokenExpired(token)) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        set({ user: null, token: null, isAuthenticated: false });
        return;
      }
      set({ token, user, isAuthenticated: true });
    } else {
      set({ user: null, token: null, isAuthenticated: false });
    }
  },

  clearError: () => {
    set({ error: null });
  },

  login: async (payload) => {
    set({ loading: true, error: null });
    try {
      const res = await authApi.login(payload);
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      set({
        user: res.user,
        token: res.token,
        isAuthenticated: true,
        loading: false,
      });
      return { ok: true, data: res.user };
    } catch (e: any) {
      const error = e.response?.data?.message || "Не удалось войти";
      set({ error, loading: false });
      return { ok: false, error };
    }
  },

  register: async (payload) => {
    set({ loading: true, error: null });
    try {
      const res = await authApi.register(payload);
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      set({
        user: res.user,
        token: res.token,
        isAuthenticated: true,
        loading: false,
      });
      return { ok: true, data: res.user };
    } catch (e: any) {
      const error =
        e.response?.data?.message || "Не удалось зарегистрироваться";
      set({ error, loading: false });
      return { ok: false, error };
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  updateProfile: async (payload) => {
    set({ loading: true, error: null });
    try {
      const user = await usersApi.update(payload);
      localStorage.setItem("user", JSON.stringify(user));
      set({ user, loading: false });
      return { ok: true, data: user };
    } catch (e: any) {
      const error = e.response?.data?.message || "Ошибка сохранения";
      set({ error, loading: false });
      return { ok: false, error };
    }
  },
}));

// Селекторы
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () =>
  useAuthStore((state) => state.isAuthenticated);
export const useIsAdmin = () =>
  useAuthStore((state) => state.user?.role === "admin");
export const useAuthLoading = () => useAuthStore((state) => state.loading);
export const useAuthError = () => useAuthStore((state) => state.error);

export const isAdmin = () => {
  const state = useAuthStore.getState();
  return state.user?.role === "admin";
};
