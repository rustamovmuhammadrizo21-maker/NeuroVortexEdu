---json
{
  "status": "draft",
  "id": "dynamic-programming-intro",
  "module": "pst-dp",
  "title": "Dinamik dasturlashga kirish: Fibonacci misolida",
  "summary": "Dinamik dasturlash (DP) — katta masalani kichik, takrorlanuvchi qism-masalalarga ajratib, har birini faqat bir marta yechish usuli. Bu darsda memoization, tabulation, DP holati va o'tishlarni Fibonacci va zinapoya masalasi misolida o'rganasiz.",
  "objectives": [
    "Overlapping subproblems va optimal substructure tushunchalarini tushuntirish",
    "Memoization (yuqoridan pastga) va tabulation (pastdan yuqoriga) farqini bilish",
    "DP holati va o'tish formulasini yozish",
    "Eksponensial rekursiyani chiziqli vaqtga tushirish"
  ],
  "tags": ["dynamic programming", "dp", "recursion", "memoization", "python", "c++"],
  "difficulty": "intermediate",
  "minutes": 40,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "CSES Problem Set — Dynamic Programming", "url": "https://cses.fi/problemset/" },
    { "title": "AtCoder Educational DP Contest", "url": "https://atcoder.jp/contests/dp" }
  ],
  "references": [
    { "title": "Competitive Programmer's Handbook, 7-bob", "url": "https://cses.fi/book/book.pdf" },
    { "title": "MIT 6.006 — Dynamic Programming ma'ruzalari", "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Oddiy rekursiv `fib(n) = fib(n-1) + fib(n-2)` ning murakkabligi qanday?", "options": ["O(n)", "O(n²)", "Eksponensial (taxminan O(1.62ⁿ))", "O(log n)"], "correctIndex": 2, "explanation": "Bir xil qism-masalalar qayta-qayta hisoblanadi, chaqiruvlar soni eksponensial o'sadi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Memoization nima?", "options": ["Natijalarni jadvalga pastdan yuqoriga to'ldirish", "Rekursiyada hisoblangan natijani saqlab qo'yib, qayta hisoblamaslik", "Massivni saralash", "Xotirani tozalash"], "correctIndex": 1, "explanation": "Memoization — yuqoridan pastga yondashuv: rekursiya + kesh." },
      { "id": "q3", "type": "true_false", "prompt": "DP qo'llash uchun qism-masalalar takrorlanishi (overlapping subproblems) muhim.", "correctIndex": 0, "explanation": "Agar qism-masalalar takrorlanmasa, natijalarni saqlashdan foyda yo'q — bu oddiy divide and conquer bo'ladi." },
      { "id": "q4", "type": "short_answer", "prompt": "Zinapoyada bir qadamda 1 yoki 2 pog'ona ko'tarilish mumkin. 4 pog'onali zinapoyaga necha xil usulda chiqish mumkin? (son bilan)", "acceptedAnswers": ["5"], "explanation": "dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=dp[3]+dp[2]=5." }
    ]
  }
}
---
## Ta'rif

**Dinamik dasturlash (Dynamic Programming, DP)** — masalani kichikroq qism-masalalarga bo'lib, har bir qism-masalani **faqat bir marta** yechib, natijasini saqlab qo'yadigan usul.

DP ikki shart bajarilganda ishlaydi:

1. **Overlapping subproblems (takrorlanuvchi qism-masalalar)** — bir xil kichik masala qayta-qayta uchraydi.
2. **Optimal substructure (optimal qism-tuzilma)** — katta masalaning javobi kichik masalalar javoblaridan quriladi.

## Muammo: oddiy rekursiya

Fibonacci sonlari: $F(0)=0,\ F(1)=1,\ F(n)=F(n-1)+F(n-2)$.

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

`fib(5)` chaqiruvlar daraxti:

```text
                fib(5)
            /          \
        fib(4)          fib(3)
       /     \          /    \
   fib(3)   fib(2)   fib(2)  fib(1)
   /   \
fib(2) fib(1)   ...
```

