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
  "tags": ["boshlang'ich", "o'zgaruvchi", "arifmetika", "python", "c++"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "OnlineGDB — onlayn muharrir", "url": "https://www.onlinegdb.com/" }
  ],
  "references": [
    { "title": "Python Tutorial — Numbers", "url": "https://docs.python.org/3/tutorial/introduction.html#numbers" },
    { "title": "cppreference — Arithmetic operators", "url": "https://en.cppreference.com/w/cpp/language/operator_arithmetic" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Python'da `x = 5` dan keyin `x = x + 3` bajarilsa, x nimaga teng bo'ladi?", "options": ["5", "3", "8", "53"], "correctIndex": 2, "explanation": "Avval o'ng tomon hisoblanadi: 5 + 3 = 8. Keyin bu natija x ga yoziladi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`17 % 5` ning natijasi nima?", "options": ["3", "2", "3.4", "12"], "correctIndex": 1, "explanation": "`%` — bo'lishdagi qoldiq. 17 = 5 · 3 + 2, demak qoldiq 2." },
      { "id": "q3", "type": "multiple_choice", "prompt": "C++ da `int a = 7, b = 2;` bo'lsa, `a / b` nimaga teng?", "options": ["3.5", "3", "4", "2"], "correctIndex": 1, "explanation": "C++ da ikkita butun son bo'linsa, natija ham butun bo'ladi: kasr qismi tashlab yuboriladi, ya'ni 3." },
      { "id": "q4", "type": "true_false", "prompt": "Dasturlashda `=` belgisi \"chap tomondagi o'zgaruvchiga qiymat yoz\" degan ma'noni bildiradi.", "correctIndex": 0, "explanation": "To'g'ri. `=` — tayinlash. Tenglikni tekshirish uchun esa `==` ishlatiladi, uni keyingi darslarda ko'ramiz." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da `7 // 2` ning natijasini yozing.", "acceptedAnswers": ["3"], "explanation": "`//` — butun bo'lish: 7 ni 2 ga bo'lsak 3.5 chiqadi, kasr qismi tashlanadi va 3 qoladi." }
    ]
  }
}
---
## O'zgaruvchi nima?

O'zgaruvchini **ustiga yorliq yopishtirilgan quti** deb tasavvur qiling:

- yorliq — o'zgaruvchining **nomi** (masalan, `yosh`);
- quti ichidagi narsa — uning **qiymati** (masalan, `15`).

Kompyuter qiymatni xotirasida saqlaydi, biz esa unga nom orqali murojaat qilamiz.

### Python'da

```python
yosh = 15
ism = "Ali"
print(ism)
print(yosh)
```

### C++ da

C++ da o'zgaruvchi yaratganda uning **turini** ham yozish kerak:

```cpp
#include <iostream>
#include <string>       // matn (string) bilan ishlash uchun
using namespace std;

int main() {
    int yosh = 15;          // int — butun son
    string ism = "Ali";     // string — matn
    cout << ism << endl;
    cout << yosh << endl;
    return 0;
}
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

## Ikki xil son

| Turi | Misol | Python | C++ |
| --- | --- | --- | --- |
| Butun son | 5, -12, 0, 2026 | `int` | `int` |
| Kasr son | 3.14, -0.5, 2.0 | `float` | `double` |

Kasr sonlarda **nuqta** ishlatiladi: `3.14` (vergul emas!).

## Arifmetik amallar

| Amal | Belgi | Misol | Natija |
| --- | --- | --- | --- |
| Qo'shish | `+` | `7 + 2` | 9 |
| Ayirish | `-` | `7 - 2` | 5 |
| Ko'paytirish | `*` | `7 * 2` | 14 |
| Bo'lish | `/` | `7 / 2` | 3.5 (Python) |
| Butun bo'lish | `//` (Python) | `7 // 2` | 3 |
| Qoldiq | `%` | `7 % 2` | 1 |

### Bo'lishga alohida e'tibor

**Python'da:**

```python
print(7 / 2)    # 3.5 — oddiy bo'lish
print(7 // 2)   # 3   — butun qismi
print(7 % 2)    # 1   — qoldiq
```

**C++ da** ikki butun sonni `/` bilan bo'lsangiz, natija **avtomatik butun** bo'ladi:

```cpp
int a = 7, b = 2;
cout << a / b << endl;    // 3  (3.5 emas!)
cout << a % b << endl;    // 1
```

Agar C++ da kasr natija kerak bo'lsa, sonlardan biri kasr bo'lishi kerak:

```cpp
cout << 7.0 / 2 << endl;  // 3.5
```

### Qoldiq (%) nimaga kerak?

Qoldiq juda foydali amal. Masalan:

- `son % 2` — son juft bo'lsa 0, toq bo'lsa 1 chiqadi;
- `son % 10` — sonning **oxirgi raqami**: `1234 % 10` → `4`;
- `son // 10` (C++ da `son / 10`) — oxirgi raqamni olib tashlaydi: `1234 // 10` → `123`.

## Amallar tartibi

Xuddi matematikadagidek: avval `*`, `/`, `%`, keyin `+` va `-`. Qavslar hammasidan oldin bajariladi.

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

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 3;
    int yuza = a * b;
    int perimetr = 2 * (a + b);
    cout << yuza << endl;
    cout << perimetr << endl;
    return 0;
}
```

## O'zgaruvchiga nom berish qoidalari

- Nom harf yoki `_` bilan boshlanadi: `yosh`, `son1`, `_x` — to'g'ri; `1son` — xato.
- Bo'sh joy bo'lmaydi: `mening yoshim` — xato, `mening_yoshim` — to'g'ri.
- Katta-kichik harf farqlanadi: `Yosh` va `yosh` — ikki xil o'zgaruvchi.
- Ma'noli nom tanlang: `x` dan ko'ra `narx` tushunarliroq.

## Keng tarqalgan xatolar

1. **Kasrda vergul:** `3,5` emas, `3.5` yozing.
2. **C++ da butun bo'lish:** `int` ni `int` ga bo'lganda kasr qismi yo'qoladi.
3. **O'zgaruvchini yaratmasdan ishlatish:** `print(narx)` — agar `narx` oldin yaratilmagan bo'lsa, xato chiqadi.
4. **O'zgaruvchi nomini qo'shtirnoqqa olish:** `print("yosh")` ekranga `yosh` so'zini chiqaradi, qiymatni emas.

## Xulosa

- O'zgaruvchi — nomlangan quti, unda qiymat saqlanadi.
- `=` — "qiymat yoz" degani, matematik tenglik emas.
- Asosiy amallar: `+ - * /`, butun bo'lish (`//`, C++ da `int / int`) va qoldiq `%`.
- `% 2` juft-toqni, `% 10` oxirgi raqamni topishga yordam beradi.

<!-- exercises -->
1. `a = 20` va `b = 6` uchun yig'indi, ayirma, ko'paytma, bo'linma, butun bo'linma va qoldiqni ekranga chiqaring.
2. Kvadratning tomoni 7 ga teng. Uning yuzasi va perimetrini hisoblang.
3. `n = 4729` sonining oxirgi raqamini va oxirgi raqamsiz qismini chiqaring (javob: 9 va 472).
4. 125 daqiqa necha soat va necha daqiqa bo'ladi? `//` va `%` yordamida hisoblang (javob: 2 soat 5 daqiqa).
