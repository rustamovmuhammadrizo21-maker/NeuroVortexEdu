import type { Metadata } from "next";
import { Mail, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/States";

export const metadata: Metadata = { title: "Aloqa va ma'lumot" };

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Aloqa" title="Aloqa va ma'lumot" text="Savol, taklif yoki xatolik topdingizmi? Biz bilan bog'laning." />
      <div className="container-page grid gap-6 py-14 lg:grid-cols-2">
        <section className="card p-8">
          <Mail className="h-8 w-8 text-electric" />
          <h2 className="mt-3 text-xl font-bold">Biz bilan bog&apos;lanish</h2>
          {CONTACT_EMAIL ? (
            <p className="mt-2 text-muted">
              Email:{" "}
              <a className="font-semibold text-electric" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          ) : (
            <p className="mt-2 text-muted">Aloqa manzili tez orada e&apos;lon qilinadi. Hozircha yangiliklarni E&apos;lonlar bo&apos;limida kuzating.</p>
          )}
          <p className="mt-4 text-sm text-muted">
            Darsda xato topsangiz, dars nomi va xatoni yozib yuboring — kontentni tekshirib, tuzatamiz.
          </p>
        </section>
        <section id="privacy" className="card scroll-mt-24 p-8">
          <ShieldCheck className="h-8 w-8 text-emerald" />
          <h2 className="mt-3 text-xl font-bold">Maxfiylik va yosh o&apos;quvchilar</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
            <li>Biz faqat ism, email va o&apos;quv progressingizni saqlaymiz. Telefon, manzil yoki tug&apos;ilgan sana so&apos;ralmaydi.</li>
            <li>Profilingiz ommaga ko&apos;rinmaydi — uni faqat siz va platforma administratorlari ko&apos;radi.</li>
            <li>Videolar youtube-nocookie.com orqali ko&apos;rsatiladi, bu kuzatuv cookie-larini kamaytiradi.</li>
            <li>Reklama yo&apos;q va ma&apos;lumotlaringiz uchinchi tomonlarga sotilmaydi.</li>
            <li>13 yoshdan kichik o&apos;quvchilar ota-ona yoki vasiy ruxsati bilan ro&apos;yxatdan o&apos;tishi kerak.</li>
            <li>Hisobingiz va ma&apos;lumotlaringizni o&apos;chirishni so&apos;rash uchun biz bilan bog&apos;laning.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
