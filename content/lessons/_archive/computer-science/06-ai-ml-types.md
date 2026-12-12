---json
{
  "status": "draft",
  "id": "ai-and-ml-types",
  "module": "ai-intro",
  "title": "Sun'iy intellekt va mashinali o'qitish turlari",
  "summary": "Sun'iy intellekt (SI), mashinali o'qitish, chuqur o'qitish — bu atamalar ko'p ishlatiladi, lekin ko'pincha aralashtiriladi. Bu darsda ularning o'zaro bog'liqligini hamda mashinali o'qitishning uch asosiy turini — supervised, unsupervised va reinforcement learning — oddiy misollar bilan o'rganasiz.",
  "objectives": [
    "SI, mashinali o'qitish va chuqur o'qitish farqini tushuntirish",
    "Supervised, unsupervised va reinforcement learning ni farqlash",
    "Har bir tur uchun real misol keltirish",
    "SI tizimlarining cheklovlari haqida tanqidiy fikrlash"
  ],
  "tags": ["artificial intelligence", "machine learning", "supervised", "unsupervised", "reinforcement learning"],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "Google — Machine Learning Crash Course (bepul)", "url": "https://developers.google.com/machine-learning/crash-course" },
    { "title": "Elements of AI (bepul onlayn kurs)", "url": "https://www.elementsofai.com/" }
  ],
  "references": [
    { "title": "Google Developers — Machine Learning Crash Course", "url": "https://developers.google.com/machine-learning/crash-course" },
    { "title": "scikit-learn — User Guide (supervised va unsupervised learning)", "url": "https://scikit-learn.org/stable/user_guide.html" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Elektron pochtani \"spam\" yoki \"spam emas\" deb tasniflash uchun yorliqli misollar bilan o'qitilgan model qaysi turga kiradi?", "options": ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "Hech qaysi"], "correctIndex": 0, "explanation": "Har bir misolning to'g'ri javobi (yorlig'i) berilgan — bu supervised learning." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Mijozlarni oldindan berilgan toifalarsiz, xarid odatlariga ko'ra guruhlarga ajratish qaysi tur?", "options": ["Supervised", "Unsupervised", "Reinforcement", "Rule-based"], "correctIndex": 1, "explanation": "Yorliqlar yo'q, model o'zi o'xshash guruhlarni (klasterlarni) topadi." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Reinforcement learning'da agent nimadan o'rganadi?", "options": ["Yorliqli ma'lumotlardan", "Atrof-muhitdan oladigan mukofot va jazodan", "Faqat qoidalardan", "Tasodifan"], "correctIndex": 1, "explanation": "Agent harakat qiladi, mukofot yoki jarima oladi va jami mukofotni oshirishga intiladi." },
      { "id": "q4", "type": "true_false", "prompt": "Har qanday mashinali o'qitish chuqur o'qitish (deep learning) hisoblanadi.", "correctIndex": 1, "explanation": "Aksincha: chuqur o'qitish mashinali o'qitishning bir qismi. Masalan, qaror daraxtlari ham ML, lekin deep learning emas." }
    ]
  }
}
---
## Ta'rif

- **Sun'iy intellekt (Artificial Intelligence, AI)** — odatda inson aqlini talab qiladigan vazifalarni (tushunish, rejalashtirish, qaror qabul qilish, tilni qayta ishlash) bajaruvchi kompyuter tizimlarini yaratish sohasi.
- **Mashinali o'qitish (Machine Learning, ML)** — SI ning bir yo'nalishi: tizim har bir qoidani dasturchi yozib bermasdan, **ma'lumotlardan qonuniyatlarni o'rganadi**.
- **Chuqur o'qitish (Deep Learning)** — ML ning ko'p qatlamli **neyron tarmoqlar**dan foydalanadigan qismi.

```text
┌──────────────── Sun'iy intellekt ────────────────┐
│   ┌────────── Mashinali o'qitish ──────────┐      │
│   │      ┌──── Chuqur o'qitish ────┐       │      │
│   │      │  neyron tarmoqlar, LLM  │       │      │
│   │      └─────────────────────────┘       │      │
│   └────────────────────────────────────────┘      │
└───────────────────────────────────────────────────┘
```

## Oddiy dasturlash va mashinali o'qitish

