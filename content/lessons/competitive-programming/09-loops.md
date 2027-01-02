---json
{
  "id": "cp-loops",
  "module": "pf-basics",
  "title": "Sikllar: for va while",
  "summary": "Bir xil amalni yuz marta yozish shart emas. for va while sikllari bilan amallarni takrorlashni, range() ning uch xil ko'rinishini, sikl ichida yig'indi hisoblashni, n ta sonni o'qishni, break va continue'ni hamda cheksiz sikl xavfini o'rganasiz.",
  "objectives": [
    "for va range() yordamida amalni ma'lum marta takrorlash",
    "range(start, stop, step) ning uch ko'rinishini to'g'ri ishlatish",
    "Satr va ro'yxat elementlari bo'ylab for bilan yurish",
    "while siklini shart bilan ishlatish va cheksiz sikldan saqlanish",
    "break va continue yordamida siklni boshqarish",
    "Masalada for yoki while dan qaysi biri mosligini tanlash"
  ],
  "tags": ["boshlang'ich", "sikl", "for", "while", "range", "break", "continue", "python"],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 7,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=pR_CfLuglSY",
  "resources": [
    { "title": "OnlineGDB — onlayn muharrir", "url": "https://www.onlinegdb.com/" },
    { "title": "Codeforces 1A — Theatre Square (formula yoki sikl bilan o'ylab ko'ring)", "url": "https://codeforces.com/problemset/problem/1/A" }
  ],
  "references": [
    { "title": "Python Tutorial — for Statements", "url": "https://docs.python.org/3/tutorial/controlflow.html#for-statements" },
    { "title": "Python Tutorial — The range() Function", "url": "https://docs.python.org/3/tutorial/controlflow.html#the-range-function" },
    { "title": "Python Tutorial — break and continue", "url": "https://docs.python.org/3/tutorial/controlflow.html#break-and-continue-statements" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "`range(5)` qaysi sonlarni beradi?", "options": ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "0, 1, 2, 3, 4, 5", "5, 4, 3, 2, 1"], "correctIndex": 1, "explanation": "range(5) 0 dan boshlanadi va 5 ning o'zi kirmaydi: 0, 1, 2, 3, 4." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`range(0, 10, 2)` nechta son beradi?", "options": ["4", "5", "6", "10"], "correctIndex": 1, "explanation": "0, 2, 4, 6, 8 — jami 5 ta. 10 kirmaydi." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\ns = 0\nfor i in range(1, 5):\n    s += i\nprint(s)", "options": ["10", "15", "4", "6"], "correctIndex": 0, "explanation": "i = 1, 2, 3, 4 (5 kirmaydi). 1 + 2 + 3 + 4 = 10." },
      { "id": "q4", "type": "true_false", "prompt": "while sikli ichida shartni o'zgartiradigan amal bo'lmasa, sikl cheksiz davom etishi mumkin.", "correctIndex": 0, "explanation": "To'g'ri. Shart doim rost qolsa, sikl hech qachon tugamaydi va dastur vaqt chegarasidan oshib ketadi." },
      { "id": "q5", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nfor i in range(1, 8):\n    if i == 5:\n        break\n    if i % 2 == 0:\n        continue\n    print(i)", "options": ["1 3", "1 3 5 7", "1 2 3 4", "1 3 5"], "correctIndex": 0, "explanation": "Juft sonlar continue bilan o'tkazib yuboriladi, 5 da break siklni to'xtatadi. Chiqadi: 1 va 3." },
      { "id": "q6", "type": "short_answer", "prompt": "Siklni darhol to'xtatadigan kalit so'z qaysi?", "acceptedAnswers": ["break"], "explanation": "`break` siklni shu zahoti tugatadi; `continue` esa faqat joriy qadamni o'tkazib yuboradi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nfor i in range(5, 0, -1):\n    print(i, end=\" \")", "options": ["1 2 3 4 5", "5 4 3 2 1 0", "5 4 3 2 1", "4 3 2 1 0"], "correctIndex": 2, "explanation": "Qadam -1, 0 ning o'zi kirmaydi." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nx = 1\nwhile x < 20:\n    x *= 3\nprint(x)", "options": ["9", "27", "20", "18"], "correctIndex": 1, "explanation": "x: 1, 3, 9, 27. 27 < 20 yolg'on, sikl to'xtaydi." },
      { "id": "q9", "type": "multiple_choice", "prompt": "1 dan n gacha (n ham kiradi) yurish uchun qaysi yozuv to'g'ri?", "options": ["`range(1, n + 1)`", "`range(n)`", "`range(1, n)`", "`range(0, n)`"], "correctIndex": 0, "explanation": "`range` ning oxirgi chegarasi kirmaydi, shuning uchun `n + 1` yoziladi." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nk = 0\nfor i in range(3):\n    for j in range(4):\n        k += 1\nprint(k)", "options": ["7", "4", "12", "3"], "correctIndex": 2, "explanation": "Tashqi siklning har bir qadamida ichki sikl 4 marta ishlaydi: 3 · 4 = 12." },
      { "id": "q11", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 472\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)", "options": ["3", "13", "472", "274"], "correctIndex": 1, "explanation": "Raqamlar yig'indisi: 2 + 7 + 4 = 13." },
      { "id": "q12", "type": "multiple_choice", "prompt": "Foydalanuvchi 0 kiritguncha sonlarni o'qish kerak. Qaysi sikl qulay?", "options": ["Sikl kerak emas", "`for`, chunki takrorlanishlar soni ma'lum", "`while`, chunki necha marta takrorlanishi oldindan noma'lum", "Ichma-ich ikkita `for`"], "correctIndex": 2, "explanation": "Takrorlanishlar soni noma'lum bo'lsa `while` qulay." },
      { "id": "q13", "type": "true_false", "prompt": "`continue` siklni butunlay tugatadi.", "correctIndex": 1, "explanation": "`continue` faqat joriy qadamni o'tkazib yuboradi. Siklni `break` tugatadi." },
      { "id": "q14", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nfor harf in \"olma\":\n    print(harf, end=\"-\")", "options": ["o-l-m-a-", "o l m a", "olma-", "o-l-m-a"], "correctIndex": 0, "explanation": "Har bir qadamda bitta harf va undan keyin `-` chiqadi, oxirgisidan keyin ham." },
      { "id": "q15", "type": "short_answer", "prompt": "`for i in range(2, 11, 3)` sikli necha marta takrorlanadi?", "acceptedAnswers": ["3", "uch"], "explanation": "i = 2, 5, 8. Keyingisi 11 bo'lardi, u kirmaydi." }
    ]
  }
}
---
## Nega sikl kerak?

Ekranga 1 dan 100 gacha sonlarni chiqarish kerak, deylik. 100 ta `print` yozish mumkin, lekin bu noqulay va xatoga moyil. **Sikl** — bir xil amallarni ko'p marta takrorlash usuli:

```python
for i in range(1, 101):
    print(i)
```

Ikki qator — va 100 ta son ekranda. Siklning har bir takrorlanishi **iteratsiya** deyiladi.

Python'da ikki asosiy sikl bor:

| Sikl | Qachon ishlatiladi |
| --- | --- |
| `for` | takrorlanishlar soni **oldindan ma'lum** bo'lsa |
| `while` | biror **shart** bajarilguncha takrorlash kerak bo'lsa |

## for va range()

```python
for i in range(5):
    print(i)
```

Natija: `0 1 2 3 4` (har biri alohida qatorda). E'tibor bering:

- `range(5)` **0 dan** boshlanadi;
- **5 ning o'zi kirmaydi** — bu eng ko'p uchraydigan chalkashlik;
- har bir qadamda `i` navbatdagi qiymatni oladi va sikl ichidagi kod bajariladi;
- qator oxirida **ikki nuqta** `:`, sikl ichidagi kod **4 ta bo'sh joy** bilan suriladi.

### range() ning uch ko'rinishi

| Yozuv | Ma'nosi | Natija |
| --- | --- | --- |
| `range(5)` | 0 dan 5 gacha (5 kirmaydi) | 0, 1, 2, 3, 4 |
| `range(1, 6)` | 1 dan 6 gacha | 1, 2, 3, 4, 5 |
| `range(0, 10, 2)` | qadam 2 | 0, 2, 4, 6, 8 |
| `range(5, 0, -1)` | teskari sanash | 5, 4, 3, 2, 1 |

**Eslab qoling:** 1 dan n gacha yurish uchun `range(1, n + 1)` yoziladi.

## Satr va ro'yxat bo'ylab for

`for` faqat sonlar bilan emas, har qanday ketma-ketlik bilan ishlaydi:

```python
for harf in "salom":
    print(harf)
```

Har bir qadamda bitta harf olinadi: `s`, `a`, `l`, `o`, `m`.

```python
sonlar = [3, 8, 2]
for x in sonlar:
    print(x * 10)
```

Natija: `30`, `80`, `20`.

## Misol: 1 dan n gacha yig'indi

```python
n = int(input())
s = 0
for i in range(1, n + 1):
    s += i
print(s)
```

`n = 5` uchun `s` ning o'zgarishi:

| i | s |
| --- | --- |
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 10 |
| 5 | 15 |

Javob: **15**.

## Masalalarda n ta sonni o'qish

Ko'p masalalarda avval `n`, keyin har biri alohida qatorda `n` ta son beriladi:

```python
n = int(input())
for _ in range(n):
    x = int(input())
    # x bilan kerakli ishni bajaramiz
```

Bu yerdagi pastki chiziq `_` — "bu o'zgaruvchi bizga kerak emas" degan kelishuv: biz faqat `n` marta takrorlashni xohlaymiz.

> Agar sonlar **bitta qatorda** bo'sh joy bilan berilsa, ularni bir martada o'qish qulayroq: `a = list(map(int, input().split()))`.

## Ichma-ich sikllar

Sikl ichida yana sikl yozish mumkin. Masalan, 3×3 karra jadvali:

```python
for i in range(1, 4):
    for j in range(1, 4):
        print(i * j, end=" ")
    print()
```

Natija:

```
1 2 3
2 4 6
3 6 9
```

Tashqi siklning **har bir** qadamida ichki sikl **to'liq** bajariladi. Shuning uchun ichki amal 3 × 3 = **9 marta** ishlaydi. Ichma-ich sikllar ishni tez ko'paytiradi: n = 100 000 bo'lsa, n × n = 10 milliard amal — bu vaqt chegarasiga sig'maydi.

## while sikli

`while` — "toki ... ekan". Sikl shart **rost** bo'lgan paytgacha ishlaydi:

```python
x = 1
while x < 100:
    x *= 2
print(x)
```

`x` ning qiymatlari: 1, 2, 4, 8, 16, 32, 64, **128**. 128 < 100 yolg'on bo'lgani uchun sikl to'xtaydi va `128` chiqadi.

`if` shartni **bir marta**, `while` esa **qayta-qayta** tekshiradi.

### Cheksiz sikl xavfi

```python
x = 1
while x < 100:
    print(x)      # ❌ x hech qachon o'zgarmaydi!
```

`x` o'zgarmagani uchun shart doim rost — sikl **hech qachon tugamaydi**. Masalada bunday dastur vaqt chegarasidan oshib ketadi (TLE). Har bir `while` ichida shartni oxir-oqibat yolg'on qiladigan amal bo'lishi **shart**.

## Klassik misol: raqamlar yig'indisi

```python
n = int(input())
s = 0
while n > 0:
    s += n % 10     # oxirgi raqamni qo'shamiz
    n //= 10        # oxirgi raqamni olib tashlaymiz
print(s)
```

`n = 472` uchun:

| Qadam | n % 10 | s | n // 10 |
| --- | --- | --- | --- |
| 1 | 2 | 2 | 47 |
| 2 | 7 | 9 | 4 |
| 3 | 4 | 13 | 0 |

Javob: **13**. Bu yerda `while` qulay, chunki sonda nechta raqam borligini oldindan bilmaymiz.

## break va continue

- `break` — siklni **darhol to'xtatadi**;
- `continue` — **joriy qadamni** o'tkazib, keyingisiga o'tadi.

```python
for i in range(1, 11):
    if i == 8:
        break
    if i % 3 == 0:
        continue
    print(i)
```

Natija: `1 2 4 5 7`. 3 va 6 uchga bo'linadi — `continue` ularni o'tkazib yuboradi. 8 ga yetganda `break` siklni tugatadi, 9 va 10 umuman tekshirilmaydi.

## for yoki while?

| Vaziyat | Tanlov |
| --- | --- |
| n marta takrorlash, 1 dan n gacha yurish | `for` |
| ro'yxat yoki satr elementlari bo'ylab yurish | `for` |
| son 0 bo'lguncha, shart buzilguncha | `while` |
| takrorlanishlar soni noma'lum | `while` |

Aslida ikkalasi bilan ham bir xil ishni qilish mumkin, lekin to'g'ri tanlov kodni sodda va tushunarli qiladi.

## Keng tarqalgan xatolar

1. **`range(1, n)` yozib, n ni tushirib qoldirish** — 1 dan n gacha uchun `range(1, n + 1)`.
2. **Ikki nuqta `:` yoki chekinishni unutish** — sikl tanasi 4 ta bo'sh joy bilan surilishi shart.
3. **while ichida shartni o'zgartirmaslik** — cheksiz sikl.
4. **Yig'indi o'zgaruvchisini sikl ichida nolga tenglash** — `s = 0` sikldan **oldin** yoziladi, aks holda har qadamda qaytadan nol bo'ladi.
5. **Keraksiz ichma-ich sikl** — avval amallar sonini hisoblab ko'ring (n × n).

## Xulosa

- `for` — sanab takrorlaydi, `range(start, stop, step)` bilan juda qulay; `stop` kirmaydi.
- `while` — shart rost bo'lguncha takrorlaydi; shartni o'zgartirishni unutmang.
- `break` siklni to'xtatadi, `continue` qadamni o'tkazib yuboradi.

<!-- exercises -->
1. n berilgan. 1 dan n gacha bo'lgan barcha sonlarni bitta qatorda bo'sh joy bilan chiqaring.
2. n berilgan. n dan 1 gacha teskari tartibda sanab chiqaring (`range` ning manfiy qadamidan foydalaning).
3. n berilgan. 1 dan n gacha bo'lgan **juft** sonlar yig'indisini toping. Sinov: n = 10 → 30.
4. Avval n, keyin n ta son (har biri alohida qatorda) berilgan. Ular orasidagi eng katta sonni chiqaring.
5. Butun son berilgan. Uning nechta raqamdan iborat ekanini `while` yordamida toping. Sinov: 472 → 3. (0 uchun javob 1 bo'lishi kerak — buni alohida tekshiring.)
6. n berilgan. n×n o'lchamdagi karra jadvalini chiqaring.
7. Sonlar ketma-ket kiritiladi. 0 kiritilganda to'xtang va shu paytgacha kiritilgan sonlar yig'indisini chiqaring (`while` va `break`).
8. n berilgan. n! (faktorial) ni sikl bilan hisoblang: 1 · 2 · ... · n. Sinov: n = 5 → 120.
9. n berilgan. Ekranga n qatorli uchburchak chizing: birinchi qatorda 1 ta `*`, oxirgisida n ta `*`.
10. a va b berilgan (a ≤ b). a dan b gacha 7 ga bo'linadigan sonlar nechta? Sinov: 1 va 30 → 4.
11. Butun son berilgan. Raqamlarini teskari tartibda yozing (`while`, `% 10`, `// 10`). Sinov: 472 → 274.
12. Bankka 1000 so'm qo'yildi, har yili u 2 baravar ko'payadi. Necha yilda 50000 so'mdan oshadi? `while` bilan toping (javob: 6).
