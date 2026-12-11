"use client";

import { useState } from "react";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { useAsync } from "@/lib/data";
import { AdminTitle } from "@/components/admin/kit";
import { Empty, ErrorBox, Loading } from "@/components/ui/States";
import type { AuditLog } from "@/lib/types";

export default function AdminAudit() {
  const [actor, setActor] = useState("");
  const [max, setMax] = useState(100);
  const { data, error, loading, reload } = useAsync(async () => {
    const s = await getDocs(query(collection(db(), "adminActivityLogs"), orderBy("at", "desc"), limit(max)));
    return s.docs.map((d) => ({ ...(d.data() as AuditLog), id: d.id }));
  }, [max]);
  const actors = [...new Set((data ?? []).map((l) => l.actorEmail))];
  const list = (data ?? []).filter((l) => !actor || l.actorEmail === actor);

  return (
    <>
      <AdminTitle title="Audit log" text="Har bir o'zgarishni qaysi asoschi yoki admin qilgani qayd etiladi. Yozuvlarni faqat server yaratadi, ularni o'zgartirib bo'lmaydi." />
      <select className="input mb-5 !w-auto" value={actor} onChange={(e) => setActor(e.target.value)} aria-label="Bajaruvchi">
        <option value="">Barcha adminlar</option>
        {actors.map((a) => <option key={a}>{a}</option>)}
      </select>
      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && list.length === 0 && <Empty title="Yozuvlar yo'q" />}
      {list.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-light text-left text-xs text-muted uppercase dark:bg-navy">
              <tr><th className="px-4 py-3">Vaqt</th><th className="px-4 py-3">Kim</th><th className="px-4 py-3">Amal</th><th className="px-4 py-3">Obyekt</th><th className="px-4 py-3">Tafsilot</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {list.map((l) => (
                <tr key={l.id}>
                  <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap text-muted">{new Date(l.at).toLocaleString("uz-UZ")}</td>
                  <td className="px-4 py-2.5 font-medium">{l.actorEmail}</td>
                  <td className="px-4 py-2.5"><span className="badge bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300">{l.action}</span></td>
                  <td className="px-4 py-2.5 font-mono text-xs">{l.collection}/{l.docId}</td>
                  <td className="px-4 py-2.5 text-muted">{l.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data && data.length >= max && <button className="btn-ghost mt-4" onClick={() => setMax((m) => m + 100)}>Ko&apos;proq yuklash</button>}
    </>
  );
}
