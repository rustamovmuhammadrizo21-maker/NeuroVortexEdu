---json
{
  "id": "cs-what-is-computer",
  "module": "csf-hardware",
  "title": "Kompyuter nima va u qanday ishlaydi?",
  "summary": "Kompyuter fanlari (Computer Science) nima bilan shug'ullanadi va kompyuter aslida qanday ishlaydi? Har qanday kompyuter — telefon, noutbuk yoki o'yin pristavkasi — bir xil to'rt bosqichda ishlashini oddiy misollar bilan tushunasiz.",
  "objectives": [
    "Kompyuter va Computer Science nima ekanini tushuntirish",
    "Kirish → qayta ishlash → saqlash → chiqish sxemasini bilish",
    "Atrofimizdagi kompyuterlarni tanib olish",
    "Kompyuter \"o'ylamasligini\", faqat buyruq bajarishini tushunish"
  ],
  "tags": ["boshlang'ich", "kompyuter", "computer science"],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "CS50x (Harvard) — kompyuter fanlariga kirish bo'yicha bepul kurs", "url": "https://cs50.harvard.edu/x/" },
    { "title": "Khan Academy — Computers and the Internet", "url": "https://www.khanacademy.org/computing/computers-and-internet" }
  ],
  "references": [
    { "title": "Khan Academy — Computing", "url": "https://www.khanacademy.org/computing" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Kompyuter ishining to'g'ri tartibi qaysi?", "options": ["Chiqish → kirish → qayta ishlash", "Kirish → qayta ishlash → chiqish", "Qayta ishlash → chiqish → kirish", "Saqlash → o'chirish → kirish"], "correctIndex": 1, "explanation": "Avval ma'lumot kiritiladi, keyin qayta ishlanadi va natija chiqariladi. Kerak bo'lsa, ma'lumot saqlanadi ham." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Quyidagilardan qaysi biri ham kompyuter hisoblanadi?", "options": ["Smartfon", "Oddiy qog'oz daftar", "Qalam", "Stol"], "correctIndex": 0, "explanation": "Smartfon ma'lumot qabul qiladi, qayta ishlaydi, saqlaydi va natija chiqaradi — demak u ham kompyuter." },
      { "id": "q3", "type": "true_false", "prompt": "Kompyuter o'zi mustaqil o'ylaydi va dasturda yozilmagan ishlarni ham bajaradi.", "correctIndex": 1, "explanation": "Noto'g'ri. Kompyuter juda tez, lekin faqat dasturda yozilgan buyruqlarni bajaradi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Kalkulyatorda 2 + 3 ni hisoblaganda \"qayta ishlash\" bosqichi qaysi?", "options": ["Tugmalarni bosish", "2 va 3 ni qo'shish", "Ekranda 5 ko'rinishi", "Kalkulyatorni yoqish"], "correctIndex": 1, "explanation": "Tugmalar — kirish, qo'shish amali — qayta ishlash, ekrandagi 5 — chiqish." },
      { "id": "q5", "type": "short_answer", "prompt": "Ingliz tilida \"kirish\" (ma'lumot kiritish) so'zi qanday yoziladi?", "acceptedAnswers": ["input"], "explanation": "Input — kirish, output — chiqish. Bu so'zlar dasturlashda juda ko'p ishlatiladi." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Suratning galereyaga yozilishi kompyuter ishining qaysi bosqichi?", "options": ["Kirish", "Saqlash", "Chiqish", "Qayta ishlash"], "correctIndex": 1, "explanation": "Ma'lumot keyin ham kerak bo'lishi uchun xotiraga yoziladi, bu saqlash bosqichi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Quyidagilardan qaysi biri kirish (input) bosqichiga misol bo'ladi?", "options": ["Karnaydan ovoz chiqishi", "Printerdan qog'oz chiqishi", "Mikrofonga gapirish", "Ekranda rasm ko'rinishi"], "correctIndex": 2, "explanation": "Mikrofon orqali kompyuterga ma'lumot beriladi. Qolganlari chiqish." },
      { "id": "q8", "type": "true_false", "prompt": "Computer Science va dasturlash bir xil narsa.", "correctIndex": 1, "explanation": "Dasturlash Computer Science ning faqat bir qismi. Bu fan ma'lumotlarni saqlash, uzatish va himoya qilishni ham o'rganadi." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Dasturda xato bo'lsa, kompyuter nima qiladi?", "options": ["Xato buyruqni ham aynan bajaradi", "Foydalanuvchidan maslahat so'raydi", "Ishlashdan bosh tortadi", "Xatoni o'zi tuzatadi"], "correctIndex": 0, "explanation": "Kompyuter o'zi o'ylamaydi. U dasturda nima yozilgan bo'lsa, shuni bajaradi." },
      { "id": "q10", "type": "short_answer", "prompt": "Ingliz tilida \"chiqish\" (natija chiqarish) so'zi qanday yoziladi?", "acceptedAnswers": ["output"], "explanation": "Output: chiqish, input: kirish." }
    ]
  }
}
---
## Kompyuter nima?

**Kompyuter** — ma'lumotni qabul qiladigan, uni dastur bo'yicha qayta ishlaydigan, saqlaydigan va natija chiqaradigan elektron qurilma.

