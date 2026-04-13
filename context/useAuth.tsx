"use client";

import { SESSION_KEY } from "@/constants";
import { User } from "@/types";
import { loadSession, saveSession } from "@/utils/users";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface UserAuthContext {
  user: User | null;
  loading: boolean;
  login: (user: User) => void; //
  logout: () => void;
}
const AuthUserContext = createContext<UserAuthContext | null>(null);

export const AuthUserContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    function getProfile() {
      try {
        const user = loadSession();
        setUser(user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    getProfile();
  }, []);
  
  const login = (userData: User) => {
    saveSession(userData);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthUserContext value={{ user, loading, login, logout }}>
      {children}
    </AuthUserContext>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthUserContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthUserContextProvider");
  }
  return ctx;
};
