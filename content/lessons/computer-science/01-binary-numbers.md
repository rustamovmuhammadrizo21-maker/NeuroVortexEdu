---json
{
  "id": "binary-number-system",
  "module": "csf-data",
  "title": "Ikkilik sanoq sistemasi: kompyuter sonlarni qanday ko'radi",
  "summary": "Kompyuter ichida faqat ikki holat bor: tok bor (1) yoki yo'q (0). Shu ikki raqam yordamida sonlar, matnlar, rasmlar va videolar saqlanadi. Bu darsda ikkilik sanoq sistemasini, o'nlikdan ikkilikka va aksincha o'tkazishni hamda bit va baytni o'rganasiz.",
  "objectives": [
    "Pozitsion sanoq sistemasi g'oyasini tushunish",
    "O'nlik sonni ikkilikka va ikkilikni o'nlikka o'tkazish",
    "Bit, bayt va n bitda nechta qiymat saqlanishini bilish",
    "O'n oltilik (hex) sistemaga qisqacha kirish"
  ],
  "tags": ["binary", "number systems", "bits", "bytes", "hexadecimal"],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "Khan Academy — Computers and the Internet", "url": "https://www.khanacademy.org/computing/computers-and-internet" },
    { "title": "CS50 (Harvard) — bepul kurs", "url": "https://cs50.harvard.edu/x/" }
  ],
  "references": [
    { "title": "Khan Academy — Bits and bytes", "url": "https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015e7d:digital-information" },
    { "title": "Python Docs — bin(), int() funksiyalari", "url": "https://docs.python.org/3/library/functions.html" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "short_answer", "prompt": "Ikkilik 1011 sonini o'nlikka o'tkazing.", "acceptedAnswers": ["11"], "explanation": "1·8 + 0·4 + 1·2 + 1·1 = 11." },
      { "id": "q2", "type": "short_answer", "prompt": "O'nlik 13 sonini ikkilikka o'tkazing.", "acceptedAnswers": ["1101"], "explanation": "13 = 8 + 4 + 1 = 1101₂." },
      { "id": "q3", "type": "multiple_choice", "prompt": "8 bit (1 bayt) yordamida nechta turli qiymatni ifodalash mumkin?", "options": ["8", "16", "255", "256"], "correctIndex": 3, "explanation": "2⁸ = 256 ta qiymat: 0 dan 255 gacha." },
      { "id": "q4", "type": "multiple_choice", "prompt": "O'n oltilik FF o'nlikda nechaga teng?", "options": ["15", "16", "255", "256"], "correctIndex": 2, "explanation": "F = 15, FF = 15·16 + 15 = 255." }
    ]
  }
}
---
## Ta'rif

**Sanoq sistemasi** — sonlarni yozish qoidasi. Biz kundalik hayotda **o'nlik (decimal)** sistemadan foydalanamiz: 10 ta raqam (0–9).

**Ikkilik (binary) sistema** — faqat ikki raqamdan (0 va 1) foydalanadigan sistema. Kompyuterda har bir 0 yoki 1 **bit** (binary digit) deyiladi.

## Nega kompyuter ikkilik sistemadan foydalanadi?

Elektron sxemada ikki holatni ajratish eng ishonchli: kuchlanish **bor** yoki **yo'q**. 10 ta turli kuchlanish darajasini ajratish qiyinroq va xatoga moyil bo'lardi.

## Pozitsion sistema g'oyasi

O'nlikda har bir xona 10 ning darajasi:

$$472 = 4 \cdot 10^2 + 7 \cdot 10^1 + 2 \cdot 10^0$$

Ikkilikda esa har bir xona **2 ning darajasi**:

| Xona | 2⁷ | 2⁶ | 2⁵ | 2⁴ | 2³ | 2² | 2¹ | 2⁰ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qiymati | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

## Ikkilikdan o'nlikka

$1011_2$ ni o'tkazamiz:

$$1 \cdot 8 + 0 \cdot 4 + 1 \cdot 2 + 1 \cdot 1 = 11_{10}$$

Qoida: 1 turgan xonalarning qiymatlarini qo'shing.

## O'nlikdan ikkilikka

**Usul: 2 ga ketma-ket bo'lish.** Qoldiqlarni pastdan yuqoriga o'qiymiz. 13 ni o'tkazamiz:

```text
13 : 2 = 6, qoldiq 1   ↑
 6 : 2 = 3, qoldiq 0   │
 3 : 2 = 1, qoldiq 1   │
 1 : 2 = 0, qoldiq 1   │  pastdan yuqoriga o'qing
                         → 1101₂
```

Tekshiramiz: $8 + 4 + 0 + 1 = 13$ ✓

## Bit va bayt

- **1 bit** — 0 yoki 1.
- **1 bayt (byte) = 8 bit.**
- `n` bit bilan $2^n$ ta turli qiymat ifodalanadi.

| Bitlar | Qiymatlar soni | Diapazon (manfiy bo'lmagan) |
| --- | --- | --- |
| 1 | 2 | 0–1 |
| 4 | 16 | 0–15 |
| 8 | 256 | 0–255 |
| 16 | 65 536 | 0–65 535 |
| 32 | ~4.29 mlrd | 0–4 294 967 295 |

Masalan, rasmdagi har bir rang kanali (qizil, yashil, ko'k) ko'pincha 8 bit — shuning uchun qiymatlar 0 dan 255 gacha.

## O'n oltilik (hexadecimal) sistema

16 ta raqam: 0–9 va A(10), B(11), C(12), D(13), E(14), F(15). Har bir hex raqam aynan **4 bit**ga to'g'ri keladi, shuning uchun uzun ikkilik sonlarni qisqa yozish uchun qulay:

$$1111\,1111_2 = \text{FF}_{16} = 255_{10}$$

Veb-ranglar shunday yoziladi: `#3989E8` → qizil `39`, yashil `89`, ko'k `E8`.

## Kodda tekshirish

```python
print(bin(13))          # 0b1101
print(int("1011", 2))   # 11
print(hex(255))         # 0xff
print(int("FF", 16))    # 255
```

```cpp
#include <bitset>
#include <iostream>
int main() {
    std::cout << std::bitset<8>(13) << "\n";  // 00001101
}
```

## Keng tarqalgan xatolar

1. **Qoldiqlarni teskari tartibda o'qimaslik** — ular pastdan yuqoriga o'qiladi.
2. **Xona qiymatlarini noldan emas, birdan boshlash** — eng o'ng xona $2^0 = 1$.
3. **8 bitning maksimal qiymatini 256 deb o'ylash** — 256 ta qiymat bor, lekin eng kattasi 255.

## Xulosa

Kompyuter barcha ma'lumotni 0 va 1 bilan saqlaydi. Ikkilik sistema — pozitsion sistema, unda har bir xona 2 ning darajasi. `n` bit $2^n$ ta qiymatni ifodalaydi, hex esa uzun ikkilik sonlarni qisqa yozish usuli.

<!-- exercises -->
1. Ikkilikdan o'nlikka o'tkazing: 1001, 11111, 1000000.
2. O'nlikdan ikkilikka o'tkazing: 25, 100, 255.
3. 10 bit bilan nechta turli qiymat ifodalash mumkin?
4. `#26A67A` rangining qizil, yashil, ko'k qiymatlarini o'nlikda toping.
5. Python'da istalgan musbat butun sonni ikkilikka o'tkazadigan funksiyani `bin()` ishlatmasdan yozing.

*Javoblar: 1) 9, 31, 64; 2) 11001, 1100100, 11111111; 3) 1024; 4) 38, 166, 122.*
