# Sinov hisoboti

Sana: 2026-12-11

## Avtomatik tekshiruvlar (o'tdi ✅)
| Tekshiruv | Natija |
| --- | --- |
| `npm run typecheck` (TypeScript strict) | ✅ 0 xato |
| `npm run lint` (ESLint, Next.js qoidalari) | ✅ 0 xato |
| `npm run build` (production build) | ✅ 37 sahifa + 7 API marshrut |
| `npm test` — 9 ta test | ✅ 9/9 |

Testlar qamrab oladi:
- YouTube havolalari: 3 asosiy format, qo'shimcha parametrlar, mobil/nocookie/shorts, 8 xil noto'g'ri havola (jumladan soxta domenlar va `javascript:`).
- Test baholash: barcha savol turlari, katta-kichik harf, apostrof turlari, oxirgi tinish belgisi, bo'sh javob.
- Boshlang'ich kontent: barcha hujjatlar server Zod sxemalaridan o'tadi; ID formati; bog'lanishlar butunligi; bo'sh kurs/modul nashr etilmaydi; har bir nashr etilgan darsda matn, mashqlar va manbalar bor; har akademiyada ≥3 dars; har bir nashr etilgan darsda test bor; hozircha faqat boshlang'ich (beginner) darslar nashr etiladi, eski murakkab darslar qoralamada saqlanadi.

Sinov paytida topilgan va tuzatilgan xato: qisqa javob oxiridagi nuqta tufayli to'g'ri javob noto'g'ri deb baholanardi.

## Vizual tekshiruv (o'tdi ✅)
Bosh sahifa (kompyuter va telefon), Kirish, Biz haqimizda (tungi rejim), dars sahifalari (jadval, kod, formula, test) — konsolda xatolarsiz.

## Jonli saytda tekshiruv (https://neuro-vortex-edu.vercel.app) — 2026-12-11 ✅
| Tekshiruv | Natija |
| --- | --- |
| Server ↔ Firebase Admin SDK (`/api/health`) | ✅ ok |
| Asoschi Google orqali kirdi va admin roli berildi | ✅ |
| Boshlang'ich kontent yuklandi (paketli yozuv) | ✅ 4 akademiya, 28 kurs, 31 nashr etilgan dars, 31 test |
| Akademiya → kurs → modul → dars sahifalari | ✅ |
| Dars testi ko'rsatiladi | ✅ |
| Bilimlar bazasi qidiruvi ("ielts" → 5 dars) | ✅ |
| E'lonlar va resurslar | ✅ |
| Kirmagan foydalanuvchi /admin → kirish sahifasiga yo'naltiriladi | ✅ |
| Firestore'ga to'g'ridan-to'g'ri so'rov (kirmagan holda): nashr etilgan dars | ✅ 200 |
| … qoralama dars | ✅ 403 (yopiq) |
| … test javoblari (`quizKeys`) | ✅ 403 (yopiq) |
| … `users`, `adminActivityLogs` | ✅ 403 (yopiq) |
| … `quizzes` hujjatida to'g'ri javoblar yo'q | ✅ |

Deploy paytida topilib tuzatilgan muammolar: firebase-admin 14 Vercel'da ESM xatosi (→ 13-versiya); seed Vercel vaqt chegarasidan oshardi (→ BulkWriter).

## Qo'lda sinab ko'rish tavsiya etiladi
- [ ] Ikkinchi asoschi kirishi va admin roli
- [ ] Email/parol bilan ro'yxatdan o'tish va email tasdiqlash
- [ ] Oddiy o'quvchi: kursga yozilish, darsni tugatish, test topshirish, kabinetdagi progress
- [ ] Admin: yangi dars yaratish, YouTube video biriktirish, nashr qilish, arxivlash
- [ ] Audit logda ikkala asoschi amallari ko'rinishi
