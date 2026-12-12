---json
{
  "status": "draft",
  "id": "what-is-an-algorithm",
  "module": "at-basics",
  "title": "Algoritm nima: masalani tahlil qilish va psevdokod",
  "summary": "Dastur yozishdan oldin yechimni boshda aniq tasavvur qilish kerak. Algoritm — masalani yechish uchun aniq, tartiblangan qadamlar ketma-ketligi. Bu darsda algoritmning xususiyatlarini, masalani tahlil qilish usulini va yechimni psevdokodda yozishni o'rganasiz.",
  "objectives": [
    "Algoritmni ta'riflash va uning asosiy xususiyatlarini sanash",
    "Masalani kirish, chiqish va cheklovlarga ajratish",
    "Yechimni psevdokodda yozish",
    "Brute force yechimni tuzish va uni yaxshilash g'oyasini tushunish"
  ],
  "tags": ["algorithm", "pseudocode", "problem analysis", "brute force", "beginner"],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "CS50 — Algorithms ma'ruzasi", "url": "https://cs50.harvard.edu/x/" },
    { "title": "CSES Problem Set — Introductory Problems", "url": "https://cses.fi/problemset/" }
  ],
  "references": [
    { "title": "Competitive Programmer's Handbook, 1–2-boblar", "url": "https://cses.fi/book/book.pdf" },
    { "title": "MIT OpenCourseWare 6.006 Introduction to Algorithms", "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Quyidagilardan qaysi biri algoritmning majburiy xususiyati?", "options": ["Faqat Python'da yozilishi", "Chekli sondagi qadamda tugashi", "Grafik interfeysga ega bo'lishi", "Tasodifiy natija berishi"], "correctIndex": 1, "explanation": "Algoritm cheklilik xususiyatiga ega: u chekli sondagi qadamdan keyin to'xtashi kerak." },
      { "id": "q2", "type": "true_false", "prompt": "Psevdokod — kompyuter to'g'ridan-to'g'ri bajaradigan dasturlash tili.", "correctIndex": 1, "explanation": "Psevdokod — odamlar uchun yozilgan, tilga bog'liq bo'lmagan yechim tavsifi. Uni kompyuter bajarmaydi." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Brute force (to'liq tanlash) yondashuvi nimani anglatadi?", "options": ["Barcha mumkin bo'lgan variantlarni tekshirish", "Har doim eng tez yechim", "Faqat rekursiya ishlatish", "Kodni qisqartirish"], "correctIndex": 0, "explanation": "Brute force barcha variantlarni ko'rib chiqadi. U oddiy va ishonchli, lekin ko'pincha sekin." }
    ]
  }
}
---
## Ta'rif

**Algoritm** — biror masalani yechish uchun bajariladigan **aniq, tartiblangan va chekli** qadamlar ketma-ketligi.

Kundalik misol — choy damlash: suvni qaynatish → choynakni chayish → choy solish → qaynoq suv quyish → 5 daqiqa kutish. Har bir qadam aniq, tartibi muhim va jarayon tugaydi.

## Algoritmning xususiyatlari

| Xususiyat | Ma'nosi |
| --- | --- |
| **Aniqlik** | Har bir qadam bir xil tushuniladi, noaniqlik yo'q |
| **Cheklilik** | Chekli sondagi qadamdan keyin tugaydi |
| **Kirish** | Nol yoki undan ko'p kirish ma'lumoti oladi |
| **Chiqish** | Kamida bitta natija beradi |
| **Samaradorlik** | Har bir qadam amalda bajarilishi mumkin |

## Masalani tahlil qilish: 4 savol

Kod yozishdan oldin quyidagilarga javob bering:

1. **Kirish nima?** Qanday ma'lumot beriladi va qanday formatda?
2. **Chiqish nima?** Aynan nimani chiqarish kerak?
3. **Cheklovlar qanday?** Masalan, `n ≤ 10⁵`, sonlar `|aᵢ| ≤ 10⁹`. Bu qaysi yechim yetarli ekanini ko'rsatadi.
4. **Chegaraviy holatlar:** n = 1? Barcha sonlar bir xil? Manfiy sonlar?

### Misol masala

> `n` ta butun son berilgan. Ular orasidan **eng katta ikkinchi** turli qiymatni toping. Agar bunday qiymat yo'q bo'lsa, `-1` chiqaring.

- **Kirish:** n va n ta son.
- **Chiqish:** bitta son.
- **Chegaraviy holatlar:** barcha sonlar teng → `-1`; n = 1 → `-1`.

## Psevdokod

Psevdokod — yechimni oddiy, tilga bog'liq bo'lmagan ko'rinishda yozish:

```text
BIRINCHI ← −∞
IKKINCHI ← −∞
har bir x uchun ro'yxatda:
    agar x > BIRINCHI bo'lsa:
        IKKINCHI ← BIRINCHI
        BIRINCHI ← x
    aks holda agar BIRINCHI > x > IKKINCHI bo'lsa:
        IKKINCHI ← x
agar IKKINCHI = −∞ bo'lsa: chiqar −1
aks holda: chiqar IKKINCHI
```

Endi uni istalgan tilga o'tkazish oson:

```python
def ikkinchi_max(a):
    b1 = b2 = float("-inf")
    for x in a:
        if x > b1:
            b2, b1 = b1, x
        elif b1 > x > b2:
            b2 = x
    return -1 if b2 == float("-inf") else b2

print(ikkinchi_max([5, 1, 5, 3]))  # 3
print(ikkinchi_max([7, 7]))        # -1
```

## Brute force va optimallashtirish

**Brute force** — barcha variantlarni tekshirish. Masalan, yuqoridagi masalani har bir element uchun "undan katta nechta turli son bor?" deb tekshirib yechish mumkin — bu O(n²). Psevdokoddagi yechim esa massivni bir marta aylanadi — O(n).

Yaxshi strategiya:
1. Avval **to'g'ri** brute force yechim yozing.
2. Uni kichik testlarda tekshiring.
3. So'ng **tezroq** yechim yozing va ikkalasining javoblarini tasodifiy testlarda solishtiring (stress testing).

## Keng tarqalgan xatolar

1. Masalani to'liq o'qimasdan kod yozishni boshlash.
2. Chegaraviy holatlarni (bo'sh ro'yxat, bitta element, bir xil qiymatlar) tekshirmaslik.
3. Cheklovlarga qaramasdan sekin yechim yozish.
4. Psevdokodni o'tkazib yuborib, birdaniga murakkab kod yozish.

## Xulosa

Algoritm — aniq, chekli va tartiblangan qadamlar. Yaxshi yechim tahlildan boshlanadi: kirish, chiqish, cheklovlar va chegaraviy holatlar. Psevdokod fikrni tartibga soladi, brute force esa to'g'rilikni tekshirish uchun ishonchli poydevor.

<!-- exercises -->
1. Choy damlash algoritmini 8–10 qadamda, iloji boricha aniq yozing. Qaysi qadamlarning tartibi muhim?
2. Massivdagi juft sonlar yig'indisini topish uchun psevdokod yozing, so'ng uni Python yoki C++ ga o'tkazing.
3. Berilgan so'z palindrom ekanini (oldindan va orqadan bir xil o'qilishini) tekshiradigan algoritmni psevdokodda yozing.
4. "Eng katta ikkinchi qiymat" masalasi uchun O(n²) brute force yozing va uni darsdagi O(n) yechim bilan 100 ta tasodifiy massivda solishtiring.
