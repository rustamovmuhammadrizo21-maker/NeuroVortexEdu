---json
{
  "status": "draft",
  "id": "propositional-logic",
  "module": "mcs-discrete",
  "title": "Mantiq asoslari: mulohazalar va haqiqat jadvallari",
  "summary": "Har bir `if` sharti, qidiruv filtri va raqamli sxema mantiqqa asoslanadi. Bu darsda mulohaza nima ekanini, AND, OR, NOT va implikatsiya amallarini, haqiqat jadvallarini hamda De Morgan qonunlarini o'rganasiz va ularni dasturlashda qo'llashni ko'rasiz.",
  "objectives": [
    "Mulohaza (proposition) tushunchasini bilish",
    "AND, OR, NOT, XOR va implikatsiya amallarini qo'llash",
    "Haqiqat jadvalini tuzish",
    "De Morgan qonunlari bilan shartlarni soddalashtirish"
  ],
  "tags": ["logic", "discrete math", "boolean", "truth table", "de morgan"],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "MIT OCW 6.042J Mathematics for Computer Science", "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/" },
    { "title": "Khan Academy — Computing", "url": "https://www.khanacademy.org/computing" }
  ],
  "references": [
    { "title": "MIT OCW 6.042J — Mathematics for Computer Science (ma'ruzalar va kitob)", "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/" },
    { "title": "Python Docs — Boolean operations", "url": "https://docs.python.org/3/reference/expressions.html#boolean-operations" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "p = rost, q = yolg'on bo'lsa, p AND q nimaga teng?", "options": ["Rost", "Yolg'on"], "correctIndex": 1, "explanation": "AND faqat ikkala qism ham rost bo'lganda rost." },
      { "id": "q2", "type": "multiple_choice", "prompt": "p → q (agar p bo'lsa, u holda q) qachon yolg'on?", "options": ["p rost, q rost", "p rost, q yolg'on", "p yolg'on, q rost", "p yolg'on, q yolg'on"], "correctIndex": 1, "explanation": "Implikatsiya faqat shart bajarilib (p rost), natija bajarilmaganda (q yolg'on) yolg'on." },
      { "id": "q3", "type": "multiple_choice", "prompt": "De Morgan qonuniga ko'ra NOT (p OR q) nimaga teng?", "options": ["NOT p OR NOT q", "NOT p AND NOT q", "p AND q", "p OR q"], "correctIndex": 1, "explanation": "¬(p ∨ q) ≡ ¬p ∧ ¬q." },
      { "id": "q4", "type": "short_answer", "prompt": "3 ta mulohazali ifoda uchun haqiqat jadvalida nechta qator bo'ladi? (son bilan)", "acceptedAnswers": ["8"], "explanation": "Har bir mulohaza 2 qiymat oladi: 2³ = 8." }
    ]
  }
}
---
## Ta'rif

**Mulohaza (proposition)** — rost (**1**, *true*) yoki yolg'on (**0**, *false*) bo'la oladigan darak gap.

- *"Toshkent — O'zbekiston poytaxti."* — mulohaza (rost).
- *"5 > 8"* — mulohaza (yolg'on).
- *"Soat necha?"* — mulohaza emas (savol).
- *"x > 3"* — x noma'lum bo'lsa, mulohaza emas (predikat).

## Mantiqiy amallar

| Amal | Belgisi | Python | C++ | Ma'nosi |
| --- | --- | --- | --- | --- |
| Inkor (NOT) | ¬p | `not p` | `!p` | Teskari qiymat |
| Konyunksiya (AND) | p ∧ q | `p and q` | `p && q` | Ikkalasi ham rost |
| Dizyunksiya (OR) | p ∨ q | `p or q` | `p \|\| q` | Kamida bittasi rost |
| Istisno qiluvchi YOKI (XOR) | p ⊕ q | `p != q` | `p != q` | Aynan bittasi rost |
| Implikatsiya | p → q | `(not p) or q` | `!p \|\| q` | "Agar p bo'lsa, q" |

## Haqiqat jadvali

`n` ta mulohaza uchun $2^n$ ta qator bo'ladi.

| p | q | ¬p | p ∧ q | p ∨ q | p ⊕ q | p → q |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 |

### Implikatsiyani tushunish

*"Agar yomg'ir yog'sa (p), men soyabon olaman (q)."* Bu va'da **faqat** yomg'ir yog'ib, soyabon olmasam buziladi. Yomg'ir yog'masa, soyabon olsam ham, olmasam ham va'da buzilmagan — shuning uchun p = 0 bo'lgan qatorlarda natija 1.

## De Morgan qonunlari

$$\neg(p \land q) \equiv \neg p \lor \neg q$$
$$\neg(p \lor q) \equiv \neg p \land \neg q$$

**Dasturdagi misol.** "Foydalanuvchi admin ham, muallif ham **emas**":

```python
# Bir xil ma'noli ikki yozuv:
if not (role == "admin" or role == "contributor"):
    print("Ruxsat yo'q")

if role != "admin" and role != "contributor":
    print("Ruxsat yo'q")
```

## Haqiqat jadvalini kod bilan tuzish

```python
from itertools import product

print("p q | p→q  ¬(p∧q)  ¬p∨¬q")
for p, q in product([False, True], repeat=2):
    imp = (not p) or q
    a = not (p and q)
    b = (not p) or (not q)
    print(int(p), int(q), "|", int(imp), "    ", int(a), "     ", int(b))
# oxirgi ikki ustun har doim teng — De Morgan qonuni tasdiqlandi
```

## Muhim tushunchalar

- **Tavtologiya** — har doim rost ifoda: $p \lor \neg p$.
- **Ziddiyat** — har doim yolg'on ifoda: $p \land \neg p$.
- **Ekvivalentlik** — barcha qatorlarda bir xil natija beruvchi ifodalar.

## Keng tarqalgan xatolar

1. **Kundalik "yoki" ni XOR deb tushunish.** Mantiqdagi OR — "kamida bittasi", ikkalasi ham bo'lishi mumkin.
2. **Inkorni noto'g'ri tarqatish:** ¬(p ∧ q) ni ¬p ∧ ¬q deb yozish — xato, to'g'risi ¬p ∨ ¬q.
3. **p → q ni q → p bilan aralashtirish.** "Yomg'ir yog'sa, yo'l ho'l" rost bo'lsa ham, "yo'l ho'l bo'lsa, yomg'ir yoqqan" shart emas.

## Xulosa

Mantiq — rost/yolg'on qiymatlar bilan ishlash qoidalari. AND, OR, NOT, XOR va implikatsiya haqiqat jadvallari bilan aniq ta'riflanadi. De Morgan qonunlari murakkab shartlarni soddalashtiradi va dasturdagi xatolarni kamaytiradi.

<!-- exercises -->
1. $(p \lor q) \land \neg p$ uchun haqiqat jadvalini tuzing. U qachon rost?
2. $p \to q$ va $\neg q \to \neg p$ ekvivalent ekanini haqiqat jadvali bilan isbotlang.
3. Shartni De Morgan yordamida soddalashtiring: `not (age < 13 or not has_consent)`.
4. Kod yozing: 3 ta mulohaza uchun $(p \land q) \lor \neg r$ ning to'liq haqiqat jadvalini chiqaring (8 qator).