"Kompyuter" desak, ko'z oldimizga monitor va klaviatura keladi. Lekin atrofimizda kompyuterlar juda ko'p:

- smartfon va planshet;
- noutbuk va stol kompyuteri;
- aqlli soat;
- o'yin pristavkasi;
- bankomat, kassa apparati;
- hatto zamonaviy kir yuvish mashinasi va avtomobil ichida ham kichik kompyuterlar bor.

Ularning hammasi bir xil printsip asosida ishlaydi.

## Kompyuter ishining to'rt bosqichi

Har qanday kompyuter quyidagi sxemada ishlaydi:

```text
  KIRISH   →   QAYTA ISHLASH   →   CHIQISH
 (Input)       (Processing)        (Output)
                    ↕
                SAQLASH
               (Storage)
```

### 1. Kirish (Input)

Kompyuterga ma'lumot beriladi: klaviaturada yozish, sichqonchani bosish, ekranga tegish, mikrofonga gapirish, kamera bilan suratga olish.

### 2. Qayta ishlash (Processing)

Kompyuter ma'lumot ustida amal bajaradi: hisoblaydi, solishtiradi, saralaydi. Bu ishni **protsessor** qiladi, u haqida keyingi darslarda gaplashamiz.

### 3. Saqlash (Storage)

Ma'lumot keyinroq ham kerak bo'lsa, xotiraga yoziladi: suratlar, hujjatlar, o'yindagi natijalar.

### 4. Chiqish (Output)

Natija bizga ko'rsatiladi: ekranda tasvir, karnaydan ovoz, printerdan qog'oz.

## Misol: telefonda surat olish

| Bosqich | Nima bo'ladi |
| --- | --- |
| Kirish | Kamera yorug'likni qabul qiladi, siz tugmani bosasiz |
| Qayta ishlash | Telefon rasmni tiniqlashtiradi, ranglarni to'g'rilaydi |
| Saqlash | Surat galereyaga yoziladi |
| Chiqish | Surat ekranda ko'rinadi |

## Kompyuter "aqlli"mi?

Kompyuter bir soniyada milliardlab amal bajaradi. Lekin u **o'zi o'ylamaydi**: faqat odamlar yozgan buyruqlarni — **dasturlarni** — bajaradi.

Masalan, kalkulyator ilovasi 2 + 3 = 5 ekanini "bilmaydi". Unga "ikki sonni qo'sh" degan buyruq yozilgan, xolos. Agar dasturda xato bo'lsa, kompyuter xatoni ham juda tez va aniq bajaradi!

Shuning uchun kompyuterning kuchi — dasturni yozgan odamning bilimiga bog'liq.

## Computer Science nima?

**Computer Science (kompyuter fanlari, informatika)** — kompyuterlar va ular yordamida masalalarni hal qilishni o'rganadigan fan. U quyidagi savollarga javob izlaydi:

- Kompyuter ichida nima bor va u qanday ishlaydi?
- Ma'lumotni qanday saqlash va uzatish mumkin?
- Masalani qanday qilib eng tez yechish mumkin?
- Kompyuterlar internet orqali qanday "gaplashadi"?
- Ma'lumotlarni qanday himoya qilish kerak?

Computer Science faqat dasturlash emas. Dasturlash uning bir qismi, xuddi matematikada hisoblash faqat bir qism bo'lganidek.

## Xulosa

- Kompyuter ma'lumotni qabul qiladi, qayta ishlaydi, saqlaydi va natija chiqaradi.
- Telefon, aqlli soat, bankomat — ham kompyuter.
- Kompyuter o'zi o'ylamaydi, faqat dastur buyruqlarini bajaradi.
- Computer Science — kompyuterlar va ular yordamida masala yechish haqidagi fan.

<!-- exercises -->
1. Uyingizdagi kamida 5 ta qurilmani yozing, ichida kompyuter bor deb o'ylaysizmi? Nega?
2. Bankomatdan pul yechish jarayonini kirish, qayta ishlash, saqlash va chiqish bosqichlariga ajrating.
3. Telefoningizda xabar yuborishda qaysi qismlar kirish, qaysilari chiqish vazifasini bajaradi?
4. **O'ylab ko'ring:** nima uchun "kompyuter xato qildi" deyish har doim ham to'g'ri emas?
5. Musiqa tinglash jarayonini kirish, qayta ishlash, saqlash va chiqish bosqichlariga ajratib jadval tuzing.
6. Quyidagilarni kirish yoki chiqishga ajrating: klaviaturada yozish, printerdan qog'oz chiqishi, ekranga tegish, karnay ovozi, kamera.
7. O'yin o'ynayotganda to'rt bosqichning har biriga bittadan misol yozing.
8. Kalkulyator 7 × 8 ni hisoblaganda har bir bosqichda nima bo'lishini yozing.
9. Ko'chada yoki do'konda ko'rgan 3 ta qurilmani yozing, ularning ichida kompyuter bor. Ular qanday ma'lumot qabul qiladi?
10. Computer Science javob izlaydigan savollardan qaysi biri sizga eng qiziq? Sababini 2–3 gapda yozing.
