# Vercel'ga joylash

1. Kodni GitHub repozitoriyasiga joylang.
2. https://vercel.com → **Add New → Project** → GitHub repozitoriyasini tanlang → Framework: Next.js (avtomatik).
3. **Environment Variables** ga `.env.example` dagi barcha o'zgaruvchilarni kiriting (Production va Preview uchun).
4. **Deploy**.
5. Olingan domenni Firebase **Authentication → Settings → Authorized domains** ga qo'shing.
6. Asoschi email bilan ro'yxatdan o'ting → emailni tasdiqlang → "Tasdiqladim" → **Panel** paydo bo'ladi.
7. **Admin → Sozlamalar → Kontentni yuklash** — boshlang'ich darslar bazaga yuklanadi.

## Muqobil: Firebase Hosting
Next.js server qismi (API) uchun Firebase App Hosting kerak — u Blaze tarifini talab qiladi. Shuning uchun bepul variant sifatida Vercel tavsiya etiladi.

## Yangilanishlar
`main` branchga har bir push Vercel'da avtomatik qayta deploy bo'ladi. Security Rules o'zgarsa, ularni Firebase Console'da qayta **Publish** qiling (yoki `npx firebase deploy --only firestore:rules,storage`).
