---json
{
  "id": "cs-bits-bytes",
  "module": "csf-data",
  "title": "Bit va bayt: kompyuter ma'lumotni qanday saqlaydi?",
  "summary": "Kompyuter faqat ikki holatni — 0 va 1 ni tushunadi. Bit va bayt nima ekanini, matn, rasm va ovoz qanday qilib 0 va 1 larga aylanishini hamda KB, MB, GB, TB o'lchov birliklarini o'rganasiz.",
  "objectives": [
    "Bit va bayt nima ekanini tushuntirish",
    "Nima uchun kompyuter 0 va 1 dan foydalanishini tushunish",
    "KB, MB, GB, TB birliklarini taqqoslash",
    "Fayl hajmlarini taxminan baholay olish"
  ],
  "tags": ["boshlang'ich", "bit", "bayt", "ma'lumot", "xotira"],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "Khan Academy — Computers and the Internet (Digital information)", "url": "https://www.khanacademy.org/computing/computers-and-internet" }
  ],
  "references": [
    { "title": "NIST — Prefixes for binary multiples", "url": "https://physics.nist.gov/cuu/Units/binary.html" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Bit qanday qiymatlarni qabul qiladi?", "options": ["0 dan 9 gacha", "Faqat 0 yoki 1", "Har qanday harf", "1 dan 8 gacha"], "correctIndex": 1, "explanation": "Bit — ma'lumotning eng kichik birligi, u faqat 0 yoki 1 bo'lishi mumkin." },
      { "id": "q2", "type": "multiple_choice", "prompt": "1 baytda nechta bit bor?", "options": ["2", "4", "8", "10"], "correctIndex": 2, "explanation": "1 bayt = 8 bit. Masalan, `01000001` — bitta bayt." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Qaysi birlik eng katta?", "options": ["Megabayt (MB)", "Kilobayt (KB)", "Terabayt (TB)", "Gigabayt (GB)"], "correctIndex": 2, "explanation": "Tartib: bayt < KB < MB < GB < TB. Terabayt eng katta." },
      { "id": "q4", "type": "true_false", "prompt": "Rasm va musiqa ham kompyuterda oxir-oqibat 0 va 1 lar ko'rinishida saqlanadi.", "correctIndex": 0, "explanation": "To'g'ri. Kompyuterdagi barcha ma'lumot — matn, rasm, ovoz, video — 0 va 1 lar ketma-ketligi sifatida saqlanadi." },
      { "id": "q5", "type": "short_answer", "prompt": "2 ta bit yordamida nechta turli kombinatsiya hosil qilish mumkin? (son bilan yozing)", "acceptedAnswers": ["4", "to'rt"], "explanation": "00, 01, 10, 11 — jami 4 ta. Har bir yangi bit kombinatsiyalar sonini 2 baravar oshiradi." }
    ]
  }
}
---
## Kompyuter faqat ikkita "so'z"ni biladi

Kompyuter ichida milliardlab mitti elektron kalitlar bor. Har bir kalit faqat ikki holatda bo'ladi:

- tok **bor** → **1**;
- tok **yo'q** → **0**.

Xuddi xonadagi chiroq kabi: yoqilgan yoki o'chirilgan, uchinchi holat yo'q.

Shuning uchun kompyuter barcha ma'lumotni faqat **0** va **1** yordamida saqlaydi. Bu **ikkilik (binar) tizim** deyiladi.

## Bit — eng kichik bo'lak

**Bit** (ingl. *binary digit* — ikkilik raqam) — ma'lumotning eng kichik birligi. Bitta bit **0** yoki **1** bo'ladi.

Bitta bit bilan faqat ikki narsani farqlash mumkin: "ha/yo'q", "yoqilgan/o'chirilgan". Lekin bitlarni birlashtirsak, imkoniyatlar tez ko'payadi:

| Bitlar soni | Kombinatsiyalar | Soni |
| --- | --- | --- |
| 1 | 0, 1 | 2 |
| 2 | 00, 01, 10, 11 | 4 |
| 3 | 000, 001, …, 111 | 8 |
| 8 | 00000000 … 11111111 | 256 |

Har bir yangi bit kombinatsiyalar sonini **ikki baravar** oshiradi.

