---json
{
  "status": "draft",
  "id": "primes-and-sieve",
  "module": "nt-primes",
  "title": "Tub sonlar va Eratosfen elagi",
  "summary": "Tub sonlar sonlar nazariyasining va kriptografiyaning asosi. Olimpiada masalalarida ko'pincha millionlab sonlar orasidan tub sonlarni tez topish kerak bo'ladi. Bu darsda tub sonni tekshirishning samarali usulini va Eratosfen elagi algoritmini o'rganasiz.",
  "objectives": [
    "Tub va murakkab sonlarni ta'riflash",
    "Tublikni O(√n) da tekshirish",
    "Eratosfen elagini yozish va uning murakkabligini bilish",
    "Elak yordamida sonni tub ko'paytuvchilarga ajratish"
  ],
  "tags": ["number theory", "primes", "sieve", "math", "python", "c++"],
  "difficulty": "intermediate",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "CP-Algorithms — Sieve of Eratosthenes", "url": "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html" },
    { "title": "CSES — Mathematics bo'limi", "url": "https://cses.fi/problemset/" }
  ],
  "references": [
    { "title": "CP-Algorithms — Sieve of Eratosthenes", "url": "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html" },
    { "title": "Competitive Programmer's Handbook, 21-bob (Number theory)", "url": "https://cses.fi/book/book.pdf" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "true_false", "prompt": "1 tub son hisoblanadi.", "correctIndex": 1, "explanation": "Tub son aynan ikkita turli bo'luvchiga (1 va o'ziga) ega. 1 ning bitta bo'luvchisi bor, shuning uchun u tub emas." },
      { "id": "q2", "type": "multiple_choice", "prompt": "n ning tubligini tekshirish uchun bo'luvchilarni qaysi songacha tekshirish yetarli?", "options": ["n − 1", "n / 2", "√n", "log n"], "correctIndex": 2, "explanation": "Agar n = a·b bo'lsa, a va b dan biri albatta √n dan katta emas." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Eratosfen elagining murakkabligi qanday?", "options": ["O(n²)", "O(n log log n)", "O(n√n)", "O(2ⁿ)"], "correctIndex": 1, "explanation": "Elak O(n log log n) vaqtda ishlaydi — amalda deyarli chiziqli." },
      { "id": "q4", "type": "short_answer", "prompt": "1 dan 30 gacha nechta tub son bor? (son bilan)", "acceptedAnswers": ["10"], "explanation": "2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — jami 10 ta." }
    ]
  }
}
---
## Ta'rif

- **Tub son** — 1 dan katta va faqat ikkita bo'luvchisi (1 va o'zi) bor natural son: 2, 3, 5, 7, 11, 13, …
- **Murakkab son** — 1 dan katta va tub bo'lmagan son: 4, 6, 8, 9, …
- **1** na tub, na murakkab.

**Arifmetikaning asosiy teoremasi:** 1 dan katta har bir natural son tub sonlar ko'paytmasi ko'rinishida yagona tarzda yoziladi. Masalan, $360 = 2^3 \cdot 3^2 \cdot 5$.

## Tublikni tekshirish: O(√n)

Agar $n = a \cdot b$ bo'lsa, $a$ va $b$ dan biri $\sqrt{n}$ dan oshmaydi. Shuning uchun bo'luvchilarni faqat $\sqrt{n}$ gacha tekshirish yetarli:

```python
def tubmi(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:      # i <= sqrt(n), kasr sonlarsiz
        if n % i == 0:
            return False
        i += 1
    return True

print([x for x in range(1, 31) if tubmi(x)])
# [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

$n = 10^{12}$ uchun ham bor-yo'g'i $10^6$ qadam.

## Eratosfen elagi

Agar **1 dan n gacha barcha** tub sonlar kerak bo'lsa, har birini alohida tekshirish sekin. Elak g'oyasi:

1. 2 dan n gacha barcha sonlarni "tub" deb belgilang.
2. Eng kichik belgilangan son `p` ni oling — u tub.
3. `p` ning barcha karralilarini (`p²` dan boshlab) "tub emas" deb o'chiring.
4. Keyingi o'chirilmagan songa o'ting va `p² > n` bo'lguncha takrorlang.

```text
2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20
p=2: 4, 6, 8, 10, 12, 14, 16, 18, 20 o'chiriladi
p=3: 9, 15 o'chiriladi (6, 12, 18 allaqachon o'chgan)
p=5: 25 > 20 — to'xtaymiz
Qolganlar: 2 3 5 7 11 13 17 19
```

Nega `p²` dan? Chunki `p` ning undan kichik karralilari (`2p`, `3p`, …) kichikroq tub sonlar tomonidan allaqachon o'chirilgan.

**Python:**

```python
def elak(n):
    tub = [True] * (n + 1)
    tub[0] = tub[1] = False
    p = 2
    while p * p <= n:
        if tub[p]:
            for k in range(p * p, n + 1, p):
                tub[k] = False
        p += 1
    return [i for i in range(n + 1) if tub[i]]

print(len(elak(10**6)))   # 78498
```

**C++:**

```cpp
vector<bool> tub(n + 1, true);
tub[0] = tub[1] = false;
for (long long p = 2; p * p <= n; p++)
    if (tub[p])
        for (long long k = p * p; k <= n; k += p)
            tub[k] = false;
```

Murakkablik: **O(n log log n)** vaqt, O(n) xotira. $n = 10^7$ gacha C++ da bemalol ishlaydi.

## Bonus: eng kichik tub bo'luvchi (SPF)

Elakda har bir son uchun uning eng kichik tub bo'luvchisini saqlasak, istalgan sonni O(log n) da ko'paytuvchilarga ajratish mumkin:

```python
def spf_elak(n):
    spf = list(range(n + 1))
    p = 2
    while p * p <= n:
        if spf[p] == p:
            for k in range(p * p, n + 1, p):
                if spf[k] == k:
                    spf[k] = p
        p += 1
    return spf

spf = spf_elak(1000)
x, kop = 360, []
while x > 1:
    kop.append(spf[x]); x //= spf[x]
print(kop)   # [2, 2, 2, 3, 3, 5]
```

## Keng tarqalgan xatolar

1. **1 ni tub deb hisoblash.**
2. **`i <= sqrt(n)` ni kasr son bilan yozish** — yaxlitlash xatolari. `i * i <= n` ishlating (C++ da `long long`).
3. **`p * p` overflow** — katta n da `int` yetmaydi.
4. **Juda katta n (10⁹) uchun elak** — xotiraga sig'maydi; bunday holda √n gacha tekshirish yoki segmentli elak kerak.

## Xulosa

Bitta sonni tekshirish uchun √n gacha bo'luvchilarni ko'rish yetarli. Ko'p sonlar uchun Eratosfen elagi barcha tub sonlarni O(n log log n) da topadi, SPF varianti esa tez ko'paytuvchilarga ajratish imkonini beradi.

<!-- exercises -->
1. 1 dan 100 gacha tub sonlarni elak bilan toping. Nechta chiqdi? (Javob: 25)
2. Berilgan n (n ≤ 10¹²) uchun barcha tub ko'paytuvchilarini √n usulida toping.
3. 10⁶ gacha bo'lgan "egizak tub sonlar" (farqi 2 ga teng juftliklar, masalan 11 va 13) sonini toping.
4. `q` ta so'rov: har bir so'rovda [l, r] oraliqdagi tub sonlar sonini toping. *Maslahat: elak + prefix sum.*
