"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LEGAL_VERSION } from "@/content/legal";
import { useAuth } from "./AuthProvider";
import { ConsentText } from "./ConsentText";
import { FormMessage } from "./AuthCard";

/** Hujjatlarning o'zini o'qishga to'sqinlik qilmaymiz */
const OPEN_PATHS = ["/privacy", "/terms", "/contact"];

/**
 * Joriy tahrirga rozilik bermagan foydalanuvchidan bir marta rozilik so'raydi:
 * Google orqali kirganlar, oldin ro'yxatdan o'tganlar va hujjat yangilanganda hamma.
 */
export function ConsentGate() {
  const { user, profile, bootstrap, logout } = useAuth();
  const path = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const needed = Boolean(user && profile && profile.consentVersion !== LEGAL_VERSION) && !OPEN_PATHS.includes(path);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (needed && !d.open) d.showModal();
    if (!needed && d.open) d.close();
  }, [needed]);

  async function accept(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await bootstrap(undefined, true);
    } catch {
      setError("Saqlab bo'lmadi. Internet aloqasini tekshirib, qayta urining.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="consent-title"
      onCancel={(e) => e.preventDefault()}
      onClose={() => {
        // Chrome ikkinchi Esc'da oynani baribir yopadi: rozilik hali kerak bo'lsa, qayta ochamiz
        if (needed) ref.current?.showModal();
      }}
      className="card m-auto w-[calc(100%-2rem)] max-w-md p-6 text-navy backdrop:bg-black/60 dark:text-neutral-100 sm:p-8"
    >
      <h2 id="consent-title" className="text-xl font-extrabold">Davom etishdan oldin</h2>
      <p className="mt-2 text-sm text-muted">
        Ismingiz, emailingiz va o&apos;quv natijalaringizni saqlaymiz, shunda darslarni to&apos;xtagan joyingizdan davom ettirasiz. Ular O&apos;zbekistondan tashqaridagi
        serverlarda turadi. Hisobingizni istalgan vaqtda o&apos;chirishingiz mumkin.
      </p>
      <form onSubmit={accept} className="mt-5 space-y-4">
        {error && <FormMessage type="error">{error}</FormMessage>}
        <label className="flex items-start gap-2.5 text-sm">
          <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-electric" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <ConsentText />
        </label>
        <button className="btn-primary w-full" disabled={!agree || busy}>
          {busy ? "Saqlanmoqda..." : "Roziman, davom etish"}
        </button>
        <button type="button" onClick={() => logout()} className="min-h-10 w-full text-sm font-semibold text-muted hover:underline">
          Rozi emasman, hisobdan chiqish
        </button>
      </form>
      <p className="mt-2 text-center text-xs text-muted">
        Hisobni butunlay o&apos;chirish uchun <Link href="/contact" className="underline">bizga yozing</Link>.
      </p>
    </dialog>
  );
}
