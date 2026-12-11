"use client";

import { useState } from "react";
import { CheckCircle2, Database, XCircle } from "lucide-react";
import { authedFetch } from "@/components/AuthProvider";
import { useAsync } from "@/lib/data";
import { firebaseConfigured, storageConfigured } from "@/lib/firebase/client";
import { AdminTitle } from "@/components/admin/kit";
import { ErrorBox, Loading } from "@/components/ui/States";

function Row({ ok, label, hint }: { ok: boolean; label: string; hint?: string }) {
  return (
    <li className="flex items-start gap-2.5 py-2">
      {ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald" /> : <XCircle className="mt-0.5 h-5 w-5 text-red-500" />}
      <div>
        <p className="font-medium">{label}</p>
        {hint && <p className="text-xs text-muted">{hint}</p>}
      </div>
    </li>
  );
}

export default function AdminSettings() {
  const { data, error, loading, reload } = useAsync(() => authedFetch("/api/admin/settings") as Promise<{ founders: string[]; foundersConfigured: boolean }>, []);
  const [seed, setSeed] = useState<{ busy: boolean; result?: string; error?: string }>({ busy: false });

  async function runSeed() {
    if (!window.confirm("Boshlang'ich ta'limiy kontent yuklansinmi? Mavjud hujjatlar qayta yozilmaydi.")) return;
    setSeed({ busy: true });
    try {
      const r = await authedFetch("/api/admin/seed", { method: "POST" });
      setSeed({ busy: false, result: Object.entries(r.counts as Record<string, number>).map(([k, v]) => `${k}: ${v}`).join(", ") });
    } catch (e) {
      setSeed({ busy: false, error: e instanceof Error ? e.message : String(e) });
    }
  }

  return (
    <>
      <AdminTitle title="Sozlamalar" text="Tizim holati va boshlang'ich kontent" />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="font-bold">Tizim holati</h2>
          {loading && <Loading />}
          {error && <ErrorBox message={error} onRetry={reload} />}
          <ul className="mt-2 divide-y divide-slate-100 text-sm dark:divide-white/5">
            <Row ok={firebaseConfigured} label="Firebase web konfiguratsiyasi" />
            <Row ok={storageConfigured} label="Firebase Storage (rasm yuklash)" hint="Ixtiyoriy. Sozlanmagan bo'lsa rasm havolasini qo'lda kiritasiz." />
            {data && <Row ok label="Server (Admin SDK) ulangan" />}
            {data && (
              <Row
                ok={data.foundersConfigured}
                label={`Asoschi adminlar: ${data.founders.join(", ") || "—"}`}
                hint={data.foundersConfigured ? "Ikkala asoschi ham sozlangan." : "FOUNDER_ADMIN_EMAIL_1 va FOUNDER_ADMIN_EMAIL_2 ni Vercel'da to'ldiring."}
              />
            )}
          </ul>
        </section>
        <section className="card p-6">
          <h2 className="flex items-center gap-2 font-bold"><Database className="h-5 w-5 text-electric" /> Boshlang&apos;ich ta&apos;limiy kontent</h2>
          <p className="mt-2 text-sm text-muted">
            To&apos;rtta akademiya, kurslar tuzilmasi, modullar, to&apos;liq yozilgan darslar, testlar va resurslarni bazaga yuklaydi.
            Takroriy bosish xavfsiz: mavjud (va siz tahrirlagan) hujjatlar qayta yozilmaydi.
          </p>
          <button className="btn-primary mt-4" onClick={runSeed} disabled={seed.busy}>{seed.busy ? "Yuklanmoqda (1 daqiqagacha)..." : "Kontentni yuklash"}</button>
          {seed.result && <p className="mt-3 rounded-xl bg-emerald/10 p-3 text-sm text-emerald-600 dark:text-emerald">Tayyor ✓ {seed.result}</p>}
          {seed.error && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{seed.error}</p>}
        </section>
      </div>
    </>
  );
}
