---json
{
  "status": "draft",
  "id": "stack-and-queue",
  "module": "ds-linear",
  "title": "Stack va Queue: LIFO va FIFO tuzilmalari",
  "summary": "Stack (stek) va Queue (navbat) — eng ko'p ishlatiladigan ma'lumotlar tuzilmalari. Brauzerdagi \"orqaga\" tugmasi, qavslarni tekshirish, printerdagi navbat va BFS algoritmi aynan shularga asoslangan. Bu darsda ularning ishlash prinsipi, amallari va Python hamda C++ dagi qo'llanishini o'rganasiz.",
  "objectives": [
    "LIFO va FIFO tamoyillarini tushuntirish",
    "Stack va queue asosiy amallari va murakkabligini bilish",
    "Python va C++ da tayyor tuzilmalardan to'g'ri foydalanish",
    "Qavslar muvozanati masalasini stack bilan yechish"
  ],
  "tags": ["data structures", "stack", "queue", "deque", "python", "c++"],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "Python Docs — collections.deque", "url": "https://docs.python.org/3/library/collections.html#collections.deque" },
    { "title": "cppreference — std::stack", "url": "https://en.cppreference.com/w/cpp/container/stack" }
  ],
  "references": [
    { "title": "cppreference — std::queue", "url": "https://en.cppreference.com/w/cpp/container/queue" },
    { "title": "Python Tutorial — Using lists as stacks and queues", "url": "https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Stack qaysi tamoyil bo'yicha ishlaydi?", "options": ["FIFO", "LIFO", "Tasodifiy", "Saralangan"], "correctIndex": 1, "explanation": "LIFO — Last In, First Out: oxirgi qo'shilgan element birinchi olinadi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Bo'sh stackka 1, 2, 3 ketma-ket qo'shildi, keyin ikki marta pop qilindi. Stack tepasida qaysi son qoldi?", "options": ["1", "2", "3", "Stack bo'sh"], "correctIndex": 0, "explanation": "3 va 2 olinadi, tepada 1 qoladi." },
      { "id": "q3", "type": "true_false", "prompt": "Python'da list.pop(0) bilan navbat (queue) qilish katta hajmda samarali.", "correctIndex": 1, "explanation": "list.pop(0) O(n), chunki barcha elementlar suriladi. collections.deque.popleft() O(1)." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Qavslar ketma-ketligi \"([)]\" to'g'rimi?", "options": ["Ha", "Yo'q"], "correctIndex": 1, "explanation": "'[' ochilgan, lekin ')' bilan yopilmoqda — juftlik mos emas. Stack aynan shuni aniqlaydi." }
    ]
  }
}
---
## Ta'rif

- **Stack (stek)** — **LIFO** (*Last In, First Out*) tamoyili: oxirgi qo'yilgan element birinchi olinadi. Ustma-ust qo'yilgan likopchalarni tasavvur qiling — faqat eng ustkisini olasiz.
- **Queue (navbat)** — **FIFO** (*First In, First Out*) tamoyili: birinchi kelgan birinchi xizmat oladi. Do'kondagi navbat kabi.

## Asosiy amallar va murakkablik

| Tuzilma | Amal | Vazifasi | Murakkablik |
| --- | --- | --- | --- |
| Stack | `push(x)` | Tepaga qo'shish | O(1) |
| Stack | `pop()` | Tepadagini olish | O(1) |
| Stack | `top()` | Tepadagini ko'rish | O(1) |
| Queue | `push(x)` / enqueue | Oxiriga qo'shish | O(1) |
| Queue | `pop()` / dequeue | Boshidan olish | O(1) |
| Queue | `front()` | Boshidagini ko'rish | O(1) |

```text
Stack:   push 1, push 2, push 3        Queue:  push 1, push 2, push 3
         ┌───┐                                 boshi → [1, 2, 3] ← oxiri
         │ 3 │ ← top (pop shu yerdan)          pop → 1 chiqadi
         │ 2 │
         │ 1 │
         └───┘
```

## Kod misollari

**Python:**

```python
# Stack — oddiy list yetarli
stack = []
stack.append(1); stack.append(2); stack.append(3)
print(stack.pop())   # 3
print(stack[-1])     # 2 (tepadagi)

# Queue — collections.deque ishlating
from collections import deque
q = deque()
q.append(1); q.append(2); q.append(3)
print(q.popleft())   # 1
print(q[0])          # 2 (boshidagi)
```

**C++:**

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    stack<int> st;
    st.push(1); st.push(2); st.push(3);
    cout << st.top() << "\n";  // 3
    st.pop();

    queue<int> q;
    q.push(1); q.push(2); q.push(3);
    cout << q.front() << "\n"; // 1
    q.pop();
}
```

## Real hayotdagi qo'llanish

| Stack | Queue |
| --- | --- |
| Brauzerdagi "Orqaga" tugmasi | Printer navbati |
| Matn muharriridagi "Undo" | Server so'rovlari navbati |
| Funksiya chaqiruvlari (call stack) | BFS — graf bo'ylab qidiruv |
| Qavslarni tekshirish | Vazifalarni rejalashtirish |

## Amaliy misol: qavslar muvozanati

> `()[]{}` belgilaridan iborat satr to'g'ri yopilganmi?

G'oya: ochuvchi qavsni stackka qo'yamiz; yopuvchi qavs kelganda tepadagi qavs unga mos bo'lishi kerak.

```python
def togrimi(s):
    juft = {")": "(", "]": "[", "}": "{"}
    st = []
    for ch in s:
        if ch in "([{":
            st.append(ch)
        else:
            if not st or st[-1] != juft[ch]:
                return False
            st.pop()
    return not st   # oxirida stack bo'sh bo'lishi kerak

print(togrimi("([]{})"))  # True
print(togrimi("([)]"))    # False
print(togrimi("(("))      # False
```

Murakkablik — O(n).

## Keng tarqalgan xatolar

1. **Bo'sh stack/queue dan olish.** C++ da `st.top()` bo'sh stackda aniqlanmagan xatti-harakatga olib keladi — avval `empty()` ni tekshiring.
2. **Python'da `list.pop(0)` bilan navbat qilish** — O(n). `deque.popleft()` ishlating.
3. **Qavslar masalasida oxirgi tekshiruvni unutish:** `"(("` uchun stack bo'sh emasligini tekshirish kerak.

## Xulosa

Stack — LIFO, queue — FIFO. Ikkalasida ham asosiy amallar O(1). Python'da stack uchun `list`, queue uchun `deque`; C++ da `std::stack` va `std::queue` ishlating. Ular ko'plab algoritmlarning, jumladan BFS va DFS ning asosi.

<!-- exercises -->
1. Satrni stack yordamida teskari tartibda chiqaring.
2. Brauzer tarixini simulyatsiya qiling: `visit url`, `back`, `forward` buyruqlari uchun ikkita stack ishlating.
3. Teskari Polsha yozuvidagi ifodani hisoblang: `3 4 + 2 *` → 14.
4. `n` kishi doira bo'ylab turibdi, har `k`-kishi chiqib ketadi (Iosif masalasi). Oxirgi qolgan kishini queue yordamida toping.
