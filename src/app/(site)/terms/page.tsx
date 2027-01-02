import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/content/contact";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Foydalanish shartlari",
  description: "NeuroVortex Edu platformasidan foydalanish qoidalari.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Foydalanish shartlari" text="Platformadan foydalanishning sodda qoidalari.">
      <h2>1. Platforma haqida</h2>
      <p>
        NeuroVortex Edu dasturlash, ingliz tili, kompyuter fanlari va xorijda o&apos;qish bo&apos;yicha onlayn darslar, videolar va testlardan iborat.
        Ro&apos;yxatdan o&apos;tib, shu shartlar va <Link href="/privacy">Maxfiylik siyosatiga</Link> rozilik bildirasiz.
      </p>

      <h2>2. Hisobingiz</h2>
      <ul>
        <li>Ro&apos;yxatdan o&apos;tishda o&apos;zingizga tegishli emaildan foydalaning.</li>
        <li>Parolingizni hech kimga bermang. Biz uni hech qachon so&apos;ramaymiz.</li>
        <li>18 yoshga to&apos;lmagan bo&apos;lsangiz, ota-onangiz yoki vasiyingiz roziligi bilan ro&apos;yxatdan o&apos;ting.</li>
        <li>Hisobingizni istalgan vaqtda Profil sahifasida o&apos;chirishingiz mumkin.</li>
      </ul>

      <h2>3. Nima mumkin emas?</h2>
      <ul>
        <li>boshqa odamning hisobiga kirishga urinish yoki uning nomidan ish yuritish;</li>
        <li>saytni buzishga, sekinlashtirishga yoki himoyasini aylanib o&apos;tishga urinish;</li>
        <li>dars, test va videolarni ruxsatsiz ommaviy ko&apos;chirish, sotish yoki o&apos;z nomidan tarqatish.</li>
      </ul>
      <p>Qoidalar qo&apos;pol buzilsa, hisobni cheklashimiz mumkin. Qaror xato deb hisoblasangiz, bizga yozing, qayta ko&apos;rib chiqamiz.</p>

      <h2>4. Mualliflik huquqi</h2>
      <p>
        Darslar, testlar, videolar va dizayn NeuroVortex Edu mualliflariga tegishli. Ulardan o&apos;qish uchun foydalanishingiz, havolasini ulashishingiz
        va manbani ko&apos;rsatib qisqa parcha keltirishingiz mumkin. Boshqa maqsadlar uchun oldindan ruxsat so&apos;rang. Saytda ko&apos;rsatilgan tashqi
        manbalar o&apos;z egalariga tegishli.
      </p>

      <h2>5. Darslarning chegarasi</h2>
      <ul>
        <li>Platforma davlat namunasidagi diplom yoki sertifikat bermaydi.</li>
        <li>Darslar bilim beradi, lekin imtihon balli, universitetga qabul, grant yoki vizani kafolatlamaydi.</li>
        <li>Universitet, grant va imtihon talablari o&apos;zgarib turadi. Qaror qabul qilishdan oldin ularni rasmiy saytdan tekshiring.</li>
        <li>Xatosiz bo&apos;lishga harakat qilamiz. Xato topsangiz, yozing, tekshirib tuzatamiz.</li>
      </ul>

      <h2>6. Sayt ishlashi</h2>
      <p>
        Texnik ishlar yoki tashqi xizmatlardagi nosozlik sababli sayt vaqtincha ochilmasligi mumkin. Darslar yangilanishi, qo&apos;shilishi yoki
        olib tashlanishi mumkin.
      </p>

      <h2>7. O&apos;zgarishlar va nizolar</h2>
      <p>
        Shartlar o&apos;zgarsa, yangi tahrir va sana shu sahifada chiqadi, muhim o&apos;zgarishda qayta rozilik so&apos;raymiz. Kelishmovchilik bo&apos;lsa,
        avval <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> manziliga yozing. Shartlarga O&apos;zbekiston Respublikasi qonunchiligi
        qo&apos;llanadi.
      </p>
    </LegalPage>
  );
}
