import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/States";
import { Founders } from "@/components/Founders";

export const metadata: Metadata = { title: "Biz haqimizda" };

const VALUES = [
  ["Ochiqlik", "Ta'lim moddiy imkoniyatdan qat'i nazar hamma uchun ochiq bo'lishi kerak."],
  ["Sifatli ta'lim", "Har bir dars aniq, tekshirilgan va manbalarga asoslangan."],
  ["Tanqidiy fikrlash", "Yodlash emas, savol berish va tahlil qilishni o'rgatamiz."],
  ["Amaliy bilim", "Nazariya misollar, kod va mashqlar bilan mustahkamlanadi."],
  ["Intellektual mustaqillik", "O'quvchi o'z yo'lini o'zi tanlay oladigan bo'lishi kerak."],
  ["Hamjamiyat", "Bilim ulashilganda ko'payadi."],
  ["Shaffoflik", "Manbalar, sanalar va cheklovlarni ochiq ko'rsatamiz."],
  ["Doimiy rivojlanish", "Platforma va kontent muntazam yangilanadi."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Biz haqimizda" title="Bilim hamma uchun ochiq bo'lishi kerak" text="NeuroVortex Edu — o'zbek tilidagi bepul ta'lim platformasi. Darslarni noldan, sodda tilda va tekshiriladigan manbalar asosida tayyorlaymiz." />
      <div className="container-page grid gap-8 py-14 lg:grid-cols-2">
        <section className="card p-8">
          <h2 className="text-2xl font-bold">Missiya</h2>
          <p className="mt-3 text-muted">
            Tizimli bilim, amaliy o&apos;quv tajribasi va intellektual rivojlanish imkoniyatlarini taqdim etish orqali yuqori
            sifatli ta&apos;limni hamma uchun ochiq qilish.
          </p>
        </section>
        <section className="card p-8">
          <h2 className="text-2xl font-bold">Vizyon</h2>
          <p className="mt-3 text-muted">
            O&apos;quvchilar akademik, texnologik va analitik ko&apos;nikmalarini rivojlantirib, global miqyosda raqobatbardosh
            bo&apos;ladigan ta&apos;lim ekotizimini yaratish.
          </p>
        </section>
        <section className="card p-8 lg:col-span-2">
          <h2 className="text-2xl font-bold">Qadriyatlarimiz</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([t, d]) => (
              <div key={t} className="rounded-xl bg-light p-4 dark:bg-navy">
                <h3 className="font-bold text-electric">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="card p-8 lg:col-span-2">
          <Founders compact />
        </section>
        <section className="card p-8 lg:col-span-2">
          <h2 className="text-2xl font-bold">Bepul ta&apos;lim modeli</h2>
          <p className="mt-3 text-muted">
            NeuroVortex Edu o&apos;quvchilar uchun 100% bepul. Platforma kelajakda ta&apos;limiy hamkorliklar, grantlar, xayriyalar
            va homiyliklar orqali rivojlanadi. Homiylar ta&apos;lim sifati va tahririy mustaqillikka ta&apos;sir qila olmaydi.
          </p>
          <p className="mt-3 text-sm text-muted">
            Shaffoflik uchun: platforma Firebase va Vercel xizmatlarining bepul tariflarida ishlaydi. Foydalanuvchilar soni
            juda ko&apos;payganda bu xizmatlar uchun to&apos;lov talab qilinishi mumkin — bu xarajat o&apos;quvchilarga
            yuklanmaydi.
          </p>
          <Link href="/academies" className="btn-primary mt-6">
            O&apos;qishni boshlash
          </Link>
        </section>
      </div>
    </>
  );
}
