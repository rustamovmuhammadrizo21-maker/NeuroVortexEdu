---json
{
  "id": "cp-input-output",
  "module": "pf-basics",
  "title": "Kiritish va chiqarish (Input / Output)",
  "summary": "Dastur foydalanuvchidan ma'lumot olishni o'rganadi. Python'da input() va print() bilan sonlar va matnlarni o'qish, bir qatorda bir nechta son kiritish va natijani chiroyli chiqarishni o'rganasiz.",
  "objectives": [
    "Klaviaturadan son va matn o'qish",
    "Bir qatorda berilgan bir nechta sonni o'qish",
    "Python'da input() matn qaytarishini tushunish va int() bilan songa aylantirish",
    "Natijani bo'sh joy yoki yangi qator bilan chiqarish"
  ],
  "tags": ["boshlang'ich", "input", "output", "python"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 2,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=KhqWLa-m-hY",
  "resources": [
    { "title": "OnlineGDB — onlayn muharrir (pastdagi oynaga kirish ma'lumotini yozish mumkin)", "url": "https://www.onlinegdb.com/" }
  ],
  "references": [
    { "title": "Python Docs — input()", "url": "https://docs.python.org/3/library/functions.html#input" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Python'da `x = input()` dan keyin foydalanuvchi `5` kiritsa, x ning turi qanday bo'ladi?", "options": ["int (son)", "str (matn)", "float (kasr)", "bool"], "correctIndex": 1, "explanation": "`input()` har doim matn qaytaradi. Son kerak bo'lsa, `int(input())` deb yozish kerak." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Python'da bir qatorda berilgan ikki sonni (`3 4`) o'qishning to'g'ri usuli qaysi?", "options": ["a, b = input()", "a, b = int(input())", "a, b = map(int, input().split())", "a = b = input()"], "correctIndex": 2, "explanation": "`input().split()` qatorni bo'sh joy bo'yicha bo'laklarga ajratadi, `map(int, ...)` esa har bir bo'lakni songa aylantiradi." },
      { "id": "q3", "type": "multiple_choice", "prompt": "`a, b = 3, 4` bo'lsa, `print(a, b)` nima chiqaradi?", "options": ["34", "3 4", "3, 4", "7"], "correctIndex": 1, "explanation": "`print` vergul bilan ajratilgan qiymatlar orasiga avtomatik bo'sh joy qo'yadi: `3 4`." },
      { "id": "q4", "type": "true_false", "prompt": "Ikki son ikki alohida qatorda berilgan bo'lsa, ularni `a = int(input())` va `b = int(input())` bilan o'qish mumkin.", "correctIndex": 0, "explanation": "To'g'ri. Har bir `input()` bitta qatorni o'qiydi. Sonlar bitta qatorda bo'lsa esa `split()` kerak bo'ladi." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da `print(\"2\" + \"3\")` nima chiqaradi?", "acceptedAnswers": ["23"], "explanation": "Ikkala qiymat ham matn. Matnlarni `+` bilan qo'shish ularni yonma-yon yopishtiradi: \"23\"." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Foydalanuvchi avval 2, keyingi qatorda 3 kiritdi. Kod nima chiqaradi?\n\na = input()\nb = input()\nprint(a + b)", "options": ["5", "23", "2 3", "Xato beradi"], "correctIndex": 1, "explanation": "`input()` matn qaytaradi. `\"2\" + \"3\"` matnlarni yopishtiradi: 23." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Bitta qatorda `6 7` kiritildi. Kod nima chiqaradi?\n\na, b = map(int, input().split())\nprint(a * b)", "options": ["67", "42", "6 7", "13"], "correctIndex": 1, "explanation": "`map(int, ...)` ikkala bo'lakni songa aylantiradi, keyin 6 · 7 = 42." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Kasr son o'qish uchun qaysi yozuv to'g'ri?", "options": ["`float(input())`", "`str(input())`", "`int(input())`", "`input()`"], "correctIndex": 0, "explanation": "Kasr son uchun matn `float()` bilan aylantiriladi." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(3, 4, sep=\"\")", "options": ["3, 4", "3 4", "34", "7"], "correctIndex": 2, "explanation": "`sep=\"\"` qiymatlar orasidagi bo'sh joyni olib tashlaydi." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Bitta qatorda uchta son berilgan. Qaysi yozuv ularni to'g'ri o'qiydi?", "options": ["`a, b, c = map(int, input().split())`", "`a, b = map(int, input().split())`", "`a = int(input())`", "`a, b, c = int(input())`"], "correctIndex": 0, "explanation": "Uchta son uchun chap tomonda uchta o'zgaruvchi kerak, qator esa `split()` bilan bo'linadi." },
      { "id": "q11", "type": "true_false", "prompt": "Bitta `input()` bir nechta qatorni birdaniga o'qiydi.", "correctIndex": 1, "explanation": "Har bir `input()` faqat bitta qatorni o'qiydi." },
      { "id": "q12", "type": "short_answer", "prompt": "`n = 5` bo'lsa, `print(n, n * n)` nima chiqaradi? (bo'sh joy bilan yozing)", "acceptedAnswers": ["5 25"], "explanation": "Vergul qiymatlar orasiga bo'sh joy qo'yadi: 5 25." }
    ]
  }
}
---
## Nega kiritish kerak?

Oldingi darsda qiymatlarni kodning ichiga o'zimiz yozdik: `a = 5`. Lekin haqiqiy dasturlar ma'lumotni **tashqaridan** oladi. Kalkulyator siz kiritgan sonlarni qo'shadi, o'yin siz bosgan tugmaga javob beradi.

- **Kiritish (input)** — dasturga ma'lumot berish.
- **Chiqarish (output)** — dastur natijasini ko'rsatish.

Olimpiada masalalarining hammasi shu sxema bo'yicha ishlaydi: **ma'lumotni o'qi → hisobla → javobni chiqar.**

## Kiritish: input()

```python
ism = input()
print("Salom,", ism)
```

Dastur ishga tushganda kutib turadi. Siz `Aziz` deb yozib Enter bossangiz, ekranda `Salom, Aziz` chiqadi.

`print` ichida vergul bilan ajratilgan qiymatlar orasiga avtomatik bo'sh joy qo'yiladi.

### Diqqat: input() har doim matn qaytaradi!

```python
a = input()      # foydalanuvchi 2 kiritdi
b = input()      # foydalanuvchi 3 kiritdi
print(a + b)     # 23 — 5 emas!
```

Nega 23? Chunki `a` va `b` — sonlar emas, `"2"` va `"3"` degan **matnlar**. Matnlarni `+` bilan qo'shish ularni yopishtiradi.

To'g'risi — `int()` bilan songa aylantirish:

```python
a = int(input())
b = int(input())
print(a + b)     # 5
```

Kasr son kerak bo'lsa — `float(input())`.

### Bir qatorda bir nechta son

Ko'pincha sonlar bitta qatorda, bo'sh joy bilan beriladi: `3 4`. Buning uchun:

```python
a, b = map(int, input().split())
print(a + b)
```

Bu qatorni bo'laklab tushunamiz:

1. `input()` — butun qatorni o'qiydi: `"3 4"`.
2. `.split()` — bo'sh joy bo'yicha ajratadi: `["3", "4"]`.
3. `map(int, ...)` — har bir bo'lakni songa aylantiradi: `3` va `4`.
4. `a, b = ...` — birinchisini `a` ga, ikkinchisini `b` ga yozadi.

Uchta son bo'lsa: `a, b, c = map(int, input().split())`.

### Bitta qatormi yoki alohida qatorlarmi?

Har bir `input()` **bitta qatorni** o'qiydi. Shuning uchun kirish ma'lumoti qanday joylashganiga qarang:

```python
# Sonlar bitta qatorda: 3 4
a, b = map(int, input().split())

# Sonlar alohida qatorlarda:
# 3
# 4
a = int(input())
b = int(input())
```

## Chiroyli chiqarish

Ko'pincha javoblarni bo'sh joy bilan yoki alohida qatorlarda chiqarish kerak.

```python
a, b = 3, 4
print(a, b)          # 3 4
print(a + b, a * b)  # 7 12
print(a)
print(b)             # har biri alohida qatorda
```

Agar sonlar orasiga bo'sh joy kerak bo'lmasa, `sep` parametridan foydalanish mumkin: `print(3, 4, sep="")` → `34`. Lekin olimpiada masalalarida odatda sonlar bo'sh joy bilan chiqariladi.

## Ikki to'liq misol

> Bitta qatorda ikki son berilgan. Ularning ko'paytmasini chiqaring.

```python
a, b = map(int, input().split())   # kirish: 6 7
print(a * b)                       # 42
```

> Bitta son `n` berilgan. Bitta qatorda `n`, uning ikki baravari va kvadratini chiqaring.

```python
n = int(input())          # kirish: 5
print(n, 2 * n, n * n)    # 5 10 25
```

Har bir masala uch qadam: **o'qi → hisobla → chiqar**.

## Kirishni qanday sinash kerak?

Kod ostidagi **Ishga tushirish** tugmasini bosing. Dastur `input()` ga yetganda pastda maydon ochiladi: kirish ma'lumotini yozib, **Kiritish** tugmasini bosing. Dastur bir necha marta `input()` chaqirsa, maydon har safar yana ochiladi.

## Keng tarqalgan xatolar

1. **Python'da `int()` ni unutish** — sonlar matn bo'lib qoladi.
2. **Bir qatordagi sonlarni alohida `input()` bilan o'qish.** `a = int(input())` butun qatorni (`"3 4"`) o'qiydi va `ValueError` xatosini beradi, chunki `int()` bo'sh joyli matnni songa aylantira olmaydi. `split()` dan foydalaning.
3. **Kirish formatiga qaramaslik:** sonlar alohida qatorlarda bo'lsa `split()` kerak emas, bitta qatorda bo'lsa — kerak.
4. **Ortiqcha matn chiqarish.** Olimpiadada `print("Javob:", s)` deb yozmang, faqat `print(s)`. Tekshiruvchi tizim ortiqcha so'zni xato deb hisoblaydi. Bu haqda keyingi darsda batafsil gaplashamiz.

## Xulosa

- Python: `int(input())` — bitta son; `map(int, input().split())` — bir qatordagi bir nechta son.
- Har bir `input()` bitta qatorni o'qiydi — kirish formatiga qarab o'qish usulini tanlang.
- Chiqarishda sonlar orasiga bo'sh joy yoki yangi qator qo'yishni unutmang.

<!-- exercises -->
1. Foydalanuvchining ismini o'qib, `Salom, <ism>!` deb chiqaring.
2. Bitta qatorda ikki son berilgan. Bitta qatorda avval ularning yig'indisini, keyin ayirmasini chiqaring. Kirish: `9 4` → Chiqish: `13 5`.
3. Bitta qatorda uchta son berilgan. Ularning yig'indisini chiqaring. Kirish: `1 2 3` → Chiqish: `6`.
4. Bitta son `n` berilgan. Bitta qatorda bo'sh joy bilan `n`, `n + 1` va `n` ning kubini chiqaring. Kirish: `3` → Chiqish: `3 4 27`.
5. Ikki son ikki alohida qatorda berilgan. Ularning yig'indisini chiqaring. Kirish: `12` va `30` → Chiqish: `42`.
6. Kvadratning tomoni berilgan. Bitta qatorda perimetri va yuzasini chiqaring. Kirish: `5` → Chiqish: `20 25`.
7. Kasr son berilgan. Uning ikki baravarini chiqaring. Kirish: `2.5` → Chiqish: `5.0`.
8. Foydalanuvchining ismi va yoshini ikki alohida qatorda o'qib, `<ism> <yosh>` ko'rinishida bitta qatorda chiqaring. Kirish: `Laylo` va `15` → Chiqish: `Laylo 15`.
9. Daqiqalar soni berilgan. Bitta qatorda soat va daqiqani chiqaring. Kirish: `130` → Chiqish: `2 10`.
10. Bitta qatorda ikki son berilgan. Birinchi qatorda ularning bo'linmasining butun qismini, ikkinchisida qoldiqni chiqaring. Kirish: `17 5` → Chiqish: `3` va `2`.
