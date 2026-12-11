# NeuroVortex Edu — Learn Without Limits

Bepul ta'lim platformasi: **English**, **Global**, **Competitive Programming** va **Computer Science** akademiyalari.

**Texnologiyalar:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Firebase Authentication · Cloud Firestore · Firebase Storage · Firebase Admin SDK · Vercel.

## Hozir ishlaydigan imkoniyatlar (1-bosqich)

| Imkoniyat | Holat |
| --- | --- |
| Ro'yxatdan o'tish, kirish, chiqish, email tasdiqlash, parolni tiklash | ✅ Firebase Auth |
| Ikki asoschi admin (server orqali avtomatik admin roli) | ✅ |
| Rollar: o'quvchi, muallif (contributor), admin | ✅ custom claims + Security Rules |
| Admin CMS: akademiya, kurs, modul, dars, test, resurs, e'lon | ✅ |
| Dars muharriri: Markdown, jadval, kod, formula (KaTeX), rasm, jonli ko'rinish | ✅ |
| YouTube video integratsiyasi (3 xil havola formati, tekshirish, muqova, oldindan ko'rish) | ✅ |
| Test tizimi: variantli, to'g'ri/noto'g'ri, qisqa javob; **serverda baholash** | ✅ |
| O'quvchi kabineti: kurslar, progress, test natijalari, tavsiyalar | ✅ |
| Bilimlar bazasi: qidiruv, akademiya/daraja bo'yicha filtr, teglar | ✅ |
| Audit log (qaysi asoschi nima qilgani) | ✅ |
| Muallif darslarini admin tasdiqlashi | ✅ |
| Qoralama / nashr / arxiv, yumshoq o'chirish | ✅ |
| Tungi va yorug' rejim, mobil moslashuv | ✅ |
| Boshlang'ich kontent: 28 kurs, har birida kamida bitta to'liq dars + test (jami 31 dars) | ✅ |

**Kelajakdagi bosqichlar (hali qilinmagan):** hamjamiyat va muhokamalar, mentor tizimi, kengaytirilgan analitika, AI Tutor va RAG, kod tekshiruvchi (judge), mobil ilova, boshqa tillar. Arxitektura bunga tayyor (bilimlar bazasi Akademiya → Kurs → Modul → Dars tuzilmasida, teg va manbalar bilan).

## Tezkor boshlash (lokal)

```bash
npm install
cp .env.example .env.local   # qiymatlarni to'ldiring (docs/SETUP.md)
npm run dev                  # http://localhost:3000
```

Buyruqlar: `npm run build` · `npm run lint` · `npm run typecheck` · `npm test` · `npm run content`.

## Hujjatlar

- [docs/SETUP.md](docs/SETUP.md) — Firebase sozlash va muhit o'zgaruvchilari
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Vercel'ga joylash
- [docs/FOUNDERS.md](docs/FOUNDERS.md) — ikki asoschi admin va kontent boshqaruvi
- [docs/DATA_MODEL.md](docs/DATA_MODEL.md) — Firestore sxemasi va xavfsizlik
- [docs/TESTING.md](docs/TESTING.md) — sinov hisoboti

## Loyiha tuzilmasi

```text
content/lessons/        Darslar (Markdown + JSON frontmatter) → src/content/generated.ts
scripts/                build-content.mjs
src/app/(site)/         Ommaviy sahifalar va o'quvchi kabineti
src/app/admin/          Admin CMS
src/app/api/            Server API (Admin SDK): bootstrap, content, users, seed, quiz, youtube
src/components/         UI komponentlar
src/lib/                Firebase, sxemalar (Zod), baholash, YouTube, ma'lumotlar
src/content/            Akademiyalar, kurslar tuzilmasi, seed
firestore.rules         Firestore Security Rules
storage.rules           Storage Rules
firestore.indexes.json  Indekslar
tests/                  Avtomatik testlar
```
