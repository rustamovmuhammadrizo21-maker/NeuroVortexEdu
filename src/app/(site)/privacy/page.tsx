import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/content/contact";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Maxfiylik siyosati",
  description: "NeuroVortex Edu qaysi ma'lumotlarni, nima uchun va qayerda saqlashi hamda sizning huquqlaringiz.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Maxfiylik siyosati" text="Qaysi ma'lumotlaringizni, nima uchun va qayerda saqlashimiz.">
      <h2>1. Ma&apos;lumotlaringizga kim javob beradi?</h2>
      <p>
        NeuroVortex Edu platformasini Muhammadrizo Rustamov va Abdulloh Narmaxamadov yuritadi. Shaxsiy ma&apos;lumotlar bo&apos;yicha savol va
        so&apos;rovlarni <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> manziliga yoki Telegram orqali{" "}
        <a href={CONTACT.telegram.url} target="_blank" rel="noopener noreferrer">{CONTACT.telegram.handle}</a> ga yozing.
      </p>

      <h2>2. Nimalarni saqlaymiz?</h2>
      <ul>
        <li><strong>Hisob ma&apos;lumotlari:</strong> ismingiz, emailingiz, ro&apos;yxatdan o&apos;tgan va oxirgi marta kirgan vaqtingiz. Google orqali kirsangiz, ism va emailni Google&apos;dan olamiz.</li>
        <li><strong>O&apos;quv natijalari:</strong> yozilgan kurslaringiz, tugatgan darslaringiz, test javoblari va ballaringiz.</li>
        <li><strong>O&apos;zingiz yozganlaringiz:</strong> profildagi &quot;O&apos;zingiz haqingizda&quot; maydoni. U ixtiyoriy.</li>
        <li><strong>Rozilik qaydi:</strong> qaysi tahrirga va qachon rozi bo&apos;lganingiz.</li>
      </ul>
      <p>
        Parolingizni biz ko&apos;rmaymiz: uni Google Firebase himoyalangan holda saqlaydi. Telefon raqami, yashash manzili, tug&apos;ilgan sana,
        pasport yoki biometrik ma&apos;lumot so&apos;ralmaydi. Darsdagi kod muharririga yozganlaringiz serverga yuborilmaydi, faqat sizning
        brauzeringizda turadi.
      </p>

      <h2>3. Nima uchun kerak?</h2>
      <ul>
        <li>hisobingizga kirish va uni himoyalash;</li>
        <li>darslar va testlarni ochish, natijalaringizni saqlash;</li>
        <li>murojaatlaringizga javob berish;</li>
        <li>platformadagi xatolarni topish va darslarni yaxshilash.</li>
      </ul>
      <p>Ma&apos;lumotlaringizni sotmaymiz va reklama beruvchilarga bermaymiz.</p>

      <h2>4. Qayerda saqlanadi va kim ko&apos;radi?</h2>
      <p>
        Hisob va o&apos;quv natijalari Google Firebase xizmatida, sayt esa Vercel serverlarida ishlaydi. Bu serverlar O&apos;zbekistondan tashqarida,
        jumladan AQShda joylashgan. Ular ma&apos;lumotni biz nomimizdan, sayt ishlashi uchun qayta ishlaydi.
      </p>
      <p>
        Profilingiz va natijalaringizni siz va platforma administratorlari ko&apos;radi. Boshqa o&apos;quvchilarga ular ko&apos;rinmaydi.
      </p>

      <h2>5. Statistika, videolar va brauzer xotirasi</h2>
      <ul>
        <li><strong>Tashrif statistikasi:</strong> qaysi sahifa ochilgani, davlat, qurilma turi va qaysi saytdan kelingani. U cookie ishlatmaydi va ismingiz yoki emailingiz bilan bog&apos;lanmaydi.</li>
        <li><strong>Videolar</strong> YouTube&apos;ning youtube-nocookie.com manzili orqali ko&apos;rsatiladi. Videoni ochganingizda Google o&apos;z qoidalari bo&apos;yicha ma&apos;lumot olishi mumkin.</li>
        <li><strong>Brauzer xotirasi:</strong> tizimga kirganingiz, yorug&apos; yoki qorong&apos;i rejim va kod qoralamalaringiz shu brauzerda saqlanadi.</li>
      </ul>

      <h2>6. 18 yoshga to&apos;lmagan o&apos;quvchilar</h2>
      <p>
        18 yoshga to&apos;lmagan bo&apos;lsangiz, ma&apos;lumotlaringizni qayta ishlashga rozilikni ota-onangiz yoki vasiyingiz beradi. Ro&apos;yxatdan
        o&apos;tishdan oldin ularga shu sahifani ko&apos;rsating. Ota-ona yoki vasiy farzandining hisobini ko&apos;rish yoki o&apos;chirishni so&apos;rab bizga yozishi mumkin.
      </p>

      <h2>7. Qancha vaqt saqlanadi?</h2>
      <p>
        Ma&apos;lumotlaringiz hisobingiz bor ekan saqlanadi. Hisobni o&apos;chirsangiz, profil, o&apos;quv natijalari va test javoblari bazamizdan
        o&apos;chiriladi.
      </p>

      <h2>8. Huquqlaringiz</h2>
      <ul>
        <li>Siz haqingizda nima saqlanayotganini bilish.</li>
        <li>Xato ma&apos;lumotni tuzatish: ismingizni <Link href="/profile">Profil</Link> sahifasida o&apos;zingiz o&apos;zgartirasiz.</li>
        <li>Rozilikni qaytarib olish va hisobni o&apos;chirish: Profil sahifasidagi &quot;Hisobni o&apos;chirish&quot; tugmasi yoki bizga xat orqali.</li>
        <li>Javobimizdan norozi bo&apos;lsangiz, vakolatli davlat organiga yoki sudga murojaat qilish.</li>
      </ul>
      <p>So&apos;rovlarga 10 kun ichida javob beramiz, xato ma&apos;lumotni 3 kun ichida tuzatamiz.</p>

      <h2>9. O&apos;zgarishlar</h2>
      <p>
        Siyosat o&apos;zgarsa, yangi tahrir va sana shu sahifada chiqadi. Muhim o&apos;zgarishda keyingi kirishingizda qayta rozilik so&apos;raymiz. Platformadan
        foydalanish qoidalari <Link href="/terms">Foydalanish shartlarida</Link> yozilgan.
      </p>
    </LegalPage>
  );
}
