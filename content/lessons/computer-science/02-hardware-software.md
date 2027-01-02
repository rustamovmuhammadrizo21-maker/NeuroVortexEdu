---json
{
  "id": "cs-hardware-software",
  "module": "csf-hardware",
  "title": "Apparat va dasturiy ta'minot (Hardware va Software)",
  "summary": "Kompyuter ikki qismdan iborat: qo'l bilan ushlash mumkin bo'lgan qurilmalar (hardware) va ularni boshqaradigan dasturlar (software). Kirish va chiqish qurilmalarini, tizim va amaliy dasturlarni farqlashni o'rganasiz.",
  "objectives": [
    "Hardware va software farqini tushuntirish",
    "Kirish va chiqish qurilmalarini ajratish",
    "Tizim dasturlari va amaliy dasturlarni farqlash",
    "Ikkalasi bir-birisiz ishlay olmasligini tushunish"
  ],
  "tags": ["boshlang'ich", "hardware", "software", "qurilmalar"],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 2,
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
      { "id": "q1", "type": "multiple_choice", "prompt": "Quyidagilardan qaysi biri hardware (apparat)?", "options": ["Telegram ilovasi", "Klaviatura", "Windows", "Brauzer"], "correctIndex": 1, "explanation": "Klaviaturani qo'l bilan ushlash mumkin — bu qurilma, ya'ni hardware. Qolganlari dasturlar." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Quyidagilardan qaysi biri chiqish (output) qurilmasi?", "options": ["Mikrofon", "Sichqoncha", "Printer", "Skaner"], "correctIndex": 2, "explanation": "Printer natijani qog'ozga chiqaradi. Mikrofon, sichqoncha va skaner — kirish qurilmalari." },
      { "id": "q3", "type": "true_false", "prompt": "Operatsion tizim (masalan, Windows yoki Android) tizim dasturiga misol bo'ladi.", "correctIndex": 0, "explanation": "To'g'ri. Operatsion tizim butun kompyuterni boshqaradi va boshqa dasturlar uning ustida ishlaydi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Sensorli ekran (touchscreen) qanday qurilma?", "options": ["Faqat kirish", "Faqat chiqish", "Ham kirish, ham chiqish", "Saqlash qurilmasi"], "correctIndex": 2, "explanation": "Sensorli ekran tasvirni ko'rsatadi (chiqish) va barmoq tegishini sezadi (kirish)." },
      { "id": "q5", "type": "short_answer", "prompt": "Dasturiy ta'minot ingliz tilida qanday ataladi? (bitta so'z)", "acceptedAnswers": ["software"], "explanation": "Software — dasturiy ta'minot, hardware — apparat ta'minoti." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Quyidagilardan qaysi biri amaliy dastur?", "options": ["Telegram", "Android", "Linux", "Protsessor"], "correctIndex": 0, "explanation": "Telegram aniq bir ishni, xabar almashishni bajaradi. Linux va Android operatsion tizim, protsessor esa qurilma." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Kompyuter qismlarini bir-biriga bog'laydigan plata qanday ataladi?", "options": ["Proyektor", "Ona plata (motherboard)", "Operativ xotira (RAM)", "Operatsion tizim"], "correctIndex": 1, "explanation": "Protsessor, RAM va doimiy xotira ona plata orqali bog'lanadi." },
      { "id": "q8", "type": "true_false", "prompt": "Skaner chiqish (output) qurilmasi hisoblanadi.", "correctIndex": 1, "explanation": "Skaner qog'ozdagi hujjatni kompyuterga o'tkazadi, demak u kirish qurilmasi." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Klaviaturada harf bosilganda signalni qabul qilib, ochiq dasturga uzatadigan qism qaysi?", "options": ["Karnay", "Monitor", "Operatsion tizim", "Printer"], "correctIndex": 2, "explanation": "Klaviatura signal yuboradi, operatsion tizim uni ochiq dasturga uzatadi, monitor esa harfni ko'rsatadi." },
      { "id": "q10", "type": "short_answer", "prompt": "Apparat ta'minoti (qurilmalar) ingliz tilida qanday ataladi? (bitta so'z)", "acceptedAnswers": ["hardware"], "explanation": "Hardware: qurilmalar, software: dasturlar." }
    ]
  }
}
---
## Ikki asosiy qism

Har qanday kompyuter ikki qismdan iborat:

| | Hardware (apparat ta'minoti) | Software (dasturiy ta'minot) |
| --- | --- | --- |
| Nima? | Fizik qurilmalar | Dasturlar va ma'lumotlar |
| Ushlash mumkinmi? | Ha | Yo'q |
| Misollar | Klaviatura, ekran, protsessor | Windows, Telegram, o'yinlar |
| Buzilsa | Ta'mirlash yoki almashtirish kerak | Qayta o'rnatish yoki yangilash mumkin |

