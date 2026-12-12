---json
{
  "status": "draft",
  "id": "binary-search",
  "module": "ss-search",
  "title": "Binary Search (ikkilik qidiruv)",
  "summary": "Lug'atda so'z qidirganda uni birinchi sahifadan boshlab varaqlamaysiz — o'rtasini ochib, kerakli yarmiga o'tasiz. Binary search aynan shu g'oyani dasturlashga olib kiradi va saralangan massivda qidiruvni O(n) dan O(log n) ga tushiradi.",
  "objectives": [
    "Binary search qachon qo'llanishini aniqlash (saralangan yoki monoton qidiruv maydoni)",
    "Iterativ binary search ni xatosiz yozish",
    "lower_bound / bisect_left funksiyalaridan foydalanish",
    "\"Javob bo'yicha binary search\" g'oyasini tushunish"
  ],
  "tags": ["binary search", "searching", "algorithms", "python", "c++"],
  "difficulty": "beginner",
  "minutes": 35,
  "order": 2,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "CP-Algorithms: Binary search", "url": "https://cp-algorithms.com/num_methods/binary_search.html" },
    { "title": "Python bisect moduli", "url": "https://docs.python.org/3/library/bisect.html" }
  ],
  "references": [
    { "title": "cppreference — std::lower_bound", "url": "https://en.cppreference.com/w/cpp/algorithm/lower_bound" },
    { "title": "Competitive Programmer's Handbook, 3-bob", "url": "https://cses.fi/book/book.pdf" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "true_false", "prompt": "Binary search ixtiyoriy (saralanmagan) massivda ham to'g'ri ishlaydi.", "correctIndex": 1, "explanation": "Binary search faqat saralangan yoki monoton (shart bir nuqtadan keyin o'zgarmaydigan) qidiruv maydonida to'g'ri ishlaydi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "10⁶ elementli saralangan massivda binary search eng ko'pi bilan taxminan nechta qadam qiladi?", "options": ["~20", "~1000", "~500 000", "~10⁶"], "correctIndex": 0, "explanation": "log₂(10⁶) ≈ 20." },
      { "id": "q3", "type": "multiple_choice", "prompt": "`(lo + hi) // 2` o'rniga C++ da nega ba'zan `lo + (hi - lo) / 2` yoziladi?", "options": ["Tezroq ishlaydi", "Katta sonlarda overflow bo'lmasligi uchun", "Natija boshqacha chiqadi", "Kompilyator talab qiladi"], "correctIndex": 1, "explanation": "lo + hi int chegarasidan oshib ketishi mumkin; lo + (hi - lo) / 2 bu xavfni yo'qotadi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "a = [1, 3, 3, 5] uchun Python'da `bisect_left(a, 3)` nimani qaytaradi?", "options": ["0", "1", "2", "3"], "correctIndex": 1, "explanation": "bisect_left 3 dan kichik bo'lmagan birinchi element indeksini qaytaradi — 1." }
    ]
  }
}
---
## Ta'rif

**Binary search (ikkilik qidiruv)** — qidiruv oralig'ini har qadamda ikki baravar qisqartirib, kerakli qiymatni topadigan algoritm. Murakkabligi — $O(\log n)$.

> **Muhim shart:** binary search faqat **saralangan** massivda yoki umuman **monoton** qidiruv maydonida ishlaydi — ya'ni biror shart bir nuqtagacha "yolg'on", undan keyin doim "rost" bo'lishi (yoki aksincha) kerak.

## Batafsil tushuntirish

Saralangan massivda `x` ni qidiramiz. Oraliq `[lo, hi]`:

1. O'rtadagi indeks `mid` ni olamiz.
2. Agar `a[mid] == x` — topildi.
3. Agar `a[mid] < x` — `x` faqat o'ng yarmida bo'lishi mumkin: `lo = mid + 1`.
4. Aks holda chap yarmida: `hi = mid - 1`.
5. `lo > hi` bo'lsa — element yo'q.

Har qadamda oraliq yarmiga qisqaradi, shuning uchun 10⁶ ta elementda ~20 qadam yetarli.

