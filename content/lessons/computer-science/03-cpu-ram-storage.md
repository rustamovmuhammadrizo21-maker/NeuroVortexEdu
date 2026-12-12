---json
{
  "id": "cs-cpu-ram-storage",
  "module": "csf-hardware",
  "title": "Protsessor, operativ xotira va doimiy xotira",
  "summary": "Kompyuterning \"miyasi\" — protsessor (CPU), \"ish stoli\" — operativ xotira (RAM) va \"shkafi\" — doimiy xotira (SSD/HDD). Ularning vazifasini oshxona o'xshatishi orqali tushunasiz va nima uchun kompyuter o'chganda RAM dagi ma'lumot yo'qolishini bilib olasiz.",
  "objectives": [
    "CPU, RAM va doimiy xotira vazifalarini tushuntirish",
    "RAM va doimiy xotira farqini bilish",
    "HDD va SSD farqini umumiy tushunish",
    "Kompyuter xususiyatlarini (RAM 8 GB, SSD 256 GB kabi) o'qiy olish"
  ],
  "tags": ["boshlang'ich", "cpu", "ram", "ssd", "xotira"],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 3,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "Khan Academy — Computers and the Internet", "url": "https://www.khanacademy.org/computing/computers-and-internet" }
  ],
  "references": [
    { "title": "CS50x (Harvard)", "url": "https://cs50.harvard.edu/x/" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Kompyuterda barcha hisob-kitoblarni qaysi qism bajaradi?", "options": ["RAM", "Protsessor (CPU)", "Monitor", "SSD"], "correctIndex": 1, "explanation": "Protsessor (CPU) — kompyuterning \"miyasi\": u buyruqlarni bajaradi va hisoblaydi." },
      { "id": "q2", "type": "true_false", "prompt": "Kompyuter o'chirilganda RAM dagi ma'lumotlar o'chib ketadi.", "correctIndex": 0, "explanation": "To'g'ri. RAM — vaqtinchalik xotira, u faqat tok bo'lganda ma'lumot saqlaydi. Shuning uchun hujjatni saqlash (Save) kerak." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Suratlaringiz va o'rnatilgan dasturlar qayerda doimiy saqlanadi?", "options": ["RAM da", "Protsessorda", "SSD yoki HDD da", "Klaviaturada"], "correctIndex": 2, "explanation": "SSD va HDD — doimiy xotira: ma'lumot kompyuter o'chganda ham saqlanib qoladi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Oshxona o'xshatishida RAM nimaga to'g'ri keladi?", "options": ["Oshpaz", "Ish stoli", "Muzlatgich va shkaf", "Retsept"], "correctIndex": 1, "explanation": "RAM — ish stoli: hozir ishlatilayotgan narsalar shu yerda turadi. Oshpaz — CPU, shkaf — doimiy xotira, retsept — dastur." },
      { "id": "q5", "type": "short_answer", "prompt": "Operativ xotiraning inglizcha qisqartmasini yozing (3 harf).", "acceptedAnswers": ["RAM"], "explanation": "RAM — Random Access Memory, ya'ni operativ (tezkor) xotira." }
    ]
  }
}
---
## Oshxona o'xshatishi

Kompyuter ichidagi uchta asosiy qismni tushunish uchun oshxonani tasavvur qiling:

| Oshxonada | Kompyuterda | Vazifasi |
| --- | --- | --- |
| Oshpaz | **Protsessor (CPU)** | Ishni bajaradi |
| Ish stoli | **Operativ xotira (RAM)** | Hozir kerakli narsalar turadi |
| Muzlatgich va shkaf | **Doimiy xotira (SSD/HDD)** | Hamma narsa uzoq saqlanadi |
| Retsept | **Dastur** | Nima qilishni aytadi |

Ovqat tayyorlash uchun oshpaz kerakli mahsulotlarni shkafdan olib, stolga qo'yadi va ular bilan ishlaydi. Kompyuter ham xuddi shunday: dasturni doimiy xotiradan RAM ga yuklaydi va protsessor u bilan ishlaydi.

## Protsessor (CPU) — "miya"

**CPU (Central Processing Unit)** — markaziy protsessor. U:

- dastur buyruqlarini birma-bir bajaradi;
- hisoblaydi (qo'shish, ko'paytirish, solishtirish);
- boshqa qismlar ishini boshqaradi.

