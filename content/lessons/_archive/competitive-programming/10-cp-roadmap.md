---json
{
  "status": "draft",
  "id": "cp-platforms-roadmap",
  "module": "cpe-platforms",
  "title": "Sport dasturlash platformalari va o'rganish yo'l xaritasi",
  "summary": "Sport dasturlashni qayerdan boshlash kerak? Codeforces, AtCoder, LeetCode, CSES — ularning farqi nimada? ICPC va IOI qanday olimpiadalar? Bu dars platformalar, musobaqa formatlari va reyting tizimlari bilan tanishtirib, bosqichma-bosqich amaliy yo'l xaritasini beradi.",
  "objectives": [
    "Asosiy platformalar va ularning maqsadini farqlash",
    "ICPC va IOI olimpiadalarini bilish",
    "Online judge hukmlarini (AC, WA, TLE …) tushunish",
    "O'zingiz uchun realistik o'rganish rejasini tuzish"
  ],
  "tags": ["competitive programming", "codeforces", "atcoder", "leetcode", "icpc", "ioi", "roadmap"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "Codeforces", "url": "https://codeforces.com/" },
    { "title": "AtCoder", "url": "https://atcoder.jp/" },
    { "title": "CSES Problem Set", "url": "https://cses.fi/problemset/" },
    { "title": "USACO Guide", "url": "https://usaco.guide/" }
  ],
  "references": [
    { "title": "ICPC — rasmiy sayt", "url": "https://icpc.global/" },
    { "title": "IOI — rasmiy sayt", "url": "https://ioinformatics.org/" },
    { "title": "LeetCode", "url": "https://leetcode.com/" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "IOI kimlar uchun mo'ljallangan?", "options": ["Universitet talabalari jamoalari uchun", "Maktab o'quvchilari uchun", "Professional dasturchilar uchun", "Faqat o'qituvchilar uchun"], "correctIndex": 1, "explanation": "IOI — maktab o'quvchilari uchun Xalqaro informatika olimpiadasi. ICPC esa universitet talabalari jamoalari uchun." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Online judge'da \"TLE\" nimani anglatadi?", "options": ["Noto'g'ri javob", "Vaqt chegarasidan oshib ketdi", "Kompilyatsiya xatosi", "Xotira chegarasidan oshdi"], "correctIndex": 1, "explanation": "TLE — Time Limit Exceeded: dastur belgilangan vaqtda tugamadi. Odatda samaraliroq algoritm kerak." },
      { "id": "q3", "type": "true_false", "prompt": "Musobaqadan keyin editorial (rasmiy yechim tahlili)ni o'qish o'rganishning muhim qismi.", "correctIndex": 0, "explanation": "Yecha olmagan masalalaringizni editorial bilan tahlil qilish — eng tez o'sish usullaridan biri." }
    ]
  }
}
---
## Ta'rif

**Sport (competitive) dasturlash** — algoritmik masalalarni cheklangan vaqtda to'g'ri va samarali yechish bo'yicha musobaqa. Yechimlar **online judge** — avtomatik tekshiruvchi tizim tomonidan yashirin testlarda tekshiriladi.

## Asosiy platformalar

