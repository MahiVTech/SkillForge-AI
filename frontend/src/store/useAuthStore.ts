import { create } from "zustand";
import api from "../lib/api";

export interface User {
  id: string;
  name: string;
  email: string;
  xp: number;
  level: number;
  streak: number;
  xpToNextLevel?: number;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchMe: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  login: async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("sf_token", data.token);
    set({ user: data.user });
  },

  register: async (name, email, password) => {
    const { data } = await api.post("/auth/register", { name, email, password });
    localStorage.setItem("sf_token", data.token);
    set({ user: data.user });
  },

  logout: () => {
    localStorage.removeItem("sf_token");
    set({ user: null });
  },

  fetchMe: async () => {
    const token = localStorage.getItem("sf_token");
    if (!token) return set({ loading: false });
    try {
      const { data } = await api.get("/users/me");
      set({ user: data, loading: false });
    } catch {
      localStorage.removeItem("sf_token");
      set({ user: null, loading: false });
    }
  },
}));
