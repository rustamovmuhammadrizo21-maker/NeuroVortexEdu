"use client";

import Link from "next/link";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { useAuth } from "@/components/AuthProvider";
import { AuthCard, FormMessage } from "@/components/AuthCard";
import { authErrorMessage } from "@/lib/authErrors";
import { NotConfigured } from "@/components/ui/States";

export default function ForgotPasswordPage() {
  const { configured } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (!configured) return <NotConfigured />;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await sendPasswordResetEmail(auth(), email.trim(), { url: `${window.location.origin}/login` });
      setSent(true);
    } catch (err) {
      const code = (err as { code?: string }).code;
      // Hisob mavjudligini oshkor qilmaslik uchun user-not-found ham "yuborildi" deb ko'rsatiladi
      if (code === "auth/user-not-found") setSent(true);
      else setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard title="Parolni tiklash" subtitle="Emailingizga parolni yangilash havolasini yuboramiz.">
      {sent ? (
        <div className="space-y-4">
          <FormMessage type="success">
            Agar bu email bilan hisob mavjud bo&apos;lsa, parolni tiklash havolasi yuborildi. Pochtangizni (va Spam papkasini) tekshiring.
          </FormMessage>
          <Link href="/login" className="btn-primary w-full">
            Kirish sahifasiga
          </Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          {error && <FormMessage type="error">{error}</FormMessage>}
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" className="input" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button className="btn-primary w-full" disabled={busy}>
            {busy ? "Yuborilmoqda..." : "Havola yuborish"}
          </button>
          <p className="text-center text-sm">
            <Link href="/login" className="font-semibold text-electric">
              Kirish sahifasiga qaytish
            </Link>
          </p>
        </form>
      )}
    </AuthCard>
  );
}
