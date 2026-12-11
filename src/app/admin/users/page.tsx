"use client";

import { useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { Crown, Search } from "lucide-react";
import { db } from "@/lib/firebase/client";
import { useAsync } from "@/lib/data";
import { authedFetch, useAuth } from "@/components/AuthProvider";
import { AdminTitle } from "@/components/admin/kit";
import { ErrorBox, Loading } from "@/components/ui/States";
import { ROLE_LABEL, type Role, type UserProfile } from "@/lib/types";

export default function AdminUsers() {
  const { user } = useAuth();
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const { data, error, loading, reload } = useAsync(async () => {
    const s = await getDocs(collection(db(), "users"));
    return s.docs.map((d) => d.data() as UserProfile & { disabled?: boolean }).sort((a, b) => Number(b.isFounder) - Number(a.isFounder) || (b.createdAt ?? 0) - (a.createdAt ?? 0));
  }, []);

  async function act(uid: string, body: Record<string, unknown>, confirmText: string) {
    if (!window.confirm(confirmText)) return;
    setBusy(uid);
    try {
      await authedFetch("/api/admin/users", { method: "POST", body: JSON.stringify({ uid, ...body }) });
      reload();
    } catch (e) {
      window.alert(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  const list = (data ?? []).filter((u) => !q || `${u.displayName} ${u.email}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <AdminTitle title="Foydalanuvchilar" text="Rollarni boshqarish. Asoschi adminlarni o'zgartirib bo'lmaydi. Rol o'zgarishi foydalanuvchi qayta kirganda kuchga kiradi." />
      <div className="relative mb-5 max-w-sm">
        <Search className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
        <input className="input !pl-9" placeholder="Ism yoki email..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      <div className="grid gap-2.5">
        {list.map((u) => {
          const locked = u.isFounder || u.uid === user?.uid;
          return (
            <div key={u.uid} className="card flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 font-semibold">
                  {u.isFounder && <Crown className="h-4 w-4 text-amber-500" aria-label="Asoschi" />} {u.displayName}
                  {u.disabled && <span className="badge bg-red-100 text-red-700">Bloklangan</span>}
                </p>
                <p className="text-xs text-muted">{u.email}</p>
              </div>
              <select
                className="input !w-auto"
                value={u.role}
                disabled={locked || busy === u.uid}
                onChange={(e) => act(u.uid, { action: "setRole", role: e.target.value as Role }, `${u.email} roli "${ROLE_LABEL[e.target.value as Role]}" ga o'zgartirilsinmi?`)}
                aria-label="Rol"
              >
                <option value="student">O&apos;quvchi</option>
                <option value="contributor">Muallif</option>
                <option value="admin">Admin</option>
              </select>
              {!locked && (
                <button
                  className={u.disabled ? "btn-ghost !py-2 text-xs" : "btn-ghost !py-2 text-xs text-red-600"}
                  disabled={busy === u.uid}
                  onClick={() => act(u.uid, { action: "setDisabled", disabled: !u.disabled }, u.disabled ? "Blokdan chiqarilsinmi?" : "Foydalanuvchi bloklansinmi? U tizimga kira olmaydi.")}
                >
                  {u.disabled ? "Blokdan chiqarish" : "Bloklash"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
