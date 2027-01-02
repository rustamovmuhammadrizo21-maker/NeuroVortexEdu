"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { useAuth } from "./AuthProvider";
import { authErrorMessage } from "@/lib/authErrors";
import { safeNext } from "@/lib/nextPath";
import { detectInApp } from "@/lib/inAppBrowser";
import { InAppNotice } from "./InAppNotice";

const noSubscribe = () => () => {};

/** Google hisobi orqali kirish / ro'yxatdan o'tish (Firebase'da Google provayderi yoqilgan bo'lishi kerak) */
export function GoogleButton({ next, onError }: { next?: string | null; onError: (msg: string) => void }) {
  const router = useRouter();
  const { bootstrap } = useAuth();
  const [busy, setBusy] = useState(false);
  const ua = useSyncExternalStore(noSubscribe, () => navigator.userAgent, () => "");
  const inApp = detectInApp(ua);

  async function go() {
    setBusy(true);
    onError("");
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const cred = await signInWithPopup(auth(), provider);
      try {
        await bootstrap(cred.user.displayName ?? undefined);
      } catch (e) {
        console.error("bootstrap", e);
      }
      router.push(safeNext(next) ?? "/dashboard");
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") onError(authErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {inApp ? <InAppNotice inApp={inApp} /> : <button type="button" onClick={go} disabled={busy} className="btn-ghost w-full">
        <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
        {busy ? "Kutilmoqda..." : "Google bilan davom etish"}
      </button>}
      <div className="flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" /> yoki email bilan <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
      </div>
    </>
  );
}
