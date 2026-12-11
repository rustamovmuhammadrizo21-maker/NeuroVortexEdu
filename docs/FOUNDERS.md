# Ikki asoschi admin — qo'llanma

## Qanday ishlaydi (xavfsizlik)
- Asoschilar emaili faqat serverda: `FOUNDER_ADMIN_EMAIL_1`, `FOUNDER_ADMIN_EMAIL_2`. Kodda parol yo'q.
- Har kirishda brauzer `/api/auth/bootstrap` ga ID token yuboradi. Server tokenni Firebase Admin SDK bilan tekshiradi. Email asoschilar ro'yxatida **va tasdiqlangan** bo'lsa, `role: "admin"` custom claim va `isFounder: true` belgilanadi.
- Foydalanuvchi o'z rolini o'zgartira olmaydi: Security Rules `users` hujjatida faqat `displayName` va `bio` ni o'zgartirishga ruxsat beradi.
- Barcha kontent o'zgarishlari server API orqali o'tadi va `adminActivityLogs` ga yoziladi (kim, qachon, nima).
- Asoschilar rolini boshqa admin ham o'zgartira olmaydi yoki bloklay olmaydi.

## Birinchi sozlash
1. Har bir asoschi **o'z emaili** bilan saytda ro'yxatdan o'tadi (alohida hisoblar).
2. Emailga kelgan havolani bosib tasdiqlaydi.
3. Saytda **"Tasdiqladim"** tugmasini bosadi (yoki qayta kiradi) — admin roli beriladi, menyuda **Panel** chiqadi.

## Kontent boshqaruvi (kod yozmasdan)
- **Kurs:** Panel → Kurslar → Yangi kurs → akademiya, nom, tavsif, daraja, maqsadlar → Saqlash → 👁 (nashr qilish).
- **Modul:** Kurslar → "Modullar" → Yangi modul. Tartib — strelkalar.
- **Dars:** Panel → Darslar → Yangi dars → Akademiya → Kurs → Modul → nom, kirish, maqsadlar, matn (Markdown) → **Qoralama saqlash** yoki **Nashr qilish**.
- **YouTube video:** dars muharririda "Video dars" bo'limiga havolani qo'ying (`youtube.com/watch?v=`, `youtu.be/`, `youtube.com/embed/`) → **Tekshirish** → video ko'rinadi → Saqlash. Yoki Panel → Video boshqaruvi.
- **Test:** dars muharriri pastida "Test qo'shish" yoki Panel → Testlar.
- **Arxiv:** 📦 belgisi. Faqat arxivlangan element butunlay o'chiriladi (🗑).
- **Muallif:** Panel → Foydalanuvchilar → rolni "Muallif" ga o'zgartiring. Muallif darslari "Ko'rib chiqishda" holatida keladi, admin nashr qiladi.

## Tekshirilishi kerak bo'lgan kontent
"Toshkentdagi xalqaro universitetlar: Foundation…" darsi **qoralama** — University of Westminster in Tashkent va Tashkent International University of Education talablari rasmiy saytlardan tekshirilib, manba va sana bilan to'ldirilgach nashr qilinadi.
El-yurt umidi darslari **2026-12-11** sanasida tekshirilgan; har yangi tanlov e'lonidan keyin yangilang.