| Oddiy dasturlash | Mashinali o'qitish |
| --- | --- |
| Qoidalar + ma'lumot → **javob** | Ma'lumot + javoblar → **qoidalar (model)** |
| "Agar xatda 'yutuq' so'zi bo'lsa — spam" | Minglab spam va oddiy xatlardan model o'zi belgilarni topadi |

## Mashinali o'qitishning uch turi

### 1. Supervised learning (o'qituvchili o'qitish)
Har bir misol bilan **to'g'ri javob (yorliq, label)** beriladi.

- **Klassifikatsiya** — toifani bashorat qilish: spam / spam emas, rasmda mushuk bormi?
- **Regressiya** — sonni bashorat qilish: uy narxi, ertangi harorat.

### 2. Unsupervised learning (o'qituvchisiz o'qitish)
Yorliqlar **yo'q**. Model ma'lumotdagi tuzilmani o'zi topadi.

- **Klasterlash** — o'xshash mijozlarni guruhlash.
- **O'lchamni kamaytirish** — ko'p belgili ma'lumotni soddalashtirish.

### 3. Reinforcement learning (mustahkamlovchi o'qitish)
**Agent** muhitda harakat qiladi, har bir harakat uchun **mukofot** yoki **jarima** oladi va uzoq muddatda jami mukofotni oshirishni o'rganadi.

- O'yin o'ynashni o'rganuvchi dasturlar.
- Robot harakatini boshqarish.

| | Supervised | Unsupervised | Reinforcement |
| --- | --- | --- | --- |
| Ma'lumot | Yorliqli | Yorliqsiz | Muhit bilan o'zaro ta'sir |
| Maqsad | Javobni bashorat qilish | Tuzilmani topish | Mukofotni oshirish |
| Misol | Spam filtri | Mijozlar segmentatsiyasi | O'yin agenti |

## Neyron tarmoqlar va LLM — qisqacha

**Neyron tarmoq** — ko'plab oddiy hisoblash birliklaridan (neyronlardan) iborat qatlamlar. Har bir bog'lanishning **og'irligi** bor va o'qitish jarayonida bu og'irliklar xatoni kamaytiradigan qilib sozlanadi.

**Katta til modellari (LLM)** — juda katta matn to'plamlarida o'qitilgan, matndagi keyingi qismni bashorat qilishga asoslangan neyron tarmoqlar. Ular matn yozish, tarjima qilish va savollarga javob berishda ishlatiladi.

## Tanqidiy fikrlash: SI ning cheklovlari

1. **Ma'lumot sifati.** Model o'rgangan ma'lumot qanday bo'lsa, xatolari ham shunday bo'ladi.
2. **Xolislik (bias).** Ma'lumotdagi noto'g'ri munosabatlar modelga o'tishi mumkin.
3. **Xatolar.** Til modellari ishonchli ohangda noto'g'ri ma'lumot berishi mumkin — muhim faktlarni tekshiring.
4. **Maxfiylik.** Shaxsiy ma'lumotlarni SI xizmatlariga kiritishdan oldin o'ylang.

## Keng tarqalgan xatolar (tushunchalarda)

1. SI, ML va deep learning ni bir narsa deb o'ylash.
2. "Model o'zi hamma narsani biladi" deb hisoblash — u faqat o'rgangan ma'lumotdan qonuniyat chiqaradi.
3. Klasterlashni klassifikatsiya bilan aralashtirish (yorliq bor-yo'qligi farqi).

## Xulosa

SI — keng soha, ML — ma'lumotdan o'rganadigan qismi, deep learning — neyron tarmoqlarga asoslangan qismi. ML ning uch asosiy turi bor: supervised (yorliqli), unsupervised (yorliqsiz) va reinforcement (mukofot orqali). SI natijalariga doimo tanqidiy yondashing.

<!-- exercises -->
1. Har bir vazifani supervised, unsupervised yoki reinforcement turiga ajrating: (a) rasmdagi raqamni tanish, (b) yangiliklarni mavzular bo'yicha avtomatik guruhlash, (c) shaxmat o'ynashni o'rganish, (d) kvartira narxini bashorat qilish.
2. Kundalik hayotingizda SI ishlatiladigan 5 ta joyni toping va qaysi turga kirishini taxmin qiling.
3. Spam filtri uchun qanday ma'lumot va qanday yorliqlar kerak bo'lishini yozing. Qanday xolislik muammosi paydo bo'lishi mumkin?