Oddiy o'xshatish: **hardware — tana, software — fikr**. Yoki: **hardware — pianino, software — notalar**. Pianinosiz notalar ovoz chiqarmaydi, notasiz pianino esa kuy chalmaydi.

## Hardware: qurilmalar

### Kirish qurilmalari (Input devices)

Kompyuterga ma'lumot kiritadi:

- klaviatura — matn yozish;
- sichqoncha va sensorli panel (touchpad) — ko'rsatish va bosish;
- mikrofon — ovoz;
- kamera — tasvir;
- skaner — qog'ozdagi hujjatni kompyuterga o'tkazish.

### Chiqish qurilmalari (Output devices)

Natijani ko'rsatadi:

- monitor (ekran) — tasvir;
- karnay va quloqchin — ovoz;
- printer — qog'ozga chop etish;
- proyektor — tasvirni katta devorga tushirish.

### Ham kirish, ham chiqish

Ba'zi qurilmalar ikkala vazifani bajaradi. Masalan, **sensorli ekran** tasvirni ko'rsatadi va barmoq tegishini sezadi.

### Ichki qurilmalar

Kompyuter korpusi ichida eng muhim qismlar joylashgan: **protsessor (CPU)**, **operativ xotira (RAM)**, **doimiy xotira** (qattiq disk yoki SSD) va ularni bog'laydigan **ona plata (motherboard)**. Ular haqida keyingi darsda batafsil gaplashamiz.

## Software: dasturlar

Dasturlar ikki katta guruhga bo'linadi.

### 1. Tizim dasturlari

Kompyuterning o'zini boshqaradi. Eng asosiysi — **operatsion tizim**:

- kompyuterlarda: Windows, macOS, Linux;
- telefonlarda: Android, iOS.

Operatsion tizimsiz kompyuter yoqiladi, lekin siz u bilan deyarli hech narsa qila olmaysiz.

### 2. Amaliy dasturlar (ilovalar)

Foydalanuvchining aniq bir ishini bajaradi:

- brauzerlar (Chrome, Firefox) — internet sahifalarini ochish;
- messenjerlar (Telegram) — xabar almashish;
- matn muharrirlari (Word, Google Docs) — hujjat yozish;
- o'yinlar, musiqa va video dasturlari.

Telefondagi "ilova" (app) so'zi ham amaliy dastur degani.

## Ular qanday birga ishlaydi?

Siz klaviaturada `A` harfini bossangiz:

1. **Hardware (klaviatura)** bosilgan tugma haqida signal yuboradi.
2. **Software (operatsion tizim)** signalni qabul qilib, uni ochiq dasturga uzatadi.
3. **Software (matn muharriri)** harfni hujjatga qo'shadi.
4. **Hardware (monitor)** `A` harfini ekranda ko'rsatadi.

Bitta oddiy harf uchun ham apparat va dastur birga ishlaydi.

## Xulosa

- Hardware — qo'l bilan ushlash mumkin bo'lgan qurilmalar, software — dasturlar.
- Kirish qurilmalari ma'lumot kiritadi, chiqish qurilmalari natijani ko'rsatadi.
- Tizim dasturlari (operatsion tizim) kompyuterni boshqaradi, amaliy dasturlar aniq ishni bajaradi.
- Hardware va software bir-birisiz ishlay olmaydi.

<!-- exercises -->
1. Xonangizdagi texnikani ko'rib chiqing va 5 ta kirish hamda 5 ta chiqish qurilmasini yozing.
2. Telefoningizdagi 5 ta ilovani yozing va ular nima ish bajarishini bir gapda tushuntiring.
3. Quyidagilarni hardware va software ga ajrating: monitor, YouTube ilovasi, Android, quloqchin, Chrome, protsessor, kalkulyator ilovasi.
4. **O'ylab ko'ring:** "Telefonim sekin ishlayapti" — bu hardware muammosimi yoki software? Ikkala variantga misol keltiring.
5. Quyidagilarni tizim dasturi va amaliy dasturga ajrating: Windows, Chrome, iOS, Word, Linux, Telegram.
6. Ham kirish, ham chiqish vazifasini bajaradigan qurilmaga misol toping va sababini tushuntiring.
7. "Hardware pianino, software notalar" o'xshatishiga o'xshash yana bitta o'xshatish o'ylab toping.
8. Videoqo'ng'iroq paytida qaysi kirish va qaysi chiqish qurilmalari ishlashini yozing.
9. Siz sichqonchani bosganingizda ilova ochilishigacha nima bo'lishini 4 qadamda yozing.
10. Qurilma buzilsa va dastur buzilsa, nima qilish kerak? Har biriga bitta misol bilan solishtiring.
