---json
{
  "status": "draft",
  "id": "prefix-sum",
  "module": "pst-arrays",
  "title": "Prefix Sum: oraliq yig'indisini O(1) da hisoblash",
  "summary": "Massivning turli oraliqlari yig'indisini minglab marta so'rashsa, har safar qaytadan qo'shib chiqish juda sekin. Prefix sum — oldindan bir marta hisoblab qo'yib, keyin har bir so'rovga bir zumda javob berish texnikasi.",
  "objectives": [
    "Prefix sum massivini qurish",
    "[l, r] oraliq yig'indisini O(1) da topish",
    "Difference array g'oyasini tushunish",
    "Ikki o'lchamli prefix sum formulasini bilish"
  ],
  "tags": ["prefix sum", "arrays", "techniques", "difference array", "python", "c++"],
  "difficulty": "intermediate",
  "minutes": 30,
  "order": 3,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "CSES: Static Range Sum Queries", "url": "https://cses.fi/problemset/task/1646" },
    { "title": "USACO Guide: Prefix Sums", "url": "https://usaco.guide/silver/prefix-sums" }
  ],
  "references": [
    { "title": "Competitive Programmer's Handbook, 9-bob (Range queries)", "url": "https://cses.fi/book/book.pdf" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "p[0] = 0, p[i] = a[0] + … + a[i−1] bo'lsa, a[l..r] (0 dan indekslangan, ikkala chegara kiradi) yig'indisi qanday topiladi?", "options": ["p[r] − p[l]", "p[r+1] − p[l]", "p[r+1] − p[l+1]", "p[r] − p[l−1]"], "correctIndex": 1, "explanation": "p[r+1] — a[0..r] yig'indisi, p[l] — a[0..l−1] yig'indisi. Ayirmasi aynan a[l..r]." },
      { "id": "q2", "type": "multiple_choice", "prompt": "n elementli massiv va q ta oraliq so'rovi bo'lsa, prefix sum bilan umumiy murakkablik qanday?", "options": ["O(n·q)", "O(n + q)", "O(q log n)", "O(n²)"], "correctIndex": 1, "explanation": "Qurish O(n), har bir so'rov O(1): jami O(n + q)." },
      { "id": "q3", "type": "true_false", "prompt": "Oddiy prefix sum massiv elementlari tez-tez o'zgarib turadigan masalalar uchun ham eng yaxshi tanlov.", "correctIndex": 1, "explanation": "Har bir o'zgarishdan keyin prefix massivni qayta qurish O(n). Bunday holda Fenwick yoki Segment tree kabi tuzilmalar ishlatiladi." }
    ]
  }
}
---
## Ta'rif

**Prefix sum (yig'ma yig'indi)** massivi `p` — bu `p[i]` massivning dastlabki `i` ta elementi yig'indisiga teng bo'lgan massiv:

$$p[0] = 0, \qquad p[i] = a[0] + a[1] + \dots + a[i-1]$$

Shunda istalgan oraliq yig'indisi bitta ayirish bilan topiladi:

$$\text{sum}(l, r) = p[r+1] - p[l]$$

## Batafsil tushuntirish

Tasavvur qiling, har kungi tushumlar ro'yxati bor va sizdan "5-kundan 20-kungacha qancha tushum bo'lgan?" degan savol 100 000 marta so'raladi. Har safar sikl bilan qo'shsangiz — O(n·q) amal. Agar n = q = 10⁵ bo'lsa, bu 10¹⁰ — juda sekin.

Prefix sum bilan: avval bir marta O(n) da `p` ni quramiz, keyin har bir savolga O(1) da javob beramiz.

```text
a = [3, 1, 4, 1, 5, 9]
p = [0, 3, 4, 8, 9, 14, 23]

sum(2, 4) = a[2] + a[3] + a[4] = 4 + 1 + 5 = 10
          = p[5] - p[2]        = 14 - 4    = 10 ✓
```

## Kod misollari

**Python:**

```python
import sys
input = sys.stdin.readline

n, q = map(int, input().split())
a = list(map(int, input().split()))

p = [0] * (n + 1)
for i in range(n):
    p[i + 1] = p[i] + a[i]

out = []
for _ in range(q):
    l, r = map(int, input().split())   # 1 dan indekslangan, [l, r]
    out.append(p[r] - p[l - 1])
print("\n".join(map(str, out)))
```

**C++:**

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x; cin >> x;
        p[i] = p[i - 1] + x;      // long long — yig'indi katta bo'lishi mumkin
    }
    while (q--) {
        int l, r; cin >> l >> r;  // 1 dan indekslangan
        cout << p[r] - p[l - 1] << "\n";
    }
}
```

## Difference array — teskari g'oya

Agar masala "**[l, r] oraliqdagi barcha elementlarga v qo'shing**" degan ko'p amallardan iborat bo'lsa, **difference array** `d` ishlatiladi:

```python
d = [0] * (n + 1)
for l, r, v in amallar:      # 0 dan indekslangan, [l, r]
    d[l] += v
    d[r + 1] -= v

# yakuniy massiv — d ning prefix yig'indisi
joriy = 0
for i in range(n):
    joriy += d[i]
    a[i] += joriy
```

Har bir amal O(1), oxirida bitta O(n) o'tish.

## Ikki o'lchamli prefix sum

Matritsadagi to'g'ri to'rtburchak yig'indisi uchun:

$$P[i][j] = A[i-1][j-1] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]$$

$(r_1, c_1)$ dan $(r_2, c_2)$ gacha (1 dan indekslangan) yig'indi:

$$P[r_2][c_2] - P[r_1-1][c_2] - P[r_2][c_1-1] + P[r_1-1][c_1-1]$$

## Keng tarqalgan xatolar

1. **Indekslarni chalkashtirish** (0 yoki 1 dan boshlash). Bitta qoidani tanlang va unga amal qiling.
2. **Overflow.** 10⁵ ta 10⁹ ning yig'indisi 10¹⁴ — C++ da `long long` kerak.
3. **Python'da sekin kirish.** Ko'p so'rovlarda `sys.stdin.readline` ishlating.
4. **O'zgaruvchan massivga qo'llash.** Elementlar o'zgarsa, oddiy prefix sum yaroqsiz bo'ladi.

## Xulosa

Prefix sum — oddiy, ammo juda kuchli texnika: O(n) oldindan hisoblash evaziga har bir oraliq so'roviga O(1) da javob beradi. Uning "egizagi" difference array esa oraliqqa qo'shish amallarini O(1) da bajaradi.

<!-- exercises -->
1. Massiv va `k` berilgan. Uzunligi aynan `k` bo'lgan qism-massivlar orasidan maksimal yig'indini O(n) da toping.
2. Yig'indisi aynan `s` ga teng bo'lgan qism-massivlar sonini toping. *Maslahat: prefix sum + lug'at (dict / map).*
3. `n` ta lampa o'chiq. `m` ta amal: [l, r] oraliqdagi lampalar holatini teskarisiga o'zgartirish. Oxirida qaysilari yoniq? (difference array)
4. CSES'dagi [Static Range Sum Queries](https://cses.fi/problemset/task/1646) masalasini yeching.
