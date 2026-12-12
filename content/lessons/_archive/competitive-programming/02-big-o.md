---json
{
  "status": "draft",
  "id": "big-o-notation",
  "module": "ca-bigo",
  "title": "Big O notatsiyasi: algoritm tezligini qanday o'lchaymiz",
  "summary": "Ikki dastur bir xil javob berishi mumkin, lekin biri bir soniyada, ikkinchisi bir soatda. Big O notatsiyasi algoritm ish vaqti kirish hajmiga qarab qanday o'sishini ifodalaydi va olimpiadada qaysi yechim vaqt chegarasiga sig'ishini oldindan baholashga yordam beradi.",
  "objectives": [
    "Time va space complexity tushunchalarini tushuntirish",
    "O(1), O(log n), O(n), O(n log n), O(n²) ni kod orqali aniqlash",
    "Kirish chegaralariga qarab qaysi murakkablik yetarli ekanini baholash"
  ],
  "tags": ["big o", "complexity", "algorithms", "python", "c++"],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "Big-O Cheat Sheet", "url": "https://www.bigocheatsheet.com/" },
    { "title": "CP-Algorithms", "url": "https://cp-algorithms.com/" }
  ],
  "references": [
    { "title": "Antti Laaksonen — Competitive Programmer's Handbook (bepul PDF)", "url": "https://cses.fi/book/book.pdf" },
    { "title": "MIT OpenCourseWare 6.006 Introduction to Algorithms", "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Ichma-ich joylashgan ikkita `for i in range(n)` sikli (ichida O(1) amal) qanday murakkablikka ega?", "options": ["O(n)", "O(2n)", "O(n²)", "O(log n)"], "correctIndex": 2, "explanation": "Tashqi sikl n marta, har birida ichki sikl n marta ishlaydi: n·n = n²." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Har qadamda qidiruv oralig'ini ikki baravar qisqartiradigan algoritm murakkabligi qanday?", "options": ["O(n)", "O(log n)", "O(n log n)", "O(1)"], "correctIndex": 1, "explanation": "n ni necha marta 2 ga bo'lib 1 ga yetish mumkin — log₂ n marta." },
      { "id": "q3", "type": "true_false", "prompt": "O(3n + 100) va O(n) bir xil murakkablik sinfi hisoblanadi.", "correctIndex": 0, "explanation": "Big O konstanta ko'paytuvchi va kichik hadlarni tashlab yuboradi: 3n + 100 → O(n)." },
      { "id": "q4", "type": "multiple_choice", "prompt": "n ≤ 2·10⁵ va vaqt chegarasi 1 soniya. Qaysi yechim xavfsiz?", "options": ["O(n²)", "O(n log n)", "O(2ⁿ)", "O(n³)"], "correctIndex": 1, "explanation": "n log n ≈ 2·10⁵ · 18 ≈ 3.6·10⁶ amal — tez. n² = 4·10¹⁰ — juda sekin." }
    ]
  }
}
---
## Ta'rif

**Vaqt murakkabligi (time complexity)** — algoritm bajaradigan asosiy amallar soni kirish hajmi `n` ga qarab qanday o'sishi.

**Xotira murakkabligi (space complexity)** — algoritm qo'shimcha qancha xotira ishlatishi.

**Big O notatsiyasi** — o'sishning eng yomon holatdagi yuqori chegarasini konstantalarsiz ifodalash usuli. Masalan, $f(n) = 3n^2 + 5n + 7$ bo'lsa, $f(n) = O(n^2)$.

## Batafsil tushuntirish

Kompyuter tezligi har xil, shuning uchun algoritmlarni soniyalarda emas, **amallar sonining o'sishi** bilan solishtiramiz. Bizni n katta bo'lganda nima bo'lishi qiziqtiradi: 10 ta element bilan hamma algoritm tez, 10⁶ ta element bilan esa farq yaqqol ko'rinadi.

Big O ni topishda ikki qoida:

