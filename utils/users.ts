import { SESSION_KEY, STORAGE_KEY } from "@/constants";
import { User } from "@/types";

export function saveUsers(u: User[] ) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
}

export function saveSession(u: User | null) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(u));
}

export function loadUsers(): User[] | [] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}
