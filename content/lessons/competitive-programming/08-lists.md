---json
{
  "id": "cp-lists",
  "module": "pf-structures",
  "title": "Ro'yxatlar (list): ko'p qiymatni bitta o'zgaruvchida saqlash",
  "summary": "Mingta son bo'lsa, mingta o'zgaruvchi yozamizmi? Yo'q! Python'dagi ro'yxatlar (list) bilan tanishasiz: indekslar, elementni o'zgartirish, append, n ta sonni bitta qatorda o'qish, ro'yxat bo'ylab for sikli, sum/max/min/sorted va javobni to'g'ri chiqarish.",
  "objectives": [
    "Ro'yxat yaratish va len() bilan uzunligini topish",
    "Indekslar noldan boshlanishini va manfiy indekslarni tushunish",
    "Elementni o'zgartirish va append() bilan qo'shish",
    "list(map(int, input().split())) bilan n ta sonni o'qish",
    "for sikli, sum, max, min, sorted bilan masala yechish"
  ],
  "tags": ["boshlang'ich", "ro'yxat", "list", "massiv", "python"],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-15",
  "video": "https://www.youtube.com/watch?v=KuueGi2SSzk",
  "resources": [
    { "title": "Codeforces 339A — Helpful Maths (split va sorted)", "url": "https://codeforces.com/problemset/problem/339/A" },
    { "title": "Codeforces 160A — Twins (ro'yxat, sort va sum)", "url": "https://codeforces.com/problemset/problem/160/A" }
  ],
  "references": [
    { "title": "Python Tutorial — Lists", "url": "https://docs.python.org/3/tutorial/introduction.html#lists" },
    { "title": "Python Docs — More on Lists", "url": "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "`a = [3, 8, 2, 9, 5]` bo'lsa, `a[1]` nimaga teng?", "options": ["3", "8", "2", "Xato"], "correctIndex": 1, "explanation": "Indekslar noldan boshlanadi: a[0] = 3, a[1] = 8." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`a = [3, 8, 2, 9, 5]` bo'lsa, `a[-1]` nimaga teng?", "options": ["3", "9", "5", "Xato"], "correctIndex": 2, "explanation": "Manfiy indeks oxiridan sanaydi: a[-1] — oxirgi element, ya'ni 5." },
      { "id": "q3", "type": "true_false", "prompt": "`a = [3, 8, 2, 9, 5]` bo'lsa, `a[5]` IndexError xatosini beradi.", "correctIndex": 0, "explanation": "To'g'ri. Ro'yxatda 5 ta element bor, oxirgi indeks len(a) - 1 = 4. a[5] mavjud emas." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Bitta qatorda bo'sh joy bilan berilgan sonlarni ro'yxatga o'qishning to'g'ri usuli qaysi?", "options": ["a = input()", "a = int(input())", "a = list(map(int, input().split()))", "a = input().split()"], "correctIndex": 2, "explanation": "split() satrni bo'laklarga ajratadi, map(int, ...) har bir bo'lakni songa aylantiradi, list(...) esa ro'yxatga yig'adi. input().split() faqat matnlar ro'yxatini beradi." },
      { "id": "q5", "type": "multiple_choice", "prompt": "`a = [3, 1, 2]` uchun `print(*a)` ekranga nima chiqaradi?", "options": ["[3, 1, 2]", "3 1 2", "312", "3, 1, 2"], "correctIndex": 1, "explanation": "Yulduzcha ro'yxatni alohida qiymatlarga yoyadi, print ularni bo'sh joy bilan chiqaradi." },
      { "id": "q6", "type": "short_answer", "prompt": "`a = [3, 8, 2, 9, 5]` bo'lsa, `sum(a)` nechaga teng?", "acceptedAnswers": ["27"], "explanation": "3 + 8 + 2 + 9 + 5 = 27." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2]\na.append(4)\nprint(len(a))", "options": ["5", "3", "17", "4"], "correctIndex": 3, "explanation": "`append` oxiriga bitta element qo'shadi: 3 + 1 = 4 ta element." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2, 9, 5]\na[2] = 7\nprint(*a)", "options": ["7 8 2 9 5", "3 8 7 9 5", "3 8 2 7 9 5", "3 7 2 9 5"], "correctIndex": 1, "explanation": "`a[2]` uchinchi element, chunki indekslar noldan boshlanadi. 2 o'rniga 7 yoziladi." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2, 9, 5]\nprint(max(a) - min(a))", "options": ["9", "2", "11", "7"], "correctIndex": 3, "explanation": "Eng kattasi 9, eng kichigi 2, ayirmasi 7." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 1, 2]\nb = sorted(a)\nprint(*a)", "options": ["1 2 3", "[3, 1, 2]", "3 1 2", "3 2 1"], "correctIndex": 2, "explanation": "`sorted(a)` yangi ro'yxat qaytaradi, `a` ning o'zi o'zgarmaydi." },
      { "id": "q11", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2, 9, 5]\ncnt = 0\nfor x in a:\n    if x % 2 == 0:\n        cnt += 1\nprint(cnt)", "options": ["3", "10", "5", "2"], "correctIndex": 3, "explanation": "Juft sonlar 8 va 2, demak 2 ta." },
      { "id": "q12", "type": "multiple_choice", "prompt": "`n` ta elementli ro'yxatda oxirgi elementning indeksi nechaga teng?", "options": ["n - 1", "n + 1", "1", "n"], "correctIndex": 0, "explanation": "Indekslar 0 dan boshlanadi, shuning uchun oxirgisi `n - 1`." },
      { "id": "q13", "type": "true_false", "prompt": "`a = a.sort()` yozilgandan keyin `a` tartiblangan ro'yxat bo'lib qoladi.", "correctIndex": 1, "explanation": "`sort()` hech narsa qaytarmaydi, shuning uchun `a` ga `None` yoziladi. Shunchaki `a.sort()` yozing." },
      { "id": "q14", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na = [4, 1, 3]\na.sort(reverse=True)\nprint(*a)", "options": ["4 3 1", "3 1 4", "4 1 3", "1 3 4"], "correctIndex": 0, "explanation": "`reverse=True` kattadan kichikka tartiblaydi." },
      { "id": "q15", "type": "short_answer", "prompt": "`a = [10, 20, 30, 40]` bo'lsa, `a[-2]` nechaga teng?", "acceptedAnswers": ["30"], "explanation": "`a[-1]` oxirgisi (40), `a[-2]` oxiridan ikkinchisi (30)." }
    ]
  }
}
---
## Nega ro'yxat kerak?

Sinfdagi beshta o'quvchining bahosini saqlash kerak, deylik. Beshta o'zgaruvchi yozasiz: `a1, a2, a3, a4, a5`. Mingta o'quvchi bo'lsa-chi? Mingta o'zgaruvchi yozasizmi? Albatta yo'q!

Buning uchun Python'da **ro'yxatlar** (`list`) bor. Ro'yxat bir nechta qiymatni **bitta o'zgaruvchida** saqlaydi. Uni bir qator qutilar deb tasavvur qiling: har bir qutida bitta qiymat turadi.

## Ro'yxat yaratish

Ro'yxat kvadrat qavs ichida yoziladi, qiymatlar vergul bilan ajratiladi. Qiymatlar tartibi saqlanadi. `len()` funksiyasi ro'yxatdagi elementlar sonini beradi.

```python
a = [3, 8, 2, 9, 5]
print(len(a))   # 5
```

## Indekslar noldan boshlanadi

Har bir qutining o'z raqami bor, uni **indeks** deyiladi. Diqqat: indekslar **noldan** boshlanadi!

| Indeks | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| Qiymat | 3 | 8 | 2 | 9 | 5 |

```python
a = [3, 8, 2, 9, 5]
print(a[0])    # 3
print(a[1])    # 8
print(a[4])    # 5 — oxirgi element
print(a[-1])   # 5 — manfiy indeks oxiridan sanaydi
```

- Oxirgi indeks doim `len(a) - 1` bo'ladi.
- Python'da `a[-1]` — oxirgi element, `a[-2]` — oxiridan ikkinchisi.
- Mavjud bo'lmagan indeksni so'rasak, masalan `a[5]`, Python `IndexError` xatosini beradi. Shuning uchun indeks chegaradan chiqmasligiga e'tibor bering.

## Ro'yxatni o'zgartirish va element qo'shish

Elementga yangi qiymat berish mumkin. `append()` esa ro'yxat **oxiriga** yangi element qo'shadi.

```python
a = [3, 8, 2, 9, 5]
a[2] = 7          # [3, 8, 7, 9, 5]
a.append(4)       # [3, 8, 7, 9, 5, 4]
print(len(a))     # 6
```

## Competitive programmingdagi eng muhim qator

Masalalarda ko'pincha avval `n` soni, keyingi qatorda esa `n` ta son beriladi:

```
5
3 8 2 9 5
```

Python'da buni shunday o'qiymiz:

```python
n = int(input())
a = list(map(int, input().split()))
```

Qadamma-qadam:

1. `input()` — `"3 8 2 9 5"` degan **satr** qaytaradi.
2. `.split()` — uni bo'sh joylar bo'yicha bo'ladi: `["3", "8", "2", "9", "5"]` (hali matnlar).
3. `map(int, ...)` — har bir matnni songa aylantiradi.
4. `list(...)` — natijani ro'yxatga yig'adi: `[3, 8, 2, 9, 5]`.

Shu qatorni yod oling, u deyarli har bir masalada kerak bo'ladi!

## Ro'yxat bo'ylab yurish: for sikli

`for x in a` deb yozsak, `x` navbat bilan har bir elementning qiymatini oladi.

**Misol: ro'yxatdagi juft sonlarni sanaymiz.**

```python
n = int(input())
a = list(map(int, input().split()))
cnt = 0
for x in a:
    if x % 2 == 0:
        cnt += 1
print(cnt)
```

`3 8 2 9 5` uchun: 3 toq, 8 juft, 2 juft, 9 va 5 toq. Javob: **2**.

Agar element bilan birga uning **indeksi** ham kerak bo'lsa:

```python
for i in range(len(a)):
    print(i, a[i])
```

## Tayyor funksiyalar

| Funksiya | Nima qiladi | `[3, 8, 2, 9, 5]` uchun |
| --- | --- | --- |
| `sum(a)` | yig'indi | 27 |
| `max(a)` | eng kattasi | 9 |
| `min(a)` | eng kichigi | 2 |
| `sorted(a)` | kichikdan kattaga tartiblash | 2 3 5 8 9 |

**sorted va sort farqi:**

```python
a = [3, 8, 2, 9, 5]
b = sorted(a)   # b = [2, 3, 5, 8, 9], a o'zgarmaydi
a.sort()        # a ning O'ZI tartiblanadi
a.sort(reverse=True)   # kattadan kichikka: [9, 8, 5, 3, 2]
```

`sorted()` **yangi** ro'yxat qaytaradi, `a.sort()` esa ro'yxatning **o'zini** o'zgartiradi. Teskari tartib kerak bo'lsa, `reverse=True` yoziladi.

## Javobni to'g'ri chiqarish

`print(a)` deb yozsak, ekranga kvadrat qavslar va vergullar bilan chiqadi: `[2, 3, 5, 8, 9]`. Masalalarda esa sonlar odatda **bo'sh joy bilan** chiqarilishi kerak: `2 3 5 8 9`. Buning uchun yulduzcha ishlatamiz:

```python
print(*a)   # 2 3 5 8 9
```

Yulduzcha ro'yxatni alohida sonlarga yoyadi.

## Keng tarqalgan xatolar

1. **Indeksni 1 dan boshlash.** Birinchi element — `a[0]`, oxirgisi — `a[len(a) - 1]`.
2. **`input().split()` ni songa aylantirmaslik.** Natija matnlar bo'ladi: `"10" + "2"` = `"102"`. `map(int, ...)` ni unutmang.
3. **`print(a)` bilan javob chiqarish.** Tekshiruvchi tizim `[1, 2, 3]` ni qabul qilmaydi, `print(*a)` yozing.
4. **`a = a.sort()`.** `sort()` hech narsa qaytarmaydi, natijada `a` `None` bo'lib qoladi. Yoki `a.sort()`, yoki `a = sorted(a)` yozing.

## Xulosa

- Ro'yxat ko'p qiymatni bitta o'zgaruvchida saqlaydi, uzunligi — `len(a)`.
- Indekslar **noldan** boshlanadi, `a[-1]` — oxirgi element.
- `a.append(x)` — oxiriga qo'shish, `a[i] = x` — o'zgartirish.
- Kiritish: `a = list(map(int, input().split()))`.
- `sum`, `max`, `min`, `sorted` — tayyor yordamchilar, chiqarish uchun `print(*a)`.

<!-- exercises -->
1. `n` va `n` ta son berilgan. Ularning yig'indisini va o'rta arifmetigini chiqaring.
2. `n` ta son berilgan. Eng katta va eng kichik son orasidagi farqni chiqaring.
3. `n` ta son berilgan. Ularni teskari tartibda (oxiridan boshiga) chiqaring.
4. `n` ta son berilgan. Nechta son manfiy ekanini sanang.
5. `n` ta son berilgan. Ularni kichikdan kattaga tartiblab, bo'sh joy bilan chiqaring.
6. `n` ta son berilgan. Eng katta sonning **indeksini** chiqaring (birinchi uchragani). Kirish: `5` va `3 8 2 9 5` → Chiqish: `3`.
7. `n` ta son berilgan. Faqat juft sonlarni bitta qatorda chiqaring. Kirish: `5` va `3 8 2 9 4` → Chiqish: `8 2 4`.
8. `n` ta son va alohida qatorda `x` berilgan. `x` ro'yxatda necha marta uchrashini sanang.
9. `n` ta son berilgan. Har birini 2 ga ko'paytirib, yangi ro'yxat tuzing va chiqaring. Kirish: `3` va `1 5 7` → Chiqish: `2 10 14`.
10. `n` ta son berilgan. O'rta arifmetikdan katta bo'lgan sonlar nechta? Kirish: `4` va `1 2 3 10` → Chiqish: `1`.
11. Ro'yxatning birinchi va oxirgi elementini almashtirib chiqaring. Kirish: `4` va `1 2 3 4` → Chiqish: `4 2 3 1`.
12. `n` ta son berilgan. Kattadan kichikka tartiblab, eng katta uchtasini chiqaring. Kirish: `5` va `3 8 2 9 5` → Chiqish: `9 8 5`.