1. **Konstantalarni tashlang:** $O(2n) = O(n)$, $O(n/2) = O(n)$.
2. **Faqat eng tez o'suvchi hadni qoldiring:** $O(n^2 + n) = O(n^2)$.

## Asosiy murakkablik sinflari

| Sinf | Nomi | Misol | n = 10⁶ da taxminiy amallar |
| --- | --- | --- | --- |
| O(1) | Konstanta | Massiv elementiga indeks orqali murojaat | 1 |
| O(log n) | Logarifmik | Binary search | ~20 |
| O(n) | Chiziqli | Massivdagi maksimumni topish | 10⁶ |
| O(n log n) | Chiziqli-logarifmik | Merge sort, `sort()` | ~2·10⁷ |
| O(n²) | Kvadratik | Barcha juftliklarni tekshirish | 10¹² — juda sekin! |

## Kod misollari

**O(1)** — n ga bog'liq emas:

```python
def birinchi(a):
    return a[0]
```

**O(n)** — har bir element bir marta ko'riladi:

```python
def maksimum(a):
    m = a[0]
    for x in a:
        if x > m:
            m = x
    return m
```

**O(n²)** — barcha juftliklar:

```cpp
// a[i] + a[j] == k bo'lgan juftlik bormi?
bool bor(const vector<int>& a, int k) {
    int n = a.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] + a[j] == k) return true;
    return false;
}
```

**O(log n)** — har qadamda yarmini tashlaymiz:

```python
def necha_marta_bolinadi(n):
    qadam = 0
    while n > 1:
        n //= 2
        qadam += 1
    return qadam   # ≈ log2(n)
```

**O(n log n)** — saralash:

```cpp
sort(a.begin(), a.end());   // C++ standart saralashi O(n log n)
```

## Amaliy qoida: olimpiada chegaralari

Ko'pchilik sudyalarda C++ bir soniyada taxminan **10⁸** oddiy amal bajaradi (bu qo'pol baho; Python ancha sekinroq). Shundan kelib chiqib:

| n chegarasi | Yetarli murakkablik |
| --- | --- |
| n ≤ 10–12 | O(n!) |
| n ≤ 20 | O(2ⁿ) |
| n ≤ 500 | O(n³) |
| n ≤ 5000 | O(n²) |
| n ≤ 10⁶ | O(n log n) yoki O(n) |
| n ≤ 10¹⁸ | O(log n) yoki O(1) |

Masala shartidagi chegaraga qarab, kerakli algoritm turini oldindan taxmin qilish mumkin.

## Keng tarqalgan xatolar

1. **Ichki "yashirin" sikllarni unutish.** Python'da `x in list` — O(n), `list.insert(0, x)` — O(n). Ular sikl ichida bo'lsa, umumiy murakkablik O(n²) ga aylanadi.
2. **Konstantani mutlaqo e'tiborsiz qoldirish.** Nazariyada O(n) bo'lsa ham, 100·n amal amalda sekin bo'lishi mumkin.
3. **Faqat vaqtga qarash.** 10⁹ elementli massiv vaqtga emas, xotiraga sig'maydi.

## Xulosa

Big O — algoritmlarni solishtirish tili. Kod yozishdan oldin murakkablikni baholang va uni masala chegaralari bilan solishtiring: bu sizni "Time Limit Exceeded" xatosidan saqlaydi.

<!-- exercises -->
1. Quyidagi kodning murakkabligini aniqlang:
   ```python
   for i in range(n):
       j = 1
       while j < n:
           j *= 2
   ```
2. Massivda takrorlanuvchi element bor-yo'qligini (a) O(n²), (b) O(n log n) — saralash orqali, (c) o'rtacha O(n) — `set` yordamida tekshiradigan uchta yechim yozing.
3. n ≤ 10⁵ bo'lgan masala uchun O(n²) yechim 1 soniyaga sig'adimi? Hisoblab ko'rsating.
4. 1 dan n gacha yig'indini O(n) va O(1) da hisoblang.
