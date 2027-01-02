---json
{
  "id": "cp-logical-operators",
  "module": "pf-basics",
  "title": "Mantiqiy amallar: and, or, not",
  "summary": "Bir vaqtning o'zida bir nechta shartni qanday tekshirish mumkin? \"va\", \"yoki\", \"emas\" mantiqiy amallarini (and, or, not) o'rganasiz va oraliqni tekshirish, kabisa yili kabi masalalarni yechasiz.",
  "objectives": [
    "and — ikkala shart ham rost bo'lishini talab qilishini tushunish",
    "or — kamida bittasi rost bo'lishi yetarliligini tushunish",
    "not — shartni teskarisiga aylantirish",
    "Son oraliqda yotishini va murakkab shartlarni tekshirish"
  ],
  "tags": ["boshlang'ich", "and", "or", "not", "mantiq", "python"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 6,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=60Ea8H-_hDI",
  "resources": [
    { "title": "Codeforces 4A — Watermelon (endi and bilan yechib ko'ring)", "url": "https://codeforces.com/problemset/problem/4/A" }
  ],
  "references": [
    { "title": "Python Docs — Boolean operations", "url": "https://docs.python.org/3/reference/expressions.html#boolean-operations" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "`a = 5` bo'lsa, `a > 0 and a < 3` ning qiymati qanday?", "options": ["Rost (True)", "Yolg'on (False)", "5", "Xato"], "correctIndex": 1, "explanation": "and uchun ikkala shart ham rost bo'lishi kerak. 5 > 0 rost, lekin 5 < 3 yolg'on, demak natija yolg'on." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`a = 5` bo'lsa, `a > 0 or a < 3` ning qiymati qanday?", "options": ["Rost (True)", "Yolg'on (False)", "5", "Xato"], "correctIndex": 0, "explanation": "or uchun kamida bittasi rost bo'lsa yetarli. 5 > 0 rost, shuning uchun natija rost." },
      { "id": "q3", "type": "multiple_choice", "prompt": "`kun = 6` (shanba) yoki `kun = 7` (yakshanba) ekanini tekshirishning to'g'ri yozuvi qaysi?", "options": ["kun == 6 or 7", "kun == 6 or kun == 7", "kun == 6 and kun == 7", "kun == (6, 7)"], "correctIndex": 1, "explanation": "Har bir taqqoslash to'liq yoziladi: `kun == 6 or kun == 7`. `kun == 6 or 7` har doim rost bo'lib qoladi." },
      { "id": "q4", "type": "true_false", "prompt": "Python'da `1 <= x <= 10` ko'rinishidagi yozuv `x >= 1 and x <= 10` bilan bir xil ishlaydi.", "correctIndex": 0, "explanation": "To'g'ri. Python bunday zanjirli taqqoslashga ruxsat beradi, bu juda qulay." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da `not (3 > 1)` ning qiymatini yozing (True yoki False).", "acceptedAnswers": ["False", "false", "Yolg'on"], "explanation": "3 > 1 rost, not uni teskarisiga aylantiradi — False." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Qaysi holatda `A and B` rost bo'ladi?", "options": ["Faqat ikkalasi ham rost bo'lganda", "Har doim", "Kamida bittasi rost bo'lganda", "Ikkalasi ham yolg'on bo'lganda"], "correctIndex": 0, "explanation": "`and` ikkala shartni ham talab qiladi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nx = 15\nif x >= 1 and x <= 10:\n    print(\"Oraliqda\")\nelse:\n    print(\"Tashqarida\")", "options": ["Tashqarida", "Oraliqda va Tashqarida", "Hech narsa", "Oraliqda"], "correctIndex": 0, "explanation": "15 <= 10 yolg'on, shuning uchun `and` natijasi ham yolg'on." },
      { "id": "q8", "type": "multiple_choice", "prompt": "`x` ning 1–10 oralig'idan TASHQARIDA ekanini qaysi shart tekshiradi?", "options": ["`x >= 1 and x <= 10`", "`x < 1 or x > 10`", "`x < 1 and x > 10`", "`x > 1 or x < 10`"], "correctIndex": 1, "explanation": "Son bir vaqtda 1 dan kichik va 10 dan katta bo'la olmaydi, shuning uchun `or` kerak." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nw = 2\nif w % 2 == 0 and w > 2:\n    print(\"YES\")\nelse:\n    print(\"NO\")", "options": ["YES", "2", "Hech narsa", "NO"], "correctIndex": 3, "explanation": "2 juft, lekin 2 > 2 yolg'on. `and` uchun ikkalasi ham rost bo'lishi kerak." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Qaysi yil kabisa yili EMAS?", "options": ["2000", "2024", "1900", "2004"], "correctIndex": 2, "explanation": "1900 yil 100 ga bo'linadi, 400 ga esa bo'linmaydi." },
      { "id": "q11", "type": "multiple_choice", "prompt": "`not (n % 3 == 0)` sharti qaysi shart bilan bir xil?", "options": ["`n % 3 == 1`", "`n % 3 != 0`", "`n % 3 == 0`", "`n / 3 == 0`"], "correctIndex": 1, "explanation": "`not` tenglikni \"teng emas\" ga aylantiradi. `n % 3 == 1` qoldiq 2 holatini o'tkazib yuboradi." },
      { "id": "q12", "type": "true_false", "prompt": "`kun == 6 or 7` sharti `kun` 3 ga teng bo'lganda ham rost bo'lib qoladi.", "correctIndex": 0, "explanation": "`or 7` qismida taqqoslash yo'q, 7 esa rost deb qabul qilinadi. To'g'risi: `kun == 6 or kun == 7`." },
      { "id": "q13", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na = 4\nb = 9\nprint(a > 5 or b > 5)", "options": ["True", "9", "4", "False"], "correctIndex": 0, "explanation": "4 > 5 yolg'on, lekin 9 > 5 rost. `or` uchun bittasi yetarli." },
      { "id": "q14", "type": "short_answer", "prompt": "`5 > 3 and 2 > 4` ning qiymatini yozing (True yoki False).", "acceptedAnswers": ["False", "Yolg'on"], "explanation": "Birinchisi rost, ikkinchisi yolg'on, demak `and` natijasi yolg'on." }
    ]
  }
}
---
## Bir emas, bir nechta shart

Hayotda ko'pincha bir nechta shart birga keladi:

- "Agar bahom 5 **va** uy vazifam bajarilgan bo'lsa, futbolga boraman."
- "Agar shanba **yoki** yakshanba bo'lsa, maktab yo'q."

Dasturlashda buning uchun **mantiqiy amallar** ishlatiladi:

| Ma'nosi | Python | Qachon rost? |
| --- | --- | --- |
| va | `and` | **ikkala** shart ham rost bo'lsa |
| yoki | `or` | **kamida bittasi** rost bo'lsa |
| emas | `not` | shart **yolg'on** bo'lsa |

## and — "va"

Ikkala shart ham rost bo'lgandagina natija rost bo'ladi.

| A | B | A and B |
| --- | --- | --- |
| rost | rost | **rost** |
| rost | yolg'on | yolg'on |
| yolg'on | rost | yolg'on |
| yolg'on | yolg'on | yolg'on |

**Misol: son 1 dan 10 gacha oraliqdami?**

```python
x = int(input())
if x >= 1 and x <= 10:
    print("Oraliqda")
else:
    print("Oraliqdan tashqarida")
```

Python'da buni qisqaroq ham yozish mumkin: `if 1 <= x <= 10:`. Ikkala yozuv bir xil ishlaydi.

## or — "yoki"

Kamida bitta shart rost bo'lsa, natija rost bo'ladi.

| A | B | A or B |
| --- | --- | --- |
| rost | rost | **rost** |
| rost | yolg'on | **rost** |
| yolg'on | rost | **rost** |
| yolg'on | yolg'on | yolg'on |

**Misol: dam olish kunimi?** (6 — shanba, 7 — yakshanba)

```python
kun = int(input())
if kun == 6 or kun == 7:
    print("Dam olish kuni")
else:
    print("Ish kuni")
```

⚠️ **Xato yozuv:** `if kun == 6 or 7:` — bu siz o'ylagandek ishlamaydi! Har bir taqqoslashni to'liq yozing: `kun == 6 or kun == 7`.

## not — "emas"

`not` shartni teskarisiga aylantiradi: rostni yolg'onga, yolg'onni rostga.

```python
n = int(input())
if not (n % 3 == 0):
    print("3 ga bo'linmaydi")
```

Ko'pincha `not` o'rniga oddiyroq shart yozish mumkin: `not (n % 3 == 0)` → `n % 3 != 0`. Qaysi biri tushunarliroq bo'lsa, o'shani tanlang.

## Misol: Watermelon masalasi

> Tarvuz og'irligi w berilgan. Uni ikkita **musbat juft** og'irlikdagi bo'lakka bo'lish mumkinmi? Mumkin bo'lsa `YES`, aks holda `NO`.

O'ylab ko'ramiz: ikki juft sonning yig'indisi juft bo'ladi, demak w juft bo'lishi kerak. Lekin `w = 2` bo'lsa, uni faqat 1 + 1 ga bo'lish mumkin, 1 esa toq. Shuning uchun w juft **va** 2 dan katta bo'lishi kerak:

```python
w = int(input())
if w % 2 == 0 and w > 2:
    print("YES")
else:
    print("NO")
```

Bu — Codeforces'dagi haqiqiy masala (4A). Havolasi pastda, "Manbalar" bo'limida. Endi uni o'zingiz yuborib ko'ring!

## Misol: kabisa yili

> Yil kabisa bo'ladi, agar u 4 ga bo'linsa va 100 ga bo'linmasa, **yoki** 400 ga bo'linsa.

```python
y = int(input())
if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
    print("Kabisa")
else:
    print("Kabisa emas")
```

Tekshiramiz:

- 2024: 4 ga bo'linadi, 100 ga bo'linmaydi → **kabisa**;
- 1900: 4 ga ham, 100 ga ham bo'linadi, 400 ga bo'linmaydi → **kabisa emas**;
- 2000: 400 ga bo'linadi → **kabisa**.

**Qavslar** murakkab shartlarni tushunarli qiladi. `and` va `or` aralashganda qavs qo'yishni odat qiling.

## Keng tarqalgan xatolar

1. **`kun == 6 or 7`** — har bir taqqoslashni to'liq yozing.
2. **`and` o'rniga `or` (yoki aksincha).** Oraliq ichida bo'lishni tekshirish uchun — `and`, oraliqdan tashqarida bo'lishni tekshirish uchun — `x < 1 or x > 10`.

## Xulosa

- `and` — ikkala shart ham rost bo'lishi kerak.
- `or` — bittasi rost bo'lsa yetarli.
- `not` — teskarisiga aylantiradi.
- Murakkab shartlarda qavs ishlating va chegaradagi qiymatlarni sinab ko'ring.

**Tabriklaymiz!** Siz dasturlashning birinchi bosqichini tugatdingiz: endi ma'lumot o'qiy olasiz, hisoblay olasiz va shartlar bilan qaror qabul qila olasiz. Keyingi bosqichda **sikllar**ni (takrorlash) o'rganamiz.

<!-- exercises -->
1. Son berilgan. U 10 dan 99 gacha (ikki xonali musbat son) bo'lsa `Ha`, aks holda `Yo'q` deb chiqaring.
2. Son berilgan. U 3 ga **ham**, 5 ga **ham** bo'linsa `FizzBuzz`, faqat 3 ga bo'linsa `Fizz`, faqat 5 ga bo'linsa `Buzz`, hech biriga bo'linmasa sonning o'zini chiqaring.
3. Yil berilgan. Kabisa yili ekanini aniqlang va 2024, 1900, 2000, 2023 yillarida sinab ko'ring.
4. Uchta son berilgan. Ular uchburchak tomonlari bo'la oladimi? Har qanday ikki tomon yig'indisi uchinchisidan katta bo'lishi kerak. `YES` yoki `NO` deb chiqaring.
5. Codeforces 4A "Watermelon" masalasiga yechim yuboring.
6. Son berilgan. U juft **va** 100 dan kichik bo'lsa `Ha`, aks holda `Yo'q` deb chiqaring. 98, 99, 100 da sinang.
7. Soat (0–23) berilgan. Do'kon 9 dan 18 gacha ochiq. `Ochiq` yoki `Yopiq` deb chiqaring. 8, 9, 18, 19 da sinang.
8. Ikki son berilgan. Kamida bittasi nolga teng bo'lsa `Nol bor`, aks holda `Nol yo'q` deb chiqaring.
9. Uchta son berilgan. Uchalasi ham musbat bo'lsa `YES`, aks holda `NO` deb chiqaring.
10. Uchta son berilgan. Ulardan kamida ikkitasi teng bo'lsa `YES`, aks holda `NO` deb chiqaring. Kirish: `5 8 5` → Chiqish: `YES`.
11. Shaxmat taxtasidagi katakning qatori va ustuni (1–8) berilgan. Ikkalasi ham juft yoki ikkalasi ham toq bo'lsa `Qora`, aks holda `Oq` deb chiqaring.
