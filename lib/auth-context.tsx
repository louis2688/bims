"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { DEMO_USERS, DemoUser, Role } from "./mock-data";

interface AuthContextValue {
  user: DemoUser | null;
  loading: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  loginAsDemo: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "nbii-demo-session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoUser;
        setUser(parsed);
      }
    } catch {
      // ignore corrupt storage in demo
    }
    setLoading(false);
  }, []);

  const persist = (u: DemoUser | null) => {
    if (u) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else window.localStorage.removeItem(STORAGE_KEY);
  };

  const login: AuthContextValue["login"] = (email, password) => {
    const match = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!match) return { ok: false, error: "Email or password is incorrect." };
    setUser(match);
    persist(match);
    return { ok: true };
  };

  const loginAsDemo: AuthContextValue["loginAsDemo"] = (role) => {
    const match = DEMO_USERS.find((u) => u.role === role);
    if (match) {
      setUser(match);
      persist(match);
    }
  };

  const logout = () => {
    setUser(null);
    persist(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, loginAsDemo, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
