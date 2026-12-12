---json
{
  "id": "cs-internet-basics",
  "module": "cn-basics",
  "title": "Internet nima va u qanday ishlaydi?",
  "summary": "Internet — bu dunyodagi millionlab kompyuterlarni bog'lab turgan ulkan tarmoq. Tarmoq, server va mijoz, IP manzil, sayt manzili (URL) va brauzer tushunchalarini oddiy misollar bilan o'rganasiz hamda sayt ochilganda nima sodir bo'lishini bilib olasiz.",
  "objectives": [
    "Tarmoq va internet nima ekanini tushuntirish",
    "Server va mijoz (client) farqini bilish",
    "IP manzil va sayt nomi (domen) vazifasini tushunish",
    "Brauzerda sayt ochilish jarayonini oddiy qadamlarda tasvirlash"
  ],
  "tags": ["boshlang'ich", "internet", "tarmoq", "server", "brauzer"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "Khan Academy — The Internet", "url": "https://www.khanacademy.org/computing/computers-and-internet" }
  ],
  "references": [
    { "title": "MDN — How does the Internet work?", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Internet nima?", "options": ["Bitta katta kompyuter", "Dunyo bo'ylab kompyuterlarni bog'lagan tarmoqlar tarmog'i", "Google kompaniyasining dasturi", "Wi-Fi routerining nomi"], "correctIndex": 1, "explanation": "Internet — butun dunyodagi millionlab tarmoqlar va kompyuterlarni bir-biriga bog'lagan ulkan tarmoq." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Saytlarni saqlaydigan va so'rovga javob beradigan kompyuter nima deb ataladi?", "options": ["Mijoz (client)", "Server", "Router", "Monitor"], "correctIndex": 1, "explanation": "Server — so'rovlarga xizmat ko'rsatadigan kompyuter. Siz foydalanayotgan telefon yoki kompyuter esa mijoz (client)." },
      { "id": "q3", "type": "true_false", "prompt": "Internetga ulangan har bir qurilmaning o'z IP manzili bo'ladi.", "correctIndex": 0, "explanation": "To'g'ri. IP manzil — tarmoqdagi qurilmaning \"uy manzili\", ma'lumot shu manzil bo'yicha yetkaziladi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Sayt nomini (masalan, google.com) IP manzilga aylantiradigan tizim qaysi?", "options": ["DNS", "USB", "RAM", "PDF"], "correctIndex": 0, "explanation": "DNS — internetning \"telefon kitobi\": u sayt nomiga mos IP manzilni topib beradi." },
      { "id": "q5", "type": "short_answer", "prompt": "Saytlarni ochish uchun ishlatiladigan dastur qanday ataladi? (o'zbekcha yoki inglizcha, bitta so'z)", "acceptedAnswers": ["brauzer", "browser"], "explanation": "Brauzer (Chrome, Firefox, Safari, Edge) — saytlarni ochib ko'rsatadigan dastur." }
    ]
  }
}
---
## Tarmoq nima?

Ikki yoki undan ko'p kompyuter bir-biri bilan ma'lumot almasha olsa, ular **tarmoq** hosil qiladi. Masalan, uyingizdagi telefon, noutbuk va televizor bitta Wi-Fi routerga ulangan bo'lsa, bu kichik uy tarmog'i.

**Internet** esa butun dunyodagi millionlab shunday tarmoqlarni bir-biriga bog'lagan ulkan tarmoq — **tarmoqlar tarmog'i**.

Internet "havoda" emas. Uning asosi — yer ostidan va hatto okean tubidan o'tgan juda ko'p **kabellar**, ma'lumotni yo'naltiruvchi qurilmalar va kuchli kompyuterlar.

## Server va mijoz

Internetdagi kompyuterlar ikki rolda bo'ladi:

| | Mijoz (client) | Server |
| --- | --- | --- |
| Kim? | Sizning telefoningiz yoki kompyuteringiz | Maxsus kuchli kompyuter |
| Nima qiladi? | So'rov yuboradi | So'rovga javob beradi |
| Misol | "Menga YouTube sahifasini ko'rsat" | Sahifa va videoni yuboradi |

O'xshatish: **restoran**. Siz — mijoz, buyurtma berasiz. Oshxona — server, buyurtmani tayyorlab, sizga yuboradi. Ofitsiant — tarmoq, buyurtma va taomni yetkazadi.