| Platforma | Nima uchun yaxshi | Kim uchun |
| --- | --- | --- |
| [Codeforces](https://codeforces.com/) | Muntazam reytingli raundlar, katta hamjamiyat, editoriallar | Boshlang'ichdan yuqorigacha |
| [AtCoder](https://atcoder.jp/) | Sifatli, aniq shartli masalalar; ABC raundlari boshlovchilarga qulay | Boshlang'ich va o'rta |
| [CSES Problem Set](https://cses.fi/problemset/) | Mavzular bo'yicha tartiblangan klassik masalalar | Mavzularni tizimli o'rganish |
| [LeetCode](https://leetcode.com/) | Texnik intervyu uslubidagi masalalar | Ishga tayyorgarlik |
| [USACO Guide](https://usaco.guide/) | Bepul tuzilgan o'quv dasturi va izohlar | Maktab o'quvchilari |

## Olimpiadalar

- **IOI (International Olympiad in Informatics)** — maktab o'quvchilari uchun xalqaro olimpiada. Ishtirokchilar odatda milliy tanlovlar orqali saralanadi.
- **ICPC (International Collegiate Programming Contest)** — universitet talabalari uchun jamoaviy musobaqa: uch kishilik jamoa bitta kompyuterda ishlaydi.

Tanlov tartibi va muddatlarini har doim rasmiy saytlar va milliy tashkilotchilardan tekshiring.

## Online judge hukmlari

| Hukm | Ma'nosi | Odatiy sabab |
| --- | --- | --- |
| **AC** — Accepted | Barcha testlar o'tdi ✅ | — |
| **WA** — Wrong Answer | Noto'g'ri javob | Mantiqiy xato, chegaraviy holat |
| **TLE** — Time Limit Exceeded | Vaqt yetmadi | Sekin algoritm, sekin kirish/chiqish |
| **MLE** — Memory Limit Exceeded | Xotira yetmadi | Juda katta massivlar |
| **RE** — Runtime Error | Dastur yiqildi | Massiv chegarasidan chiqish, nolga bo'lish |
| **CE** — Compilation Error | Kompilyatsiya xatosi | Sintaksis, noto'g'ri til tanlangan |

## Musobaqa formatlari va reyting

- **Individual raundlar** (Codeforces, AtCoder): odatda 2–3 soat, bir nechta masala, qiyinlik o'sib boradi.
- **Jarima tizimi:** ko'p platformalarda noto'g'ri urinishlar va vaqt natijaga ta'sir qiladi — aniq qoidalar platformaga bog'liq.
- **Reyting:** har bir reytingli musobaqadan keyin natijangizga qarab o'zgaradi. Reyting — o'sishni o'lchash vositasi, maqsad emas.

## Amaliy yo'l xaritasi

| Bosqich | Mavzular | Amaliyot |
| --- | --- | --- |
| **1. Asoslar** (1–2 oy) | Bitta til (C++ yoki Python), kirish/chiqish, shart, sikl, massiv, satr | CSES Introductory, AtCoder ABC ning A–B masalalari |
| **2. Asosiy algoritmlar** (2–3 oy) | Saralash, binary search, prefix sum, two pointers, greedy, Big O | Codeforces Div. 3/4, AtCoder ABC C masalalari |
| **3. O'rta daraja** (3–6 oy) | Rekursiya, DP asoslari, BFS/DFS, sonlar nazariyasi | CSES DP va Graph bo'limlari, AtCoder Educational DP |
| **4. Chuqurlashish** | Dijkstra, DSU, segment tree, murakkab DP | Div. 2 raundlari, virtual musobaqalar |

### Kundalik odatlar

1. **Har kuni oz-ozdan** — bir kunda 10 ta emas, har kuni 1–2 ta masala.
2. **Darajangizdan biroz qiyinroq masalalar** tanlang.
3. **30–45 daqiqa** urinib ko'ring, keyin editorialni o'qing va masalani **o'zingiz qaytadan yozing**.
4. **Xatolar daftari** yuriting: qaysi g'oyani bilmagansiz?
5. **Musobaqalarda muntazam qatnashing** — bosim ostida ishlash ham ko'nikma.

## Mualliflik huquqi haqida

Platformalardagi masala shartlari ularning mualliflariga tegishli. Ularni ko'chirib tarqatmang — havolasini ulashing. NeuroVortex darslaridagi mashqlar original holda yozilgan.

## Keng tarqalgan xatolar

1. Faqat oson masalalarni yechib, "comfort zone" da qolish.
2. Editorialni darhol o'qish — avval o'zingiz o'ylang.
3. Reytingga haddan tashqari e'tibor berish.
4. Bir vaqtda ko'p tilni o'rganishga urinish.

## Xulosa

Boshlash uchun bitta til, bitta asosiy platforma va muntazam reja yetarli. CSES mavzularni tizimli o'rgatadi, Codeforces va AtCoder musobaqa tajribasini beradi. Eng muhimi — izchillik va har bir yechilmagan masaladan saboq olish.

<!-- exercises -->
1. Codeforces va AtCoder'da hisob oching va profilingizni sozlang.
2. CSES Introductory Problems bo'limidan dastlabki 5 ta masalani yeching.
3. Keyingi bir hafta ichidagi bitta AtCoder ABC yoki Codeforces Div. 3/4 raundida qatnashing. Natijangizni va yecha olmagan masalalar editorialini tahlil qiling.
4. Yuqoridagi jadval asosida o'zingiz uchun 3 oylik haftalik reja tuzing.
