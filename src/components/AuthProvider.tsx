"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { onIdTokenChanged, signOut, type User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db, firebaseConfigured } from "@/lib/firebase/client";
import type { Role, UserProfile } from "@/lib/types";

interface AuthState {
  user: User | null;
  profile: UserProfile | null;
  role: Role | null;
  loading: boolean;
  configured: boolean;
  /** Serverda profil va rolni sinxronlaydi, keyin tokenni yangilaydi */
  bootstrap: (displayName?: string, consent?: boolean) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const Ctx = createContext<AuthState | null>(null);

export async function authedFetch(input: string, init: RequestInit = {}) {
  const u = auth().currentUser;
  if (!u) throw new Error("Tizimga kiring");
  const token = await u.getIdToken();
  const res = await fetch(input, {
    ...init,
    headers: { ...(init.headers ?? {}), Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? `Xato: ${res.status}`);
  return data;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(firebaseConfigured);

  useEffect(() => {
    if (!firebaseConfigured) return;
    return onIdTokenChanged(auth(), async (u) => {
      setUser(u);
      if (u) {
        const res = await u.getIdTokenResult();
        const r = res.claims.role;
        setRole(r === "admin" || r === "contributor" ? r : "student");
      } else {
        setRole(null);
        setProfile(null);
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    return onSnapshot(
      doc(db(), "users", user.uid),
      (s) => setProfile(s.exists() ? (s.data() as UserProfile) : null),
      () => setProfile(null),
    );
  }, [user]);

  const bootstrap = useCallback(async (displayName?: string, consent?: boolean) => {
    const data = await authedFetch("/api/auth/bootstrap", { method: "POST", body: JSON.stringify({ displayName, consent }) });
    if (data.claimsUpdated) await auth().currentUser?.getIdToken(true);
  }, []);

  const refresh = useCallback(async () => {
    const u = auth().currentUser;
    if (!u) return;
    await u.reload();
    await u.getIdToken(true);
    setUser(auth().currentUser);
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth());
  }, []);

  return (
    <Ctx.Provider value={{ user, profile, role, loading, configured: firebaseConfigured, bootstrap, logout, refresh }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth AuthProvider ichida ishlatilishi kerak");
  return c;
}
