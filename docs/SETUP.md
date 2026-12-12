# Firebase sozlash

## 1. Firebase loyihasi
1. https://console.firebase.google.com → **Add project** → nom: `neurovortex-edu`. Google Analytics shart emas.
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable.**
3. **Authentication → Settings → Authorized domains** ga Vercel domeningizni qo'shing (masalan `neurovortex-edu.vercel.app`).
4. **Build → Firestore Database → Create database** → Production mode → joylashuv (masalan `europe-west`). *Joylashuvni keyin o'zgartirib bo'lmaydi.*
5. **Firestore → Rules** — `firestore.rules` fayli mazmunini qo'ying → **Publish**.
6. **Firestore → Indexes → Composite** — `quizAttempts`: `userId` (Asc), `createdAt` (Desc). (Yoki ilovada so'rov xato bersa, xatodagi havolani bosing — indeks avtomatik yaratiladi.)
7. *(Ixtiyoriy)* **Storage** — rasm yuklash uchun. Yangi loyihalarda Storage **Blaze (pay-as-you-go)** tarifini talab qiladi; bepul kvota bor, lekin karta kerak. Storage'siz ham platforma to'liq ishlaydi — rasm havolasini qo'lda kiritasiz. Yoqsangiz, `storage.rules` ni **Storage → Rules** ga qo'ying.

## 2. Web app konfiguratsiyasi
**Project settings → General → Your apps → Web (`</>`)** → ilova qo'shing → `firebaseConfig` qiymatlarini `NEXT_PUBLIC_FIREBASE_*` o'zgaruvchilariga yozing.

## 3. Service account (faqat server)
**Project settings → Service accounts → Generate new private key** → JSON fayl yuklanadi.
Uning **butun mazmunini** `FIREBASE_SERVICE_ACCOUNT_KEY` ga qo'ying (yoki base64: `base64 -w0 key.json`).

> ⚠️ Bu kalit bazaga to'liq kirish beradi. Uni hech kimga yubormang, GitHub'ga joylamang, faqat Vercel **Environment Variables** da saqlang.

## 4. Asoschilar
`FOUNDER_ADMIN_EMAIL_1` va `FOUNDER_ADMIN_EMAIL_2` — ikki asoschining emaili. Batafsil: [FOUNDERS.md](FOUNDERS.md).

## Bepul tarif cheklovlari (shaffoflik uchun)
- **Firebase Spark (bepul):** Firestore kuniga ~50 000 o'qish, 20 000 yozish, 1 GiB saqlash; Auth email/parol bepul. Limitdan oshsa so'rovlar to'xtaydi (pul yechilmaydi).
- **Vercel Hobby (bepul):** shaxsiy/notijorat loyihalar uchun. Tijorat maqsadida Pro tarif talab qilinadi — Vercel shartlarini tekshiring.
- Aniq limitlar o'zgarishi mumkin — rasmiy narx sahifalarini tekshiring.

## Kontentni yangilash (seed sinxronlash)

Darslar `content/lessons/**` dagi Markdown fayllardan olinadi. Repozitoriydagi o'zgarishlarni bazaga o'tkazish uchun admin panelda **Sozlamalar → Boshlang'ich kontentni yuklash** tugmasini bosing.

- Yangi darslar, kurslar va testlar yaratiladi.
- Seed yaratgan va hech kim qo'lda tahrirlamagan hujjatlar repozitoriydagi holatga sinxronlanadi: matn, tartib va nashr yoki qoralama holati.
- Admin panelda qo'lda tahrirlangan yoki asoschilar yaratgan hujjatlarga tegilmaydi.

Hozirgi holat: faqat boshlang'ich darslar nashr etilgan (`content/lessons/{competitive-programming,computer-science,english,global}`). Avvalgi murakkab darslar `content/lessons/_archive/` da `"status": "draft"` bilan saqlanadi. Ularni qayta yoqish uchun faylda `status` ni o'chiring yoki `"published"` qiling va seed'ni qayta ishga tushiring.
