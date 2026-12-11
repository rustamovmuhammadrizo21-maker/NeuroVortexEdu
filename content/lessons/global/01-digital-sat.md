---json
{
  "id": "digital-sat-structure",
  "module": "sat-intro",
  "title": "Digital SAT: tuzilishi, adaptiv modullar va ballar",
  "summary": "SAT — AQSh va boshqa davlatlardagi ko'plab universitetlar qabulda inobatga oladigan standart test. Hozir u to'liq raqamli shaklda o'tkaziladi. Bu darsda testning tuzilishi, adaptiv modullar qanday ishlashi va ballar tizimini o'rganasiz.",
  "objectives": [
    "Digital SAT bo'limlari, vaqti va savollar sonini bilish",
    "Bo'lim darajasidagi adaptiv testlash qanday ishlashini tushunish",
    "400–1600 ballik tizimni tushunish",
    "Tayyorgarlikni rasmiy bepul resurslardan boshlash"
  ],
  "tags": ["sat", "digital sat", "college board", "test", "admissions"],
  "difficulty": "intermediate",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "College Board — SAT Suite rasmiy sayti", "url": "https://satsuite.collegeboard.org/sat" },
    { "title": "Bluebook — rasmiy test ilovasi va amaliy testlar", "url": "https://bluebook.collegeboard.org/" },
    { "title": "Khan Academy — Official Digital SAT Prep (bepul)", "url": "https://www.khanacademy.org/digital-sat" }
  ],
  "references": [
    { "title": "College Board — How the SAT is structured", "url": "https://satsuite.collegeboard.org/in-school-assessments/sat-school-day/structure" },
    { "title": "College Board — How scores are calculated", "url": "https://satsuite.collegeboard.org/sat/scores/understanding-scores/how-scores-are-calculated" },
    { "title": "College Board International — Format, content and scoring", "url": "https://international.collegeboard.org/toolkit/sat-policy/understanding-sat/format-digital-content-scoring" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Digital SAT ning umumiy ball diapazoni qanday?", "options": ["0–100", "200–800", "400–1600", "1–36"], "correctIndex": 2, "explanation": "Har bir bo'lim 200–800, jami 400–1600. (1–36 — ACT shkalasi.)" },
      { "id": "q2", "type": "multiple_choice", "prompt": "Reading and Writing bo'limida jami nechta savol va qancha vaqt?", "options": ["44 savol, 70 daqiqa", "54 savol, 64 daqiqa", "52 savol, 65 daqiqa", "58 savol, 80 daqiqa"], "correctIndex": 1, "explanation": "Reading and Writing: ikkita 32 daqiqalik modul, jami 54 savol, 64 daqiqa." },
      { "id": "q3", "type": "true_false", "prompt": "Digital SAT'da ikkinchi modul qiyinligi birinchi moduldagi natijangizga bog'liq.", "correctIndex": 0, "explanation": "Bu bo'lim darajasidagi adaptiv testlash: birinchi modul natijasiga ko'ra ikkinchi modul qiyinroq yoki osonroq bo'ladi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Har bir modulda baholanmaydigan nechta \"pretest\" savoli bor?", "options": ["0", "2", "5", "10"], "correctIndex": 1, "explanation": "Har bir modulda 2 ta pretest savoli bor; ular ballga ta'sir qilmaydi, lekin qaysi ekanini bilib bo'lmaydi." }
    ]
  }
}
---
## Ta'rif

**SAT** — College Board tashkiloti o'tkazadigan standart test. U o'quvchining o'qish, yozish va matematika bo'yicha kollejga tayyorgarligini baholaydi. Test **Bluebook** nomli maxsus ilova orqali kompyuter yoki planshetda topshiriladi.

> SAT talab qilinishi universitetga bog'liq: ba'zilari majburiy, ba'zilari ixtiyoriy (test-optional), ba'zilari umuman inobatga olmaydi. Siz hujjat topshiradigan universitet siyosatini **uning rasmiy saytidan** tekshiring.

## Tuzilishi

| Bo'lim | Modullar | Vaqt | Savollar |
| --- | --- | --- | --- |
| **Reading and Writing** | 2 × 32 daqiqa | 64 daqiqa | 54 (har modulda 27) |
| *Tanaffus* | | 10 daqiqa | |
| **Math** | 2 × 35 daqiqa | 70 daqiqa | 44 (har modulda 22) |
| **Jami** | | **2 soat 14 daqiqa** (+ tanaffus) | **98** |

