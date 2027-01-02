"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { useAuth } from "@/components/AuthProvider";
import { AuthCard, FormMessage } from "@/components/AuthCard";
import { GoogleButton } from "@/components/GoogleButton";
import { authErrorMessage } from "@/lib/authErrors";
import { rememberNext } from "@/lib/nextPath";
import { NotConfigured } from "@/components/ui/States";

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}

function RegisterForm() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const { bootstrap, configured } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!configured) return <NotConfigured />;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) return setError("Ismingizni kiriting.");
    if (password.length < 8) return setError("Parol kamida 8 belgidan iborat bo'lsin.");
    if (!agree) return setError("Maxfiylik shartlariga rozilik bildiring.");
    setBusy(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth(), email.trim(), password);
      await updateProfile(cred.user, { displayName: name.trim() });
      await sendEmailVerification(cred.user, { url: `${window.location.origin}/verify-email` });
      try {
        await bootstrap(name.trim());
      } catch (err) {
        console.error("bootstrap", err);
      }
      rememberNext(next);
      router.push("/verify-email");
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard title="Ro'yxatdan o'tish" subtitle="Hisob yarating va darslarni boshlang.">
      <form onSubmit={submit} className="space-y-4">
        {error && <FormMessage type="error">{error}</FormMessage>}
        <GoogleButton next={next} onError={setError} />
        <div>
          <label className="label" htmlFor="name">Ism</label>
          <input id="name" className="input" autoComplete="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label" htmlFor="pw">Parol (kamida 8 belgi)</label>
            <button type="button" onClick={() => setShowPw((v) => !v)} aria-pressed={showPw} className="mb-1.5 text-xs font-semibold text-electric">
              {showPw ? "Yashirish" : "Ko'rsatish"}
            </button>
          </div>
          <input id="pw" type={showPw ? "text" : "password"} className="input" autoComplete="new-password" autoCapitalize="off" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <label className="flex items-start gap-2.5 text-sm text-muted">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-electric" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>
            <Link href="/contact#privacy" className="font-semibold text-electric" target="_blank">
              Maxfiylik shartlari
            </Link>{" "}
            bilan tanishdim. 13 yoshdan kichik bo&apos;lsam, ota-onam yoki vasiyim ruxsati bor.
          </span>
        </label>
        <button className="btn-primary w-full" disabled={busy}>
          {busy ? "Yaratilmoqda..." : "Hisob yaratish"}
        </button>
        <p className="text-center text-sm text-muted">
          Hisobingiz bormi?{" "}
          <Link href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"} className="font-semibold text-electric">
            Kirish
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