Zamonaviy protsessor bir soniyada **milliardlab** oddiy amal bajaradi. Uning tezligi **gigagerts (GHz)** da o'lchanadi.

Ko'pchilik protsessorlarda bir nechta **yadro** (core) bor. Har bir yadroni alohida oshpaz deb tasavvur qiling: 4 yadroli protsessor — bir vaqtda ishlaydigan 4 ta oshpaz.

## Operativ xotira (RAM) — "ish stoli"

**RAM (Random Access Memory)** — tezkor, lekin **vaqtinchalik** xotira. Unda hozir ochiq turgan narsalar saqlanadi: ishga tushirilgan dasturlar, ochiq hujjatlar, brauzerdagi sahifalar.

RAM ning ikki muhim xususiyati:

1. **Juda tez.** Protsessor undan ma'lumotni darhol oladi.
2. **Tok o'chsa, tozalanadi.** Kompyuter o'chirilsa yoki tok uzilsa, RAM dagi hamma narsa yo'qoladi.

Shuning uchun hujjat ustida ishlaganda vaqti-vaqti bilan **Saqlash (Save)** tugmasini bosish kerak. Saqlash — hujjatni RAM dan doimiy xotiraga yozish degani.

**RAM qancha ko'p bo'lsa, stol shuncha katta.** Bir vaqtning o'zida ko'p dastur ochsangiz va RAM yetmasa, kompyuter sekinlashadi: oshpazning stoli to'lib ketgandek.

## Doimiy xotira — "shkaf"

Doimiy xotirada ma'lumot kompyuter o'chganda ham **saqlanib qoladi**: operatsion tizim, o'rnatilgan dasturlar, suratlar, hujjatlar, videolar.

Ikki asosiy turi bor:

| | HDD (qattiq disk) | SSD |
| --- | --- | --- |
| Qanday ishlaydi | Ichida aylanadigan magnit disklar bor | Harakatlanuvchi qismlari yo'q, mikrosxemalar |
| Tezligi | Sekinroq | Ancha tez |
| Narxi | Bir xil hajm uchun arzonroq | Qimmatroq |
| Zarbaga chidamlilik | Pastroq | Yuqoriroq |

Telefonlardagi xotira ham SSD ga o'xshash mikrosxemalardan iborat.

## RAM va doimiy xotira farqi

| | RAM | Doimiy xotira (SSD/HDD) |
| --- | --- | --- |
| Tezligi | Juda tez | Sekinroq |
| Tok o'chsa | Ma'lumot yo'qoladi | Ma'lumot saqlanadi |
| Odatiy hajmi | Bir necha GB | Yuzlab GB va undan ko'p |
| Nima saqlanadi | Hozir ochiq narsalar | Hamma fayl va dasturlar |

## Kompyuter xususiyatlarini o'qish

Do'konda shunday yozuvni ko'rasiz: **"CPU: 8 yadro, 3.2 GHz · RAM: 8 GB · SSD: 512 GB"**.

- **8 yadro, 3.2 GHz** — protsessorda 8 ta "oshpaz" bor, ular juda tez ishlaydi;
- **RAM: 8 GB** — ish stoli hajmi;
- **SSD: 512 GB** — shkaf hajmi, ya'ni fayllar uchun joy.

GB (gigabayt) nima ekanini keyingi darslarning birida — "Bit va bayt" mavzusida batafsil o'rganamiz.

## Xulosa

- **CPU** — buyruqlarni bajaradi va hisoblaydi.
- **RAM** — tez, lekin vaqtinchalik xotira: hozir ochiq narsalar uchun.
- **SSD/HDD** — doimiy xotira: fayllar va dasturlar kompyuter o'chganda ham saqlanadi.
- Hujjatni saqlash — uni RAM dan doimiy xotiraga yozish.

<!-- exercises -->
1. O'z kompyuteringiz yoki telefoningiz sozlamalaridan RAM va xotira hajmini toping (telefonda: Sozlamalar → Telefon haqida).
2. Nima uchun tok to'satdan o'chsa, saqlanmagan hujjat yo'qoladi? O'z so'zlaringiz bilan tushuntiring.
3. Oshxona o'xshatishini o'zingizcha boshqa narsaga almashtiring. Masalan: kutubxona, maktab yoki ustaxona.
4. Ikki noutbuk bor: biri "RAM 4 GB, HDD 1 TB", ikkinchisi "RAM 16 GB, SSD 512 GB". Qaysi biri tezroq ishlashi mumkin va nima uchun?