Har bir modulda 2 ta **pretest** savoli bor — ular ballga ta'sir qilmaydi, College Board ularni kelajakdagi testlar uchun sinaydi. Qaysi savol pretest ekanini bilib bo'lmaydi, shuning uchun barchasiga jiddiy yondashing.

## Adaptiv testlash qanday ishlaydi

Digital SAT **bo'lim darajasida adaptiv**:

```text
Reading and Writing:
  1-modul (aralash qiyinlik)
        │
        ├─ yaxshi natija  → 2-modul: qiyinroq savollar
        └─ pastroq natija → 2-modul: osonroq savollar
```

Math bo'limi ham xuddi shunday. Bu yondashuv testni qisqaroq qiladi, lekin baribir aniq natija beradi. Muhim xulosa: **birinchi modul juda muhim** — unda imkon qadar ko'p to'g'ri javob berishga harakat qiling.

## Bo'limlar mazmuni

### Reading and Writing
Har bir savol qisqa matn (yoki matnlar jufti) bilan birga keladi. To'rt yo'nalish:
- **Craft and Structure** — so'zning kontekstdagi ma'nosi, matn tuzilishi va maqsadi.
- **Information and Ideas** — asosiy g'oya, dalillar, grafik/jadvaldan xulosa.
- **Standard English Conventions** — grammatika va tinish belgilari.
- **Expression of Ideas** — matnni yaxshilash, o'tish so'zlari.

### Math
- **Algebra** — chiziqli tenglamalar va tengsizliklar.
- **Advanced Math** — kvadrat, eksponensial va boshqa nochiziqli funksiyalar.
- **Problem Solving and Data Analysis** — foiz, nisbat, statistika, ehtimollik.
- **Geometry and Trigonometry** — yuza, hajm, burchaklar, uchburchaklar, aylanalar.

Savollarning bir qismi variantli, bir qismi javobni o'zingiz kiritadigan (student-produced response) turda. Math bo'limi davomida ilovaga o'rnatilgan **Desmos** grafik kalkulyatoridan foydalanish mumkin, formulalar ro'yxati ham beriladi.

## Ballar

- Reading and Writing: **200–800**
- Math: **200–800**
- Jami: **400–1600**

Ball faqat to'g'ri javoblar soniga va savollar qiyinligiga asoslanadi — **noto'g'ri javob uchun ball ayirilmaydi**. Demak, biror savolni javobsiz qoldirmang.

## Tayyorgarlik bo'yicha maslahatlar

1. **Bluebook'dagi rasmiy amaliy testlardan boshlang** — ular haqiqiy test interfeysiga eng yaqin.
2. **Khan Academy'dagi bepul rasmiy tayyorgarlik** bilan zaif mavzularni mustahkamlang.
3. **Desmos bilan ishlashni mashq qiling** — u ko'p masalalarni tezlashtiradi.
4. **Vaqtni nazorat qiling:** RW da bir savolga o'rtacha ~71 soniya, Math da ~95 soniya to'g'ri keladi.
5. **Xatolar daftari yuriting** — har bir xato sababini yozing.

## Keng tarqalgan xatolar

1. Eski (qog'ozdagi) SAT materiallaridan tayyorlanish — format butunlay o'zgargan.
2. Savollarni javobsiz qoldirish — xato uchun jarima yo'q.
3. Birinchi modulga yengil qarash.
4. Universitet talablarini tekshirmasdan "SAT hamma joyda shart" deb o'ylash.

## Xulosa

Digital SAT ikki bo'limdan (Reading and Writing, Math) iborat, har biri ikkita adaptiv moduldan tashkil topgan va jami 2 soat 14 daqiqa davom etadi. Natija 400–1600 shkalada. Rasmiy bepul resurslar — Bluebook va Khan Academy — tayyorgarlikning eng ishonchli boshlang'ich nuqtasi.

<!-- exercises -->
1. Bluebook ilovasini o'rnating va bitta to'liq amaliy testni vaqt bilan yeching. Har bir bo'lim balli qancha chiqdi?
2. Xatolaringizni to'rt yo'nalish bo'yicha (RW) yoki to'rt sohaga (Math) ajrating. Qaysi biri eng zaif?
3. O'zingiz qiziqqan 3 ta universitetning SAT siyosatini toping: majburiymi, ixtiyoriymi? Manba havolasini yozing.
4. 8 haftalik tayyorgarlik jadvalini tuzing: har hafta qaysi mavzu va nechta amaliy test.
