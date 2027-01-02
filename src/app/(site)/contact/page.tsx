import type { Metadata } from "next";
import Link from "next/link";
import { Camera, Mail, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";
import { CONTACT } from "@/content/contact";
import { PageHeader } from "@/components/ui/States";

export const metadata: Metadata = { title: "Aloqa va ma'lumot" };

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Aloqa" title="Aloqa va ma'lumot" text="Savol, taklif yoki xatolik topdingizmi? Biz bilan bog'laning." />
      <div className="container-page grid gap-6 py-14 lg:grid-cols-2">
        <section className="card p-8">
          <MessageCircle className="h-8 w-8 text-emerald" />
          <h2 className="mt-3 text-xl font-bold">Biz bilan bog&apos;lanish</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={CONTACT.telegram.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <Send className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-muted">Telegram</span>
                  <span className="font-semibold group-hover:text-emerald">{CONTACT.telegram.handle}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <Camera className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-muted">Instagram</span>
                  <span className="font-semibold group-hover:text-emerald">{CONTACT.instagram.handle}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">Email</span>
                  <span className="block break-all font-semibold group-hover:text-emerald">{CONTACT.email}</span>
                </span>
              </a>
            </li>
            {CONTACT.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="group flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted">Telefon</span>
                    <span className="font-semibold group-hover:text-emerald">{p.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Darsda xato topsangiz, dars nomi va xatoni yozib yuboring, tekshirib tuzatamiz.
          </p>
        </section>
        <section id="privacy" className="card scroll-mt-24 p-8">
          <ShieldCheck className="h-8 w-8 text-emerald" />
          <h2 className="mt-3 text-xl font-bold">Maxfiylik va yosh o&apos;quvchilar</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
            <li>Biz faqat ism, email va o&apos;quv progressingizni saqlaymiz. Telefon, manzil yoki tug&apos;ilgan sana so&apos;ralmaydi.</li>
            <li>Profilingiz ommaga ko&apos;rinmaydi. Uni faqat siz va platforma administratorlari ko&apos;radi.</li>
            <li>Videolar youtube-nocookie.com orqali ko&apos;rsatiladi, bu kuzatuv cookie-larini kamaytiradi.</li>
            <li>
              Sayt sifatini yaxshilash uchun umumiy tashrif statistikasi yuritiladi: qaysi sahifa ochilgani, davlat, qurilma turi va qaysi
              saytdan kelingani. U cookie ishlatmaydi va ismingiz yoki emailingiz bilan bog&apos;lanmaydi.
            </li>
            <li>Reklama yo&apos;q va ma&apos;lumotlaringiz uchinchi tomonlarga sotilmaydi.</li>
            <li>18 yoshga to&apos;lmagan o&apos;quvchilar ota-ona yoki vasiy roziligi bilan ro&apos;yxatdan o&apos;tadi.</li>
            <li>Hisobingiz va ma&apos;lumotlaringizni Profil sahifasida o&apos;zingiz o&apos;chira olasiz.</li>
          </ul>
          <p className="mt-4 text-sm">
            To&apos;liq matn: <Link href="/privacy" className="font-semibold text-emerald hover:underline">Maxfiylik siyosati</Link> va{" "}
            <Link href="/terms" className="font-semibold text-emerald hover:underline">Foydalanish shartlari</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
