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
- Boshlang'ich kontent: barcha hujjatlar server Zod sxemalaridan o'tadi; ID formati; bog'lanishlar butunligi; bo'sh kurs/modul nashr etilmaydi; har bir nashr etilgan darsda matn, mashqlar va manbalar bor; har akademiyada ≥3 dars.

Sinov paytida topilgan va tuzatilgan xato: qisqa javob oxiridagi nuqta tufayli to'g'ri javob noto'g'ri deb baholanardi.

## Vizual tekshiruv (o'tdi ✅)
Bosh sahifa (kompyuter va telefon), Kirish, Biz haqimizda (tungi rejim), dars sahifalari (jadval, kod, formula, test) — konsolda xatolarsiz.

## Hali bajarilmagan — haqiqiy Firebase loyihasi kerak
Ishlab chiqish muhitida Google serverlariga kirish yo'qligi sababli quyidagilar haqiqiy loyiha ulangach sinovdan o'tkazilishi kerak:
- [ ] Ro'yxatdan o'tish, email tasdiqlash, kirish/chiqish, parolni tiklash
- [ ] Asoschi admin roli avtomatik berilishi (ikkala asoschi)
- [ ] Oddiy foydalanuvchi admin panelga va qoralamalarga kira olmasligi
- [ ] Seed yuklash, kurs/modul/dars yaratish, nashr qilish, arxivlash
- [ ] YouTube video biriktirish va telefonda ko'rish
- [ ] Testni topshirish, natija va urinish tarixi
- [ ] Progress va kabinet statistikasi
- [ ] Audit log yozuvlari
