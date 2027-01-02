"use client";

import { useState } from "react";
import { authedFetch, useAuth } from "./AuthProvider";
import { FormMessage } from "./AuthCard";

export function DeleteAccount() {
  const { user, role, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!user || role === "admin") return null;
  const matches = email.trim().toLowerCase() === (user.email ?? "").toLowerCase();

  async function remove(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await authedFetch("/api/account", { method: "DELETE", body: JSON.stringify({ email }) });
      await logout();
      window.location.replace("/"); // to'liq o'tish: aks holda RequireAuth kirish sahifasiga yuboradi
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xato");
      setBusy(false);
    }
  }

  return (
    <section className="card mt-6 p-6">
      <h2 className="font-bold">Hisobni o&apos;chirish</h2>
      <p className="mt-1 text-sm text-muted">Profilingiz, tugatgan darslaringiz va test natijalaringiz butunlay o&apos;chadi. Ularni qayta tiklab bo&apos;lmaydi.</p>
      {open ? (
        <form onSubmit={remove} className="mt-4 space-y-3">
          {error && <FormMessage type="error">{error}</FormMessage>}
          <div>
            <label className="label" htmlFor="del-email">Tasdiqlash uchun emailingizni yozing: {user.email}</label>
            <input id="del-email" type="email" className="input" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn-danger" disabled={!matches || busy}>{busy ? "O'chirilmoqda..." : "Hisobimni o'chirish"}</button>
            <button type="button" className="btn-ghost" onClick={() => setOpen(false)} disabled={busy}>Bekor qilish</button>
          </div>
        </form>
      ) : (
        <button type="button" className="btn-ghost mt-4" onClick={() => setOpen(true)}>Hisobni o&apos;chirish</button>
      )}
    </section>
  );
}
