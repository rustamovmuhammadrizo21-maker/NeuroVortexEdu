"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { sendEmailVerification } from "firebase/auth";
import { MailCheck } from "lucide-react";
import { auth } from "@/lib/firebase/client";
import { useAuth } from "@/components/AuthProvider";
import { AuthCard, FormMessage } from "@/components/AuthCard";
import { authErrorMessage } from "@/lib/authErrors";
import { takeNext } from "@/lib/nextPath";
import { Loading, NotConfigured } from "@/components/ui/States";

export default function VerifyEmailPage() {
  const router = useRouter();
  const { user, loading, configured, refresh, bootstrap } = useAuth();
  const [msg, setMsg] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  if (!configured) return <NotConfigured />;
  if (loading) return <Loading />;
  if (!user)
    return (
      <AuthCard title="Emailni tasdiqlash">
        <p className="text-sm text-muted">Email tasdiqlangan bo&apos;lsa, hisobingizga kiring.</p>
        <Link href="/login" className="btn-primary mt-4 w-full">
          Kirish
        </Link>
      </AuthCard>
    );

  async function check() {
    setBusy(true);
    setMsg(null);
    try {
      await refresh();
      if (auth().currentUser?.emailVerified) {
        await bootstrap(); // asoschilar uchun admin roli shu yerda beriladi
        router.push(takeNext() ?? "/dashboard");
      } else setMsg({ type: "error", text: "Email hali tasdiqlanmagan. Pochtangizdagi havolani bosing." });
    } catch (e) {
      setMsg({ type: "error", text: authErrorMessage(e) });
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    setBusy(true);
    setMsg(null);
    try {
      await sendEmailVerification(auth().currentUser!, { url: `${window.location.origin}/verify-email` });
      setMsg({ type: "success", text: "Tasdiqlash xati qayta yuborildi." });
    } catch (e) {
      setMsg({ type: "error", text: authErrorMessage(e) });
    } finally {
      setBusy(false);
    }
  }

  if (user.emailVerified)
    return (
      <AuthCard title="Email tasdiqlandi">
        <button className="btn-primary w-full" onClick={check} disabled={busy}>
          Davom etish
        </button>
      </AuthCard>
    );

  return (
    <AuthCard title="Emailingizni tasdiqlang" subtitle={`Tasdiqlash havolasi ${user.email} manziliga yuborildi.`}>
      <MailCheck className="h-12 w-12 text-electric" />
      <p className="mt-3 text-sm text-muted">
        Darslarni hozirning o&apos;zida boshlashingiz mumkin. Emailni keyinroq tasdiqlang: pochtangizga kelgan havolani bosing (Spam papkasini ham tekshiring).
      </p>
      {msg && (
        <div className="mt-4">
          <FormMessage type={msg.type}>{msg.text}</FormMessage>
        </div>
      )}
      <div className="mt-5 grid gap-2">
        <button className="btn-primary" onClick={() => router.push(takeNext() ?? "/#academies")}>
          Darsni boshlash
        </button>
        <button className="btn-ghost" onClick={check} disabled={busy}>
          Emailni tasdiqladim
        </button>
        <button className="min-h-10 text-center text-sm font-semibold text-electric" onClick={resend} disabled={busy}>
          Xatni qayta yuborish
        </button>
      </div>
    </AuthCard>
  );
}
