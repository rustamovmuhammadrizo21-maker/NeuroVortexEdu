"use client";

import { useEffect, useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { auth, db } from "@/lib/firebase/client";
import { useAuth } from "@/components/AuthProvider";
import { RequireAuth } from "@/components/RequireAuth";
import { DeleteAccount } from "@/components/DeleteAccount";
import { FormMessage } from "@/components/AuthCard";
import { ROLE_LABEL } from "@/lib/types";

function Profile() {
  const { user, profile, role, bootstrap } = useAuth();
  const [sync, setSync] = useState<{ busy: boolean; text?: string; ok?: boolean }>({ busy: false });

  async function resync() {
    setSync({ busy: true });
    try {
      await bootstrap();
      await auth().currentUser?.getIdToken(true);
      setSync({ busy: false, ok: true, text: "Tekshirildi. Agar rol o'zgarmasa, chiqib qayta kiring." });
    } catch (e) {
      setSync({ busy: false, ok: false, text: e instanceof Error ? e.message : String(e) });
    }
  }
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [msg, setMsg] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.displayName ?? "");
      setBio(profile.bio ?? "");
    }
  }, [profile]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await updateDoc(doc(db(), "users", user!.uid), { displayName: name.trim().slice(0, 80), bio: bio.trim().slice(0, 500), updatedAt: Date.now() });
      await updateProfile(auth().currentUser!, { displayName: name.trim() });
      setMsg({ type: "success", text: "Saqlandi." });
    } catch (err) {
      setMsg({ type: "error", text: err instanceof Error ? err.message : "Xato" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-page max-w-2xl py-12">
      <h1 className="text-3xl font-extrabold">Profil</h1>
      <div className="card mt-6 p-6">
        <dl className="grid grid-cols-[120px_1fr] gap-y-2 text-sm">
          <dt className="text-muted">Email</dt>
          <dd className="font-medium">{user?.email} {user?.emailVerified ? "(tasdiqlangan)" : "(tasdiqlanmagan)"}</dd>
          <dt className="text-muted">Rol</dt>
          <dd className="font-medium">{role ? ROLE_LABEL[role] : "—"}{profile?.isFounder ? " · Asoschi" : ""}</dd>
          {profile?.createdAt && (
            <>
              <dt className="text-muted">Ro&apos;yxatdan</dt>
              <dd>{new Date(profile.createdAt).toLocaleDateString("uz-UZ")}</dd>
            </>
          )}
        </dl>
        <button type="button" className="btn-ghost mt-4 !py-2 text-xs" onClick={resync} disabled={sync.busy}>
          {sync.busy ? "Tekshirilmoqda..." : "Rolni qayta tekshirish"}
        </button>
        {sync.text && <div className="mt-3"><FormMessage type={sync.ok ? "success" : "error"}>{sync.text}</FormMessage></div>}
      </div>
      <form onSubmit={save} className="card mt-6 space-y-4 p-6">
        {msg && <FormMessage type={msg.type}>{msg.text}</FormMessage>}
        <div>
          <label className="label" htmlFor="name">Ism</label>
          <input id="name" className="input" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="bio">O&apos;zingiz haqingizda (ixtiyoriy)</label>
          <textarea id="bio" className="input min-h-24" maxLength={500} value={bio} onChange={(e) => setBio(e.target.value)} />
          <p className="mt-1 text-xs text-muted">Profilingiz boshqa o&apos;quvchilarga ko&apos;rinmaydi.</p>
        </div>
        <button className="btn-primary" disabled={busy}>{busy ? "Saqlanmoqda..." : "Saqlash"}</button>
      </form>
      <DeleteAccount />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <RequireAuth>
      <Profile />
    </RequireAuth>
  );
}
