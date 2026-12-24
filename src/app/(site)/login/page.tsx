"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { useAuth } from "@/components/AuthProvider";
import { AuthCard, FormMessage } from "@/components/AuthCard";
import { GoogleButton } from "@/components/GoogleButton";
import { authErrorMessage } from "@/lib/authErrors";
import { rememberNext, safeNext } from "@/lib/nextPath";
import { NotConfigured } from "@/components/ui/States";

function LoginForm() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const { bootstrap, configured } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!configured) return <NotConfigured />;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const cred = await signInWithEmailAndPassword(auth(), email.trim(), password);
      try {
        await bootstrap();
      } catch (err) {
        console.error("bootstrap", err);
      }
      if (!cred.user.emailVerified) rememberNext(next);
      router.push(cred.user.emailVerified ? (safeNext(next) ?? "/dashboard") : "/verify-email");
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard title="Xush kelibsiz" subtitle="Hisobingizga kiring va o'qishni davom ettiring.">
      <form onSubmit={submit} className="space-y-4">
        {error && <FormMessage type="error">{error}</FormMessage>}
        <GoogleButton next={next} onError={setError} />
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label" htmlFor="password">Parol</label>
            <Link href="/forgot-password" className="mb-1.5 text-xs font-semibold text-electric">
              Parolni unutdingizmi?
            </Link>
          </div>
          <input id="password" type="password" className="input" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button className="btn-primary w-full" disabled={busy}>
          {busy ? "Kirilmoqda..." : "Kirish"}
        </button>
        <p className="text-center text-sm text-muted">
          Hisobingiz yo&apos;qmi?{" "}
          <Link href={next ? `/register?next=${encodeURIComponent(next)}` : "/register"} className="font-semibold text-electric">
            Ro&apos;yxatdan o&apos;ting
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