### Diagramma

```text
x = 23
indeks:  0   1   2   3   4   5   6   7   8
a:      [2,  5,  8, 12, 16, 23, 38, 56, 72]
         lo              mid             hi    a[4]=16 < 23 → lo = 5
                             lo  mid     hi    a[6]=38 > 23 → hi = 5
                             lo=mid=hi         a[5]=23 = 23 → topildi!
```

## Kod misollari

**Python:**

```python
def binary_search(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        elif a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1   # topilmadi

print(binary_search([2, 5, 8, 12, 16, 23, 38], 23))  # 5
```

**C++:**

```cpp
int binarySearch(const vector<int>& a, int x) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;   // overflow'dan himoya
        if (a[mid] == x) return mid;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}
```

### Tayyor funksiyalar

```python
from bisect import bisect_left, bisect_right
a = [1, 3, 3, 5, 8]
print(bisect_left(a, 3))   # 1 — 3 dan kichik bo'lmagan birinchi joy
print(bisect_right(a, 3))  # 3 — 3 dan katta birinchi joy
print(bisect_right(a, 3) - bisect_left(a, 3))  # 2 — nechta 3 bor
```

```cpp
vector<int> a = {1, 3, 3, 5, 8};
auto it = lower_bound(a.begin(), a.end(), 3);   // >= 3 bo'lgan birinchi element
cout << (it - a.begin()) << "\n";               // 1
```

## Javob bo'yicha binary search

Binary search faqat massivda emas. Masalan: "kamida `k` ta mahsulot ishlab chiqarish uchun eng kam necha soat kerak?" Agar `t` soat yetarli bo'lsa, `t + 1` soat ham albatta yetarli — bu **monoton shart**. Demak, eng kichik yetarli `t` ni binary search bilan topish mumkin:

```python
def yetarlimi(t):          # t soatda nechta mahsulot chiqadi?
    return sum(t // v for v in mashinalar) >= k

lo, hi = 0, 10**18
while lo < hi:
    mid = (lo + hi) // 2
    if yetarlimi(mid):
        hi = mid           # mid ham javob bo'lishi mumkin
    else:
        lo = mid + 1
print(lo)
```

## Keng tarqalgan xatolar

1. **Saralanmagan massivda ishlatish** — natija noto'g'ri bo'ladi, xato xabari esa chiqmaydi.
2. **Cheksiz sikl.** `lo = mid` va `mid = (lo + hi) // 2` birga kelganda `lo + 1 == hi` holatida oraliq qisqarmaydi. Chegaralarni ehtiyotkorlik bilan tanlang.
3. **Off-by-one xatolar** — `<` va `<=`, `mid - 1` va `mid` ni aralashtirish. Kichik misolda (2–3 element) qo'lda tekshiring.
4. **Overflow** — C++ da `(lo + hi) / 2` katta sonlarda to'lib ketishi mumkin.

## Xulosa

Binary search qidiruv maydonini har qadamda yarmiga qisqartiradi va O(log n) da ishlaydi. Asosiy shart — saralanganlik yoki monotonlik. Uni nafaqat massivda, balki "eng kichik yetarli qiymat"ni topish masalalarida ham qo'llang.

<!-- exercises -->
1. Saralangan massivda `x` ning **birinchi** va **oxirgi** uchrash indekslarini O(log n) da toping.
2. Butun son `n` (0 ≤ n ≤ 10¹⁸) berilgan. $\lfloor\sqrt{n}\rfloor$ ni binary search bilan toping (kasr sonlarsiz).
3. Saralangan massivda `x` dan katta bo'lgan elementlar sonini toping.
4. **Javob bo'yicha qidiruv:** uzunliklari berilgan `n` ta yog'ochni bir xil uzunlikdagi kamida `k` bo'lakka kesish kerak. Bo'lakning maksimal butun uzunligini toping.
5. Mashq uchun: CSES Problem Set ([cses.fi/problemset](https://cses.fi/problemset/)) dagi "Sorting and Searching" bo'limidan binary search masalalarini toping va yeching.
