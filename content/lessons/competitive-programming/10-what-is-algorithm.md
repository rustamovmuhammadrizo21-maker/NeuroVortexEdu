---json
{
  "id": "at-what-is-algorithm",
  "module": "at-basics",
  "title": "Algoritm nima?",
  "summary": "Har kuni choy damlaganda ham algoritm bajarasiz. Algoritm nima ekanini, bu so'z al-Xorazmiy nomidan qanday kelib chiqqanini, yaxshi algoritmning to'rt xossasini, eng katta sonni topish algoritmini va competitive programmingda tez algoritm nega muhimligini o'rganasiz.",
  "objectives": [
    "Algoritmni ta'riflash va kundalik hayotdan misol keltirish",
    "Algoritmning kirish va chiqishini ajrata olish",
    "Yaxshi algoritmning to'rt xossasini sanash",
    "Eng katta sonni topish algoritmini qadamma-qadam bajarish va Python'da yozish",
    "Bir masalani turli algoritmlar bilan yechish va ularning tezligini taqqoslash"
  ],
  "tags": ["boshlang'ich", "algoritm", "al-Xorazmiy", "psevdokod", "tezlik"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=2Nu_PHeaMt8",
  "resources": [
    { "title": "OnlineGDB — onlayn muharrir", "url": "https://www.onlinegdb.com/" },
    { "title": "CS50 — Algorithms ma'ruzasi", "url": "https://cs50.harvard.edu/x/" }
  ],
  "references": [
    { "title": "Britannica — al-Khwārizmī", "url": "https://www.britannica.com/biography/al-Khwarizmi" },
    { "title": "Britannica — Algorithm", "url": "https://www.britannica.com/science/algorithm" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Algoritm nima?", "options": ["Kompyuterning bir qismi", "Masalani yechish uchun aniq va ketma-ket bajariladigan qadamlar", "Faqat Python'dagi buyruq", "Dasturlash tili"], "correctIndex": 1, "explanation": "Algoritm — natijaga olib boradigan aniq, tartiblangan qadamlar to'plami. U dasturlash tiliga bog'liq emas." },
      { "id": "q2", "type": "multiple_choice", "prompt": "\"Algoritm\" so'zi kimning nomidan kelib chiqqan?", "options": ["Abu Ali ibn Sino", "Mirzo Ulug'bek", "Muhammad al-Xorazmiy", "Abu Rayhon Beruniy"], "correctIndex": 2, "explanation": "IX asrda yashagan olim Muhammad al-Xorazmiyning ismi lotinchada \"Algoritmi\" deb yozilgan va shundan \"algoritm\" so'zi tarqalgan." },
      { "id": "q3", "type": "true_false", "prompt": "Algoritm qadamlarining tartibini o'zgartirsak ham natija doim bir xil bo'ladi.", "correctIndex": 1, "explanation": "Noto'g'ri. Choyni piyolaga quyishni suvni qaynatishdan oldin bajarsak, natija chiqmaydi. Qadamlar tartibi muhim." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Algoritm albatta tugashi kerak. Bu qaysi xossa?", "options": ["Aniqlik", "Ketma-ketlik", "Cheklilik", "Natijaviylik"], "correctIndex": 2, "explanation": "Cheklilik — algoritm cheksiz davom etmasligi, chekli qadamdan keyin to'xtashi kerak." },
      { "id": "q5", "type": "multiple_choice", "prompt": "3, 8, 2, 9, 5 sonlari uchun eng katta sonni topish algoritmida \"eng katta\" qiymat necha marta yangilanadi (birinchi sonni eslab qolishni hisoblamaganda)?", "options": ["1", "2", "3", "4"], "correctIndex": 1, "explanation": "3 ni eslab qolamiz. 8 > 3 — yangilaymiz (1). 2 kichik. 9 > 8 — yangilaymiz (2). 5 kichik. Jami 2 marta." },
      { "id": "q6", "type": "short_answer", "prompt": "1 dan 100 gacha sonlar yig'indisi n·(n+1)/2 formulasi bo'yicha nechaga teng?", "acceptedAnswers": ["5050"], "explanation": "100 · 101 / 2 = 5050." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Algoritmda \"kirish\" nima?", "options": ["Dasturdagi xato", "Birinchi yozilgan izoh", "Boshlang'ich ma'lumot", "Oxirgi natija"], "correctIndex": 2, "explanation": "Kirish algoritmga beriladigan boshlang'ich ma'lumot, chiqish esa natija." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Qaysi ko'rsatma algoritm qadami sifatida yetarlicha aniq?", "options": ["Ozroq kuting", "Yetarlicha aralashtiring", "Suvga biroz tuz soling", "Suvga 1 choy qoshiq tuz soling"], "correctIndex": 3, "explanation": "Aniqlik xossasi: qadam ikki xil tushunilmasligi kerak. \"Biroz\", \"ozroq\" aniq emas." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2, 9, 5]\nmx = a[0]\nfor x in a:\n    if x > mx:\n        mx = x\nprint(mx)", "options": ["3", "5", "27", "9"], "correctIndex": 3, "explanation": "Kod eng katta sonni topadi: 3, keyin 8, keyin 9." },
      { "id": "q10", "type": "true_false", "prompt": "Bitta masalani turli algoritmlar bilan yechish mumkin va ularning tezligi har xil bo'lishi mumkin.", "correctIndex": 0, "explanation": "Masalan, 1 dan n gacha yig'indini sikl bilan ham, formula bilan ham topish mumkin, formula ancha tez." },
      { "id": "q11", "type": "multiple_choice", "prompt": "Nega `n * (n + 1) // 2` formulasi katta n uchun sikldan yaxshiroq?", "options": ["Kamroq harf yoziladi", "Faqat juft n uchun ishlaydi", "Natijasi aniqroq chiqadi", "Amallar soni n ga bog'liq emas"], "correctIndex": 3, "explanation": "Sikl n ta qo'shish bajaradi, formula esa doim bir nechta amal." },
      { "id": "q12", "type": "short_answer", "prompt": "1 dan 10 gacha sonlar yig'indisi n·(n+1)/2 formulasi bo'yicha nechaga teng?", "acceptedAnswers": ["55"], "explanation": "10 · 11 / 2 = 55." }
    ]
  }
}
---
## Har kuni bajaradigan algoritmingiz

Ertalab choy damlaysizmi? Demak, siz algoritm bajarasiz:

1. Suvni qaynatamiz.
2. Choynakka choy solamiz.
3. Ustiga qaynoq suv quyamiz.
4. Besh daqiqa kutamiz.
5. Piyolaga quyamiz.

**Algoritm** — biror masalani yechish uchun **aniq** va **ketma-ket** bajariladigan qadamlar to'plami.

## So'zning tarixi

"Algoritm" so'zi yurtdoshimiz — IX asrda yashagan buyuk olim **Muhammad ibn Muso al-Xorazmiy** nomidan kelib chiqqan. Uning hisob-kitob haqidagi asari lotin tiliga tarjima qilinganda muallif ismi **"Algoritmi"** deb yozilgan. Vaqt o'tib bu so'z aniq qoidalar asosida hisoblash usulini anglatadigan bo'ldi va bugun butun dunyoda **algorithm / algoritm** deb ishlatiladi.

## Tartib nega muhim?

Choy misolida 5-qadamni birinchi bajarsak-chi? Choynak hali bo'sh — piyolaga hech narsa quyilmaydi. Demak, algoritmda nafaqat **qadamlar**, balki ularning **tartibi** ham muhim.

## Kirish va chiqish

Har qanday algoritm quyidagicha ishlaydi:

```
Kirish  →  Algoritm  →  Chiqish
```

- **Kirish** — boshlang'ich ma'lumot (masalan, sonlar ro'yxati);
- **Chiqish** — natija (masalan, eng katta son).

Masala shartini o'qiganda birinchi navbatda shuni aniqlang: menga **nima beriladi** va **nima topishim** kerak?

## Yaxshi algoritmning 4 xossasi

| Xossa | Ma'nosi |
| --- | --- |
| **Aniqlik** | har bir qadam tushunarli, ikki xil talqin qilinmaydi |
| **Ketma-ketlik** | qadamlar belgilangan tartibda bajariladi |
| **Cheklilik** | algoritm chekli qadamdan keyin albatta tugaydi |
| **Natijaviylik** | oxirida aniq javob olinadi |

"Biroz tuz qo'shing" — aniq emas. "1 choy qoshiq tuz qo'shing" — aniq.

## Kompyuter misoli: eng katta sonni topish

Sonlar berilgan: **3, 8, 2, 9, 5**. Eng kattasini qanday topamiz?

**Algoritm (psevdokod):**

1. Birinchi sonni "eng katta" deb eslab qolamiz.
2. Qolgan har bir son uchun: agar u eslab qolganimizdan katta bo'lsa — yangisini eslab qolamiz.
3. Oxirida eslab qolingan son — javob.

Qadamma-qadam:

| Son | Taqqoslash | Eng katta |
| --- | --- | --- |
| 3 | birinchi son | 3 |
| 8 | 8 > 3 — yangilaymiz | 8 |
| 2 | 2 < 8 — o'tkazamiz | 8 |
| 9 | 9 > 8 — yangilaymiz | 9 |
| 5 | 5 < 9 — o'tkazamiz | 9 |

Javob: **9**.

### Python'da

```python
a = [3, 8, 2, 9, 5]
mx = a[0]
for x in a:
    if x > mx:
        mx = x
print(mx)
```

Psevdokoddagi har bir qadam kodda bitta-ikkita qatorga aylandi. Avval algoritmni so'z bilan aniq tuzib olsangiz, kod yozish ancha osonlashadi.

## Tezlik nega muhim?

Bitta masalani bir necha xil algoritm bilan yechish mumkin — lekin ularning tezligi har xil.

**Masala:** 1 dan n gacha sonlar yig'indisini toping.

**1-usul — bitta-bittalab qo'shish:**

```python
s = 0
for i in range(1, n + 1):
    s += i
```

Bu n ta qo'shish amali. n = 1 000 000 000 bo'lsa, milliard amal — Python'da bu bir necha daqiqa davom etadi.

**2-usul — formula:**

```python
s = n * (n + 1) // 2
```

Bitta ifoda — natija **bir zumda**. n = 100 uchun: 100 · 101 / 2 = **5050**.

Competitive programmingda har bir masalaning **vaqt chegarasi** bor (ko'pincha 1 soniya). Shuning uchun to'g'ri javob beradigan algoritmning o'zi yetmaydi — u **yetarlicha tez** ham bo'lishi kerak. Javobni bermay vaqt tugasa, natija **TLE** (Time Limit Exceeded) bo'ladi.

## Xulosa

- Algoritm — natijaga olib boradigan aniq qadamlar ketma-ketligi.
- So'z al-Xorazmiy nomidan kelib chiqqan.
- Qadamlar tartibi muhim; yaxshi algoritm aniq, ketma-ket, chekli va natijali bo'ladi.
- Kod yozishdan oldin algoritmni so'z bilan (psevdokodda) tuzib oling.
- Bir masalaning turli yechimlari bor — tezrog'ini izlang.

<!-- exercises -->
1. Kundalik hayotingizdan bitta jarayonni (masalan, maktabga borish, tuxum qovurish) 5–7 qadamli algoritm qilib yozing. Har bir qadam aniqmi?
2. Sonlar ro'yxatining **eng kichigini** topish algoritmini psevdokodda yozing, so'ng Python'da amalga oshiring.
3. n ta son berilgan. Ularning nechtasi musbat ekanini topadigan algoritmni avval so'z bilan, keyin kodda yozing.
4. 1 dan n gacha sonlar yig'indisini ikkala usulda hisoblang va n = 10, 100, 1000 uchun natijalar bir xil chiqishini tekshiring.
5. O'ylab ko'ring: 1 dan n gacha **juft** sonlar yig'indisini sikl ishlatmasdan, formula bilan qanday topish mumkin?
6. Quyidagi qadamlarni to'g'ri tartibga soling: *natijani chiqarish, sonlarni qo'shish, ikki sonni o'qish*.
7. 3, 8, 2, 9, 5 sonlari uchun eng **kichik** sonni topish jadvalini darsdagidek qo'lda to'ldiring.
8. Ro'yxatda berilgan `x` son bor yoki yo'qligini topadigan algoritmni so'z bilan, keyin kodda yozing.
9. Ikki sonni kichikdan kattaga tartiblab chiqaradigan algoritmni psevdokodda yozing. Nechta taqqoslash kerak bo'ladi?
10. Quyidagi ko'rsatmalarni aniqroq qilib qayta yozing: "Biroz kuting", "Ko'proq mashq qiling", "Uzoqroqqa boring".