## Bayt — 8 bit

**1 bayt = 8 bit.** Masalan: `01001000`.

Bitta bayt 256 xil qiymatni ifodalay oladi. Bu bitta lotin harfini saqlash uchun yetarli.

## Matn qanday saqlanadi?

Har bir belgiga maxsus **son** biriktirilgan. Bu jadval **kodlash** (encoding) deyiladi. Masalan, keng tarqalgan ASCII jadvalida:

| Belgi | Son | Ikkilik ko'rinishi |
| --- | --- | --- |
| `A` | 65 | `01000001` |
| `B` | 66 | `01000010` |
| `a` | 97 | `01100001` |

Demak, `Salom` so'zi kompyuterda 5 ta baytdan iborat sonlar ketma-ketligi bo'lib saqlanadi.

Bugungi kunda butun dunyo tillari, jumladan o'zbek, rus, xitoy alifbolari va hatto emojilar ham **Unicode** standarti yordamida kodlanadi. Ba'zi belgilar uchun bir nechta bayt kerak bo'ladi.

## Rasm va ovoz qanday saqlanadi?

**Rasm** — juda ko'p mayda nuqtalardan iborat. Ular **piksel** deb ataladi. Har bir pikselning rangi sonlar bilan yoziladi: qancha qizil, qancha yashil, qancha ko'k. Sonlar esa — bitlar.

**Ovoz** — havo tebranishi. Kompyuter uni bir soniyada minglab marta o'lchaydi va har bir o'lchovni son sifatida yozadi.

**Video** — ketma-ket ko'rsatiladigan rasmlar va ovoz.

Xulosa: kompyuterda **hamma narsa sonlar**, sonlar esa **0 va 1** lar.

## O'lchov birliklari

Ma'lumot ko'p bo'lgani uchun kattaroq birliklar ishlatiladi:

| Birlik | Taxminiy hajm | Misol |
| --- | --- | --- |
| 1 bayt (B) | 8 bit | bitta lotin harfi |
| 1 kilobayt (KB) | ~1 000 bayt | qisqa matnli fayl |
| 1 megabayt (MB) | ~1 000 KB | bitta telefon surati: bir necha MB |
| 1 gigabayt (GB) | ~1 000 MB | uzun film: bir necha GB |
| 1 terabayt (TB) | ~1 000 GB | yuzlab filmlar |

**1000 mi yoki 1024 mi?** Ikkalasi ham uchraydi. Kompyuter ikkilik tizimda ishlagani uchun ko'pincha 1 KB = 1024 bayt deb hisoblanadi. Disk ishlab chiqaruvchilari esa odatda 1000 dan foydalanadi. Shuning uchun "512 GB" lik disk kompyuterda biroz kamroq ko'rinishi mumkin. Boshlang'ich darajada "taxminan 1000" deb eslab qolish yetarli.

## Bit va bayt: tezlik va hajm

Internet tezligi odatda **bit**larda o'lchanadi: **Mbit/s** (megabit/soniya). Fayl hajmi esa **bayt**larda: **MB**.

1 bayt = 8 bit bo'lgani uchun **100 Mbit/s** tezlik soniyasiga taxminan **12,5 MB** ma'lumot degani.

## Xulosa

- Kompyuter barcha ma'lumotni 0 va 1 lar bilan saqlaydi.
- Bit — 0 yoki 1; bayt — 8 bit.
- Matn, rasm, ovoz va video — hammasi sonlarga, sonlar esa bitlarga aylanadi.
- Birliklar: bayt → KB → MB → GB → TB, har biri oldingisidan taxminan 1000 marta katta.

<!-- exercises -->
1. 3 ta bit bilan qancha kombinatsiya hosil bo'ladi? Ularning hammasini yozib chiqing.
2. Telefoningizdagi bitta surat va bitta video hajmini toping. Ular necha MB?
3. Telefon xotirangiz 64 GB. Har bir surat taxminan 4 MB bo'lsa, taxminan nechta surat sig'adi? (1 GB ≈ 1000 MB deb hisoblang.)
4. Internet tezligi 80 Mbit/s. 100 MB lik faylni yuklab olish taxminan necha soniya davom etadi?