`fib(3)` ikki marta, `fib(2)` uch marta hisoblanadi. `fib(50)` uchun chaqiruvlar soni milliardlab — bu eksponensial vaqt.

## Yechim 1: Memoization (yuqoridan pastga)

Har bir natijani birinchi marta hisoblaganda saqlab qo'yamiz:

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(90))   # bir zumda: 2880067194370816120
```

Har bir `n` faqat bir marta hisoblanadi → **O(n)**.

## Yechim 2: Tabulation (pastdan yuqoriga)

Jadvalni kichik qiymatlardan boshlab to'ldiramiz — rekursiya yo'q:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n = 90;
    vector<long long> dp(n + 1);
    dp[0] = 0; dp[1] = 1;
    for (int i = 2; i <= n; i++)
        dp[i] = dp[i - 1] + dp[i - 2];   // o'tish (transition)
    cout << dp[n] << "\n";
}
```

## DP holati va o'tish

DP masalasini yechishda doim uchta savolga javob bering:

| Savol | Fibonacci uchun |
| --- | --- |
| **Holat (state)** — `dp[i]` nimani bildiradi? | `dp[i]` = i-Fibonacci soni |
| **O'tish (transition)** — `dp[i]` qanday hisoblanadi? | `dp[i] = dp[i-1] + dp[i-2]` |
| **Boshlang'ich qiymatlar (base cases)** | `dp[0] = 0`, `dp[1] = 1` |

## Amaliy misol: zinapoya masalasi

`n` pog'onali zinapoya. Bir qadamda 1 yoki 2 pog'ona ko'tarilish mumkin. Necha xil usul bor?

- **Holat:** `dp[i]` — i-pog'onaga chiqish usullari soni.
- **O'tish:** i-pog'onaga yo (i−1) dan, yo (i−2) dan kelinadi: `dp[i] = dp[i-1] + dp[i-2]`.
- **Boshlang'ich:** `dp[0] = 1` (hech qayerga bormaslik — bitta usul), `dp[1] = 1`.

```python
def usullar(n):
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(1, n + 1):
        dp[i] = dp[i - 1] + (dp[i - 2] if i >= 2 else 0)
    return dp[n]

print(usullar(4))   # 5
```

Ko'rib turganingizdek, bu ham aslida Fibonacci! DP ko'pincha turli masalalar ortidagi umumiy tuzilmani ko'rishga yordam beradi.

## Keng tarqalgan xatolar

1. **Holatni noaniq ta'riflash.** `dp[i]` nimani anglatishini so'z bilan yozmasdan kod yozish — eng ko'p uchraydigan xato.
2. **Boshlang'ich qiymatlarni unutish** yoki noto'g'ri berish.
3. **Python'da chuqur rekursiya.** Standart rekursiya chegarasi ~1000. Katta `n` uchun tabulation ishlating.
4. **Overflow.** Usullar soni juda tez o'sadi — ko'p masalalarda javob `10⁹ + 7` ga bo'lgandagi qoldiq so'raladi.

## Xulosa

DP = rekursiv fikrlash + natijalarni saqlash. Avval holatni ta'riflang, so'ng o'tish formulasini va boshlang'ich qiymatlarni yozing. Memoization tabiiyroq, tabulation esa odatda tezroq va rekursiya chegarasiga duch kelmaydi.

<!-- exercises -->
1. Zinapoya masalasini 1, 2 **yoki 3** pog'onali qadamlar uchun yeching.
2. Tangalar: qiymatlari `c₁, …, cₖ` bo'lgan tangalar bilan `x` summani yig'ishning minimal tangalar sonini toping. Holat va o'tishni avval so'z bilan yozing.
3. Fibonacci'ni O(1) qo'shimcha xotira bilan hisoblang (faqat ikkita oxirgi qiymatni saqlang).
4. AtCoder [Educational DP Contest](https://atcoder.jp/contests/dp) dagi A (Frog 1) masalasini yeching.
