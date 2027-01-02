---json
{
  "id": "cs-operating-system",
  "module": "csf-hardware",
  "title": "Operatsion tizim, fayl va papkalar",
  "summary": "Operatsion tizim (Windows, macOS, Linux, Android, iOS) nima ish qiladi va nega usiz kompyuterdan foydalanib bo'lmaydi? Fayl, papka, fayl kengaytmasi va fayl yo'li (path) tushunchalarini o'rganasiz.",
  "objectives": [
    "Operatsion tizim vazifalarini tushuntirish",
    "Mashhur operatsion tizimlarni bilish",
    "Fayl va papka farqini tushunish",
    "Fayl kengaytmalarini (.txt, .jpg, .mp3, .py) tanish"
  ],
  "tags": ["boshlang'ich", "operatsion tizim", "fayl", "papka"],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 4,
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
      { "id": "q1", "type": "multiple_choice", "prompt": "Quyidagilardan qaysi biri operatsion tizim EMAS?", "options": ["Windows", "Android", "Google Chrome", "Linux"], "correctIndex": 2, "explanation": "Google Chrome — brauzer, ya'ni amaliy dastur. Windows, Android va Linux — operatsion tizimlar." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`dars.mp3` faylida, katta ehtimol bilan, nima bor?", "options": ["Rasm", "Ovoz (musiqa)", "Matn hujjati", "Python dasturi"], "correctIndex": 1, "explanation": "`.mp3` kengaytmasi audio (ovozli) faylni bildiradi." },
      { "id": "q3", "type": "true_false", "prompt": "Papka ichida boshqa papkalar ham bo'lishi mumkin.", "correctIndex": 0, "explanation": "To'g'ri. Papkalar ichma-ich joylashib, daraxtsimon tuzilma hosil qiladi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Operatsion tizimning vazifasi qaysi?", "options": ["Faqat internetga ulanish", "Kompyuter qurilmalari va dasturlarini boshqarish", "Faqat o'yin o'ynash", "Faqat matn yozish"], "correctIndex": 1, "explanation": "Operatsion tizim protsessor, xotira, fayllar va qurilmalarni boshqaradi hamda boshqa dasturlarga ishlash imkonini beradi." },
      { "id": "q5", "type": "short_answer", "prompt": "Python dasturi fayllari qaysi kengaytma bilan saqlanadi? (nuqtasiz yozing)", "acceptedAnswers": ["py", ".py"], "explanation": "Python fayllari `.py` bilan tugaydi, masalan `salom.py`." },
      { "id": "q6", "type": "multiple_choice", "prompt": "`surat.jpg` faylining kengaytmasi qaysi?", "options": ["surat.", ".jpg", "jpg.surat", "surat"], "correctIndex": 1, "explanation": "Kengaytma nuqtadan keyingi qism, u fayl turini bildiradi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Notanish odamdan `sovga.exe` fayli keldi. Nima qilish to'g'ri?", "options": ["Do'stlarga yuborish", "Nomini o'zgartirib ochish", "Ochib, nima ekanini ko'rish", "Ochmaslik va o'chirib tashlash"], "correctIndex": 3, "explanation": "`.exe` ishga tushiriladigan dastur. Notanish manbadan kelgani qurilmangizga zarar yetkazishi mumkin." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Fayl yo'li (path) nima?", "options": ["Faylni ochadigan dastur", "Fayl yaratilgan sana", "Faylning hajmi", "Faylning to'liq manzili"], "correctIndex": 3, "explanation": "Yo'l papkadan papkaga o'tib, faylgacha olib boradi." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Smartfonlarda ishlatiladigan operatsion tizimlar qatori qaysi?", "options": ["Android va iOS", "Windows va Word", "Chrome va Firefox", "macOS va Telegram"], "correctIndex": 0, "explanation": "Android va iOS telefonlar uchun operatsion tizimlar." },
      { "id": "q10", "type": "true_false", "prompt": "Android uchun tayyorlangan ilovani iPhone'ga to'g'ridan-to'g'ri o'rnatish mumkin.", "correctIndex": 1, "explanation": "Dastur har bir operatsion tizim uchun alohida tayyorlanadi." },
      { "id": "q11", "type": "multiple_choice", "prompt": "Quyidagi fayl nomlaridan qaysi biri eng ma'noli?", "options": ["yangi.docx", "hujjat1.docx", "aaa.docx", "fizika_referat_2026.docx"], "correctIndex": 3, "explanation": "Ma'noli nom faylni keyin tez topishga yordam beradi." },
      { "id": "q12", "type": "short_answer", "prompt": "Papkalarning ichma-ich joylashgan tuzilmasi nima deb ataladi? (bitta so'z)", "acceptedAnswers": ["daraxt", "tree", "daraxtsimon"], "explanation": "Eng yuqori papka ildiz, ichidagilar esa shoxlarga o'xshaydi, shuning uchun u daraxt deyiladi." }
    ]
  }
}
---
## Operatsion tizim nima?

**Operatsion tizim (OT)** — kompyuterni yoqqaningizdan keyin birinchi ishga tushadigan va butun kompyuterni boshqaradigan asosiy dastur.

Uni **maktab direktori** deb tasavvur qiling. Direktor o'zi dars bermaydi, lekin u bo'lmasa, maktab ishlamaydi: kim qaysi xonada dars o'tishi, qachon tanaffus bo'lishi, kim nimaga mas'ulligi — hammasini u tartibga soladi.

Operatsion tizim ham:

- **protsessor vaqtini** dasturlar o'rtasida taqsimlaydi;
- **xotirani** boshqaradi: qaysi dasturga qancha RAM berishni hal qiladi;
- **fayllarni** saqlaydi va tartibda ushlaydi;
- **qurilmalar** bilan ishlaydi: klaviatura, ekran, printer, Wi-Fi;
- foydalanuvchiga qulay **interfeys** beradi: oynalar, ikonkalar, menyular.

## Mashhur operatsion tizimlar

| Qurilma | Operatsion tizimlar |
| --- | --- |
| Kompyuter va noutbuk | Windows, macOS, Linux |
| Smartfon va planshet | Android, iOS (iPadOS) |
| Serverlar (internet saytlari ishlaydigan kompyuterlar) | Ko'pincha Linux |

Bir xil dastur turli operatsion tizimlar uchun alohida tayyorlanadi. Shuning uchun Android ilovasini iPhone'ga to'g'ridan-to'g'ri o'rnatib bo'lmaydi.

## Fayl nima?

**Fayl** — doimiy xotirada saqlanadigan, nomga ega bo'lgan ma'lumot bo'lagi. Har bir surat, qo'shiq, hujjat va dastur — alohida fayl.

Fayl nomi odatda ikki qismdan iborat:

```text
uy_vazifasi.docx
└────┬────┘ └┬─┘
    nom    kengaytma
```

**Kengaytma** — nuqtadan keyingi qism. U faylda qanday ma'lumot borligini va uni qaysi dastur ochishini bildiradi.

| Kengaytma | Turi | Misol |
| --- | --- | --- |
| `.txt` | Oddiy matn | `eslatma.txt` |
| `.docx` | Word hujjati | `referat.docx` |
| `.pdf` | PDF hujjat | `kitob.pdf` |
| `.jpg`, `.png` | Rasm | `surat.jpg` |
| `.mp3` | Audio | `qo'shiq.mp3` |
| `.mp4` | Video | `dars.mp4` |
| `.py` | Python dasturi | `salom.py` |
| `.exe` | Windows dasturi (ishga tushiriladigan) | `setup.exe` |

⚠️ **Xavfsizlik maslahati:** notanish odamlardan kelgan `.exe` yoki Android'dagi `.apk` fayllarni ochmang. Ular kompyuter yoki telefoningizga zarar yetkazishi mumkin.

## Papka nima?

**Papka (folder, katalog)** — fayllarni guruhlab saqlash uchun "quti". Papka ichida fayllar va boshqa papkalar bo'lishi mumkin.

```text
Hujjatlar/
├── Maktab/
│   ├── Matematika/
│   │   └── uy_vazifasi.docx
│   └── Informatika/
│       └── salom.py
└── Suratlar/
    └── sayohat.jpg
```

Bunday ichma-ich tuzilma **daraxt** deb ataladi: eng yuqori papka — ildiz, ichidagilar — shoxlar.

## Fayl yo'li (path)

Faylning to'liq manzili **yo'l (path)** deyiladi:

- Windows'da: `C:\Users\Ali\Hujjatlar\Maktab\Informatika\salom.py`
- macOS va Linux'da: `/home/ali/Hujjatlar/Maktab/Informatika/salom.py`

Yo'l — papkadan papkaga o'tib, faylgacha yetib boradigan "manzil". Xuddi "Toshkent shahri, Chilonzor tumani, 5-uy" kabi.

## Tartib nima uchun muhim?

Fayllar ko'payib ketganda kerakli faylni topish qiyinlashadi. Yaxshi odatlar:

- har bir fan yoki loyiha uchun alohida papka oching;
- fayllarga **ma'noli nom** bering: `hujjat1.docx` emas, `fizika_referat_2026.docx`;
- muhim fayllarning **zaxira nusxasini** saqlang: fleshkada yoki bulutli xotirada.

## Xulosa

- Operatsion tizim — kompyuterni boshqaradigan asosiy dastur: Windows, macOS, Linux, Android, iOS.
- Fayl — nomlangan ma'lumot, kengaytmasi uning turini bildiradi.
- Papka — fayllarni guruhlaydigan quti, papkalar ichma-ich joylashadi.
- Yo'l (path) — faylning to'liq manzili.

<!-- exercises -->
1. Kompyuteringiz yoki telefoningizda qaysi operatsion tizim o'rnatilganini aniqlang.
2. Kompyuteringizda `Informatika` nomli papka yarating, ichida `Darslar` papkasini oching va unga `birinchi_dars.txt` faylini saqlang. Shu faylning to'liq yo'lini yozing.
3. Kompyuteringiz yoki telefoningizdan turli kengaytmali 5 ta fayl toping va ular qanday fayl ekanini yozing.
4. **O'ylab ko'ring:** nima uchun operatsion tizim bir vaqtda ochilgan ko'p dasturlarga protsessor vaqtini bo'lib berishi kerak?
5. Quyidagi kengaytmalar qaysi turga tegishli: `.pdf`, `.mp4`, `.png`, `.txt`, `.py`, `.mp3`?
6. Maktab fanlaringiz uchun papkalar daraxtini qog'ozda chizing: kamida 3 ta fan va har birida 2 ta papka bo'lsin.
7. `C:\Users\Ali\Hujjatlar\Maktab\Informatika\salom.py` yo'lidagi fayl nomini, kengaytmasini va u turgan papkani yozing.
8. Kompyuteringizdagi nomi tushunarsiz 3 ta faylga ma'noli nom bering.
9. Operatsion tizimning 5 ta vazifasini yozing va har biriga bitta misol keltiring.
10. Muhim 3 ta faylingizning zaxira nusxasini boshqa joyga saqlang. Qayerga va nega o'sha yerga saqlaganingizni yozing.
