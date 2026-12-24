import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/States";
import { Founders } from "@/components/Founders";

export const metadata: Metadata = { title: "Biz haqimizda" };

const PRINCIPLES = [
  ["Noldan boshlaymiz", "Darsni tushunish uchun oldindan bilim kerak emas. Avval kundalik misol, keyin qoida."],
  ["Taxmin yozmaymiz", "Imtihon va grant talablari o'zgarib turadi, shuning uchun aniq raqam o'rniga rasmiy manbani va uni tekshirish yo'lini ko'rsatamiz."],
  ["Xatoni izohlaymiz", "Testda noto'g'ri javob bersangiz, to'g'ri javob va sababi yoziladi."],
  ["Xatomizni tuzatamiz", "Darsda xato topsangiz, yozing. Tekshirib, tuzatamiz."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Biz haqimizda" text="NeuroVortex Edu ikki o'quvchi yaratgan bepul ta'lim platformasi. Dasturlash, ingliz tili, kompyuter fanlari va xorijda o'qish haqida o'zbek tilida, sodda qilib yozamiz." />
      <div className="container-page max-w-5xl space-y-16 py-14">
        <Founders compact headless />

        <section>
          <h2 className="text-2xl font-bold">Darslarni qanday yozamiz</h2>
          <dl className="mt-6 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
            {PRINCIPLES.map(([t, d]) => (
              <div key={t} className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-6">
                <dt className="font-bold">{t}</dt>
                <dd className="text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Nega bepul?</h2>
          <p className="mt-3 max-w-3xl text-muted">
            Bilim olish pulga bog&apos;liq bo&apos;lmasligi kerak deb hisoblaymiz. Barcha dars, test va videolar o&apos;quvchilar
            uchun bepul, reklama yo&apos;q. Sayt Firebase va Vercel xizmatlarining bepul tariflarida ishlaydi. O&apos;quvchilar
            ko&apos;payib, xarajat paydo bo&apos;lsa, uni homiylik yoki grant orqali qoplashga harakat qilamiz. O&apos;quvchidan pul olinmaydi.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/academies" className="btn-primary">Darslarni ko&apos;rish</Link>
            <Link href="/contact" className="btn-ghost">Bizga yozish</Link>
          </div>
        </section>
      </div>
    </>
  );
}
