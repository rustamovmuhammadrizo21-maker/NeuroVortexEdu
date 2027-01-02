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
      { "id": "q5", "type": "short_answer", "prompt": "Operativ xotiraning inglizcha qisqartmasini yozing (3 harf).", "acceptedAnswers": ["RAM"], "explanation": "RAM — Random Access Memory, ya'ni operativ (tezkor) xotira." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Protsessor tezligi qaysi birlikda o'lchanadi?", "options": ["Gigagerts (GHz)", "Gigabayt (GB)", "Mbit/s", "Megapiksel (MP)"], "correctIndex": 0, "explanation": "GHz tezlikni, GB esa xotira hajmini bildiradi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "4 yadroli protsessor oshxona o'xshatishida nimani bildiradi?", "options": ["4 ta muzlatgich", "4 ta retsept", "4 ta ish stoli", "Ishlayotgan 4 ta oshpaz"], "correctIndex": 3, "explanation": "Har bir yadroni alohida oshpaz deb tasavvur qilish mumkin." },
      { "id": "q8", "type": "multiple_choice", "prompt": "SSD ning HDD dan asosiy afzalligi qaysi?", "options": ["Bir xil hajmda arzonroq", "Ichida magnit disk aylanadi", "Ancha tez ishlaydi", "Tok o'chsa tozalanadi"], "correctIndex": 2, "explanation": "SSD da harakatlanuvchi qism yo'q va u HDD dan ancha tez. Narxi esa odatda qimmatroq." },
      { "id": "q9", "type": "true_false", "prompt": "Hujjatni saqlash (Save) uni RAM dan doimiy xotiraga yozish degani.", "correctIndex": 0, "explanation": "Ochiq hujjat RAM da turadi. Saqlagandan keyin u doimiy xotirada qoladi." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Bir vaqtda juda ko'p dastur ochilsa va RAM yetmasa nima bo'ladi?", "options": ["Suratlar o'chib ketadi", "Protsessor yadrolari ko'payadi", "Ekran kattalashadi", "Kompyuter sekinlashadi"], "correctIndex": 3, "explanation": "Ish stoli to'lib ketgandek bo'ladi: kompyuter sekinroq ishlaydi." },
      { "id": "q11", "type": "multiple_choice", "prompt": "\"CPU: 8 yadro, 3.2 GHz · RAM: 8 GB · SSD: 512 GB\" yozuvida fayllar uchun joy qaysi?", "options": ["512 GB", "3.2 GHz", "8 GB", "8 yadro"], "correctIndex": 0, "explanation": "SSD doimiy xotira, fayllar va dasturlar shu yerda saqlanadi." },
      { "id": "q12", "type": "short_answer", "prompt": "Markaziy protsessorning inglizcha qisqartmasini yozing (3 harf).", "acceptedAnswers": ["CPU"], "explanation": "CPU: Central Processing Unit, markaziy protsessor." }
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
5. RAM va doimiy xotirani 4 ta belgi bo'yicha solishtiruvchi jadval tuzing: tezligi, hajmi, tok o'chganda nima bo'lishi, nima saqlanishi.
6. Dasturni ochganingizda u qayerdan qayerga yuklanadi? Jarayonni 3 qadamda yozing.
7. Internetdagi do'kondan bitta noutbukni tanlang va uning CPU, RAM, SSD ko'rsatkichlarini yozib, har birini tushuntiring.
8. Quyidagilar qayerda turadi: ochiq brauzer sahifasi, kechagi surat, o'rnatilgan o'yin, hozir yozayotgan, lekin saqlanmagan matn?
9. Do'stingiz surat va video saqlash uchun noutbuk olmoqchi. Unga qaysi ko'rsatkich muhimroq va nega?
10. HDD va SSD dan har birining bitta afzalligi va bitta kamchiligini yozing.