Serverlar odatda kecha-kunduz to'xtovsiz ishlaydi va **ma'lumot markazlari** (data center) deb ataladigan katta binolarda turadi.

## IP manzil — kompyuterning "uy manzili"

Pochta xatini yetkazish uchun uy manzili kerak. Internetda ham har bir qurilmaning manzili bor. U **IP manzil** deyiladi.

IP manzil sonlardan iborat, masalan:

```text
142.250.185.78
```

Ma'lumot internetda kichik bo'laklarga — **paketlar**ga bo'lib yuboriladi. Har bir paketda qayerdan va qayerga ketayotgani yozilgan bo'ladi, xuddi konvertdagi manzildek.

## Domen va DNS — internetning "telefon kitobi"

Sonlarni eslab qolish qiyin. Shuning uchun saytlarga **domen** deb ataladigan qulay nomlar beriladi: `google.com`, `wikipedia.org`, `neuro-vortex-edu.vercel.app`.

Lekin kompyuterlar o'zaro IP manzillar orqali gaplashadi. Nomni IP manzilga aylantirish uchun **DNS** (Domain Name System) ishlatiladi. U telefon kitobi kabi ishlaydi: siz ismni bilasiz, kitob raqamni topib beradi.

## URL — sahifaning to'liq manzili

Brauzerning manzil qatoriga yoziladigan matn **URL** deyiladi:

```text
https://www.example.com/darslar/internet
└─┬─┘   └──────┬──────┘ └───────┬──────┘
protokol     domen         sahifa yo'li
```

- **https** — ma'lumot qanday qoida (protokol) bilan uzatilishi. `s` harfi **xavfsiz** (secure) degani: ma'lumot shifrlangan holda uzatiladi.
- **domen** — sayt nomi.
- **yo'l** — sayt ichidagi aniq sahifa.

## Sayt ochilganda nima bo'ladi?

Brauzerga `example.com` deb yozib, Enter bossangiz:

1. **Brauzer DNS dan so'raydi:** "example.com ning IP manzili qanday?"
2. **DNS javob beradi:** "Mana bu manzil".
3. **Brauzer serverga so'rov yuboradi:** "Bosh sahifani yubor".
4. **Server javob beradi:** sahifaning matni, rasmlari va boshqa fayllarini yuboradi.
5. **Brauzer sahifani chizadi:** siz ekranda tayyor saytni ko'rasiz.

Bularning hammasi odatda **bir soniyadan kamroq** vaqtda bo'ladi.

## Internet va Web — bir narsami?

Yo'q:

- **Internet** — kompyuterlarni bog'laydigan tarmoq, ya'ni "yo'llar".
- **Web (World Wide Web)** — internet orqali ochiladigan saytlar va sahifalar, ya'ni yo'llar bo'ylab yuradigan "mashinalardan" biri.

Internet orqali saytlardan tashqari elektron pochta, messenjerlar, onlayn o'yinlar va video qo'ng'iroqlar ham ishlaydi.

## Xavfsizlik bo'yicha uchta oddiy qoida

1. Parol yoki karta ma'lumotini kiritishdan oldin manzil `https://` bilan boshlanishini va domen to'g'ri yozilganini tekshiring.
2. Notanish havolalarni bosmang, ayniqsa "sovrin yutdingiz" kabi xabarlarda.
3. Hech kimga parolingizni va SMS orqali kelgan kodni aytmang.

## Xulosa

- Internet — dunyo bo'ylab tarmoqlarni bog'lagan ulkan tarmoq.
- Mijoz so'rov yuboradi, server javob beradi.
- IP manzil — qurilmaning manzili, DNS esa sayt nomini IP manzilga aylantiradi.
- URL — sahifaning to'liq manzili, `https` — xavfsiz ulanish.

<!-- exercises -->
1. Uyingizdagi internetga ulangan qurilmalarni sanab chiqing. Ular qanday ulangan: Wi-Fi orqalimi yoki kabel orqalimi?
2. Restoran o'xshatishidagi mijoz, oshxona va ofitsiant internetda nimalarga mos kelishini o'z so'zlaringiz bilan tushuntiring.
3. Ushbu sahifaning URL manzilini ko'ring va undagi protokol, domen va yo'lni ajrating.
4. Sayt ochilish jarayonini 5 qadamda do'stingizga yoki oila a'zongizga tushuntirib bering.
