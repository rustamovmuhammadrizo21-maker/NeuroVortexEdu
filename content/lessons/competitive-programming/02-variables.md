---json
{
  "id": "cp-variables-arithmetic",
  "module": "pf-basics",
  "title": "O'zgaruvchilar va arifmetik amallar",
  "summary": "Kompyuter qiymatlarni qanday eslab qoladi? O'zgaruvchi nima ekanini, unga qanday qiymat berishni va qo'shish, ayirish, ko'paytirish, bo'lish hamda qoldiqni topishni o'rganasiz.",
  "objectives": [
    "O'zgaruvchi yaratish va unga qiymat berish",
    "Butun son (int) va kasr son (float/double) farqini bilish",
    "+, -, *, /, // va % amallaridan foydalanish",
    "Natijani ekranga chiqarish"
  ],
  "tags": ["boshlang'ich", "o'zgaruvchi", "arifmetika", "python"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=EfhEdVMCapo",
  "resources": [
    { "title": "OnlineGDB — onlayn muharrir", "url": "https://www.onlinegdb.com/" }
  ],
  "references": [
    { "title": "Python Tutorial — Numbers", "url": "https://docs.python.org/3/tutorial/introduction.html#numbers" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Python'da `x = 5` dan keyin `x = x + 3` bajarilsa, x nimaga teng bo'ladi?", "options": ["5", "3", "8", "53"], "correctIndex": 2, "explanation": "Avval o'ng tomon hisoblanadi: 5 + 3 = 8. Keyin bu natija x ga yoziladi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`17 % 5` ning natijasi nima?", "options": ["3", "2", "3.4", "12"], "correctIndex": 1, "explanation": "`%` — bo'lishdagi qoldiq. 17 = 5 · 3 + 2, demak qoldiq 2." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Python'da `print(7 / 2)` nima chiqaradi?", "options": ["3", "3.5", "4", "1"], "correctIndex": 1, "explanation": "Oddiy bo'lish `/` kasr natija beradi: 3.5. Butun qismi kerak bo'lsa — `7 // 2`, ya'ni 3." },
      { "id": "q4", "type": "true_false", "prompt": "Dasturlashda `=` belgisi \"chap tomondagi o'zgaruvchiga qiymat yoz\" degan ma'noni bildiradi.", "correctIndex": 0, "explanation": "To'g'ri. `=` — tayinlash. Tenglikni tekshirish uchun esa `==` ishlatiladi, uni keyingi darslarda ko'ramiz." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da `7 // 2` ning natijasini yozing.", "acceptedAnswers": ["3"], "explanation": "`//` — butun bo'lish: 7 ni 2 ga bo'lsak 3.5 chiqadi, kasr qismi tashlanadi va 3 qoladi." },
      { "id": "q6", "type": "multiple_choice", "prompt": "`1234 % 10` ning natijasi nima?", "options": ["123", "1", "4", "234"], "correctIndex": 2, "explanation": "`% 10` sonning oxirgi raqamini beradi: 1234 % 10 = 4." },
      { "id": "q7", "type": "multiple_choice", "prompt": "`1234 // 10` ning natijasi nima?", "options": ["1234", "123", "4", "123.4"], "correctIndex": 1, "explanation": "`// 10` oxirgi raqamni olib tashlaydi: 1234 // 10 = 123." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(2 + 3 * 4)", "options": ["24", "14", "20", "9"], "correctIndex": 1, "explanation": "Avval ko'paytirish bajariladi: 3 * 4 = 12, keyin 2 + 12 = 14." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(6 / 2)", "options": ["3", "2.0", "6/2", "3.0"], "correctIndex": 3, "explanation": "`/` har doim kasr son beradi, hatto bo'linma butun chiqsa ham: 3.0." },
      { "id": "q10", "type": "multiple_choice", "prompt": "O'zgaruvchi uchun qaysi nom to'g'ri?", "options": ["`mening-yoshim`", "`mening yoshim`", "`mening_yoshim`", "`1son`"], "correctIndex": 2, "explanation": "Nomda bo'sh joy va chiziqcha bo'lmaydi, nom raqam bilan boshlanmaydi. Pastki chiziq `_` mumkin." },
      { "id": "q11", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\na, b = 3, 7\na, b = b, a\nprint(a, b)", "options": ["7 7", "7 3", "3 7", "3 3"], "correctIndex": 1, "explanation": "Ikkinchi qator qiymatlarni almashtiradi: a = 7, b = 3." },
      { "id": "q12", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nball = 10\nball += 5\nball -= 3\nprint(ball)", "options": ["15", "12", "10", "18"], "correctIndex": 1, "explanation": "10 + 5 = 15, keyin 15 - 3 = 12." },
      { "id": "q13", "type": "true_false", "prompt": "`type(\"5\")` natijasi bu qiymat butun son (`int`) ekanini ko'rsatadi.", "correctIndex": 1, "explanation": "Qo'shtirnoq ichidagi 5 son emas, matn: turi `str`." },
      { "id": "q14", "type": "short_answer", "prompt": "`2 ** 5` ning natijasini yozing.", "acceptedAnswers": ["32"], "explanation": "`**` darajaga ko'taradi: 2 · 2 · 2 · 2 · 2 = 32." }
    ]
  }
}
---
## O'zgaruvchi nima?

O'zgaruvchini **ustiga yorliq yopishtirilgan quti** deb tasavvur qiling:

- yorliq — o'zgaruvchining **nomi** (masalan, `yosh`);
- quti ichidagi narsa — uning **qiymati** (masalan, `15`).

Kompyuter qiymatni xotirasida saqlaydi, biz esa unga nom orqali murojaat qilamiz.

```python
yosh = 15
ism = "Ali"
print(ism)
print(yosh)
```

## Qiymatni o'zgartirish

O'zgaruvchi shuning uchun ham "o'zgaruvchi" deyiladi: uning qiymatini keyin almashtirish mumkin.

```python
ball = 10
ball = 25        # endi ball 25 ga teng, eski 10 o'chib ketdi
ball = ball + 5  # endi 30
print(ball)      # 30
```

**Muhim:** `ball = ball + 5` matematik tenglama emas. U "ball ning hozirgi qiymatiga 5 ni qo'sh va natijani yana ball ga yoz" degani. Kompyuter avval **o'ng tomonni** hisoblaydi, keyin natijani **chap tomondagi** o'zgaruvchiga yozadi.

### Qisqa yozuv: +=, -= va boshqalar

O'zgaruvchining o'zini o'zgartirish uchun qisqa yozuv bor:

```python
ball = 10
ball += 5    # ball = ball + 5  → 15
ball -= 3    # ball = ball - 3  → 12
ball *= 2    # ball = ball * 2  → 24
ball //= 5   # ball = ball // 5 → 4
ball %= 3    # ball = ball % 3  → 1
```

### Bir qatorda bir nechta qiymat

Python'da bir qatorda bir nechta o'zgaruvchiga qiymat berish mumkin:

```python
a, b = 3, 7
a, b = b, a      # qiymatlarni almashtirish
print(a, b)      # 7 3
```

## Ikki xil son

| Turi | Misol | Python'dagi nomi |
| --- | --- | --- |
| Butun son | 5, -12, 0, 2026 | `int` |
| Kasr son | 3.14, -0.5, 2.0 | `float` |

Python qiymatga qarab turini o'zi aniqlaydi: `x = 5` — butun son, `x = 2.5` — kasr son.

Kasr sonlarda **nuqta** ishlatiladi: `3.14` (vergul emas!).

## Matn va mantiqiy qiymat

Sonlardan tashqari yana ikki muhim tur bor:

| Turi | Misol | Python'dagi nomi |
| --- | --- | --- |
| Matn (satr) | `"salom"`, `"5"` | `str` |
| Mantiqiy qiymat | `True`, `False` | `bool` |

Matn doim qo'shtirnoq ichida yoziladi. Qiymatning turini `type()` funksiyasi aytadi:

```python
print(type(42))       # <class 'int'>
print(type(3.14))     # <class 'float'>
print(type("salom"))  # <class 'str'>
print(type(True))     # <class 'bool'>
```

## Arifmetik amallar

| Amal | Belgi | Misol | Natija |
| --- | --- | --- | --- |
| Qo'shish | `+` | `7 + 2` | 9 |
| Ayirish | `-` | `7 - 2` | 5 |
| Ko'paytirish | `*` | `7 * 2` | 14 |
| Bo'lish | `/` | `7 / 2` | 3.5 |
| Butun bo'lish | `//` | `7 // 2` | 3 |
| Qoldiq | `%` | `7 % 2` | 1 |
| Darajaga ko'tarish | `**` | `2 ** 10` | 1024 |

### Bo'lishga alohida e'tibor

```python
print(7 / 2)    # 3.5 — oddiy bo'lish
print(7 // 2)   # 3   — butun qismi
print(7 % 2)    # 1   — qoldiq
```

Diqqat: `/` har doim kasr natija beradi, hatto bo'linma butun chiqsa ham: `print(6 / 2)` → `3.0`. Butun natija kerak bo'lsa, `//` ishlating.

### Qoldiq (%) nimaga kerak?

Qoldiq juda foydali amal. Masalan:

- `son % 2` — son juft bo'lsa 0, toq bo'lsa 1 chiqadi;
- `son % 10` — sonning **oxirgi raqami**: `1234 % 10` → `4`;
- `son // 10` — oxirgi raqamni olib tashlaydi: `1234 // 10` → `123`.

## Amallar tartibi

Xuddi matematikadagidek, amallar shu tartibda bajariladi:

1. Qavs ichidagisi `( )`.
2. Darajaga ko'tarish `**`.
3. Ko'paytirish va bo'lishning hamma turlari: `*`, `/`, `//`, `%`.
4. Qo'shish va ayirish: `+`, `-`.

```python
print(2 + 3 * 4)     # 14
print((2 + 3) * 4)   # 20
```

## To'liq misol: to'g'ri to'rtburchak

```python
a = 5
b = 3
yuza = a * b
perimetr = 2 * (a + b)
print(yuza)       # 15
print(perimetr)   # 16
```

## O'zgaruvchiga nom berish qoidalari

- Nom harf yoki `_` bilan boshlanadi: `yosh`, `son1`, `_x` — to'g'ri; `1son` — xato.
- Bo'sh joy va chiziqcha bo'lmaydi: `mening yoshim` va `mening-yoshim` — xato, `mening_yoshim` — to'g'ri.
- `if`, `for`, `while` kabi kalit so'zlarni nom qilib bo'lmaydi.
- Katta-kichik harf farqlanadi: `Yosh` va `yosh` — ikki xil o'zgaruvchi.
- Ma'noli nom tanlang: `x` dan ko'ra `narx` tushunarliroq.

## input() har doim matn qaytaradi

Foydalanuvchi `5` ni kiritsa, `input()` bizga son emas, `"5"` degan **matn** beradi. Matnlarni `+` bilan qo'shsak, ular shunchaki yopishadi:

```python
print("5" + "3")              # 53
print(int("5") + int("3"))    # 8
```

Turni almashtiruvchi funksiyalar:

- `int()` — butun songa aylantiradi: `int("5")` → `5`;
- `float()` — kasr songa: `float("2.5")` → `2.5`;
- `str()` — matnga: `str(42)` → `"42"`.

### To'liq misol: do'kondagi xarid

> Bitta daftarning narxi va olinadigan daftarlar soni berilgan. Jami narxni chiqaring.

```python
narx = int(input())   # 1200
soni = int(input())   # 3
jami = narx * soni
print(jami)           # 3600
```

## Olimpiada uchun uchta maslahat

1. **Python'da butun sonlar chegarasiz.** `print(2 ** 100)` to'liq javobni chiqaradi: `1267650600228229401496703205376`. Boshqa tillardagidek "to'lib ketish" bo'lmaydi.
2. **Butun javob kerak bo'lsa, `//` yozing.** `6 / 2` → `3.0`, tekshiruvchi tizim esa `3` ni kutishi mumkin.
3. **Manfiy sonda `//` pastga yaxlitlaydi:** `-7 // 2` → `-4` (`-3` emas).

## Keng tarqalgan xatolar

1. **Kasrda vergul:** `3,5` emas, `3.5` yozing.
2. **`/` va `//` ni adashtirish:** `7 / 2` → `3.5`, `7 // 2` → `3`. Butun javob kerak bo'lsa, `//` yozing.
3. **O'zgaruvchini yaratmasdan ishlatish:** `print(narx)` — agar `narx` oldin yaratilmagan bo'lsa, xato chiqadi.
4. **O'zgaruvchi nomini qo'shtirnoqqa olish:** `print("yosh")` ekranga `yosh` so'zini chiqaradi, qiymatni emas.

## Xulosa

- O'zgaruvchi — nomlangan quti, unda qiymat saqlanadi.
- `=` — "qiymat yoz" degani, matematik tenglik emas.
- Asosiy amallar: `+ - * /`, butun bo'lish `//` va qoldiq `%`.
- `% 2` juft-toqni, `% 10` oxirgi raqamni topishga yordam beradi.
- `input()` matn qaytaradi: songa `int()` yoki `float()` bilan aylantiring.

<!-- exercises -->
1. `a = 20` va `b = 6` uchun yig'indi, ayirma, ko'paytma, bo'linma, butun bo'linma va qoldiqni ekranga chiqaring.
2. Kvadratning tomoni 7 ga teng. Uning yuzasi va perimetrini hisoblang.
3. `n = 4729` sonining oxirgi raqamini va oxirgi raqamsiz qismini chiqaring (javob: 9 va 472).
4. 125 daqiqa necha soat va necha daqiqa bo'ladi? `//` va `%` yordamida hisoblang (javob: 2 soat 5 daqiqa).
5. `x = 8` va `y = 3` qiymatlarini uchinchi o'zgaruvchisiz, bitta qatorda almashtiring va natijani chiqaring (javob: `3 8`).
6. `ball = 50` dan boshlang. `+=`, `-=`, `*=` yordamida unga 30 qo'shing, 20 ayiring va 2 ga ko'paytiring (javob: 120).
7. To'g'ri to'rtburchakning tomonlari 12 va 9. Yuzasi va perimetrini chiqaring (javob: 108 va 42).
8. `type()` yordamida `7`, `7.0`, `"7"` va `True` qiymatlarining turini aniqlang.
9. 3672 soniya necha soat, necha daqiqa va necha soniya? `//` va `%` dan foydalaning (javob: 1 soat 1 daqiqa 12 soniya).
10. Uch xonali `n = 582` sonining raqamlari yig'indisini toping (javob: 15).
11. 50 ta konfet 8 ta bolaga teng bo'lindi. Har biriga nechtadan tegadi va nechta ortadi (javob: 6 tadan, 2 ta ortadi)?
12. Avval javobni o'zingiz ayting, keyin tekshiring: `10 - 2 * 3`, `(10 - 2) * 3`, `2 ** 3 + 1`, `17 // 5 * 5`.
