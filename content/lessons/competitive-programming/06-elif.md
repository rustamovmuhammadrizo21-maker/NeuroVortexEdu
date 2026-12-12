---json
{
  "id": "cp-elif",
  "module": "pf-basics",
  "title": "Bir nechta shart: elif (else if)",
  "summary": "Ikki emas, uch va undan ko'p yo'ldan birini tanlash kerak bo'lsa nima qilamiz? Python'dagi elif va C++ dagi else if bilan tanishasiz, shartlar tartibi nima uchun muhimligini tushunasiz va baho chiqarish, musbat-manfiy-nol kabi masalalarni yechasiz.",
  "objectives": [
    "elif / else if yordamida bir nechta holatni tekshirish",
    "Shartlar yuqoridan pastga tekshirilishini va faqat bittasi bajarilishini tushunish",
    "Shartlarni to'g'ri tartibda yozish",
    "Ichma-ich (nested) if dan foydalanish"
  ],
  "tags": ["boshlang'ich", "elif", "else if", "shart", "python", "c++"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 5,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "OnlineGDB — onlayn muharrir", "url": "https://www.onlinegdb.com/" }
  ],
  "references": [
    { "title": "Python Tutorial — if / elif / else", "url": "https://docs.python.org/3/tutorial/controlflow.html#if-statements" },
    { "title": "cppreference — if statement", "url": "https://en.cppreference.com/w/cpp/language/if" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "C++ da Python'dagi `elif` o'rniga nima yoziladi?", "options": ["elif", "elseif", "else if", "then"], "correctIndex": 2, "explanation": "C++ da `else if (shart) { ... }` deb yoziladi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`n = 0` bo'lsa, quyidagi kod nima chiqaradi?\n\nif n > 0:\n    print(\"Musbat\")\nelif n < 0:\n    print(\"Manfiy\")\nelse:\n    print(\"Nol\")", "options": ["Musbat", "Manfiy", "Nol", "Hech narsa"], "correctIndex": 2, "explanation": "0 > 0 ham, 0 < 0 ham yolg'on. Hech bir shart bajarilmagani uchun else ishlaydi: Nol." },
      { "id": "q3", "type": "true_false", "prompt": "if–elif–else zanjirida bir nechta shart rost bo'lsa, ularning hammasi bajariladi.", "correctIndex": 1, "explanation": "Noto'g'ri. Shartlar yuqoridan pastga tekshiriladi va birinchi rost chiqqani bajariladi, qolganlari o'tkazib yuboriladi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "`ball = 95` bo'lsa, bu kod nima chiqaradi?\n\nif ball >= 60:\n    print(3)\nelif ball >= 90:\n    print(5)\nelse:\n    print(2)", "options": ["5", "3", "2", "3 va 5"], "correctIndex": 1, "explanation": "Birinchi shart 95 >= 60 — rost, shuning uchun 3 chiqadi va qolganlari tekshirilmaydi. Shartlar tartibi noto'g'ri: kattasidan boshlash kerak edi." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da \"else if\" ning qisqa shakli qanday yoziladi? (bitta so'z)", "acceptedAnswers": ["elif"], "explanation": "`elif` — \"else if\" so'zlarining qisqartmasi." }
    ]
  }
}
---
## Ikki yo'l yetmasa

Oldingi darsda `if` va `else` bilan ikki yo'ldan birini tanladik. Lekin ko'pincha yo'llar ko'proq bo'ladi:

- son **musbat**, **manfiy** yoki **nol**;
- baho **5**, **4**, **3** yoki **2**;
- svetofor **qizil**, **sariq** yoki **yashil**.

Buning uchun `elif` (Python) yoki `else if` (C++) ishlatiladi. Ma'nosi: "aks holda, agar...".

## Tuzilishi

```python
if shart1:
    # shart1 rost bo'lsa
elif shart2:
    # shart1 yolg'on, shart2 rost bo'lsa
elif shart3:
    # oldingilar yolg'on, shart3 rost bo'lsa
else:
    # hech biri rost bo'lmasa
```

```cpp
if (shart1) {
    // ...
} else if (shart2) {
    // ...
} else if (shart3) {
    // ...
} else {
    // ...
}
```

Qoidalar:

- `elif` lar soni istalgancha bo'lishi mumkin;
- `else` majburiy emas, lekin bo'lsa — eng oxirida turadi;
- **faqat bitta** blok bajariladi — birinchi rost chiqqan shartniki.

## Misol 1: musbat, manfiy yoki nol

```python
n = int(input())
if n > 0:
    print("Musbat")
elif n < 0:
    print("Manfiy")
else:
    print("Nol")
```

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n > 0) {
        cout << "Musbat" << endl;
    } else if (n < 0) {
        cout << "Manfiy" << endl;
    } else {
        cout << "Nol" << endl;
    }
    return 0;
}
```

Kompyuter qanday ishlaydi (`n = -4` uchun):

1. `-4 > 0`? Yo'q → keyingisiga o'tamiz.
2. `-4 < 0`? Ha → `Manfiy` chiqaramiz va **to'xtaymiz**.

## Misol 2: ballni bahoga aylantirish

> Ball (0–100) berilgan. 90 va undan yuqori — 5, 70–89 — 4, 60–69 — 3, qolgani — 2.

```python
ball = int(input())
if ball >= 90:
    print(5)
elif ball >= 70:
    print(4)
elif ball >= 60:
    print(3)
else:
    print(2)
```

E'tibor bering: ikkinchi shartda `ball >= 70 and ball < 90` deb yozish shart emas. Agar dastur bu qatorga yetib kelgan bo'lsa, birinchi shart yolg'on bo'lgan, ya'ni ball 90 dan kichik ekani allaqachon ma'lum.

## Tartib juda muhim!

Xuddi shu masalani shartlar tartibini almashtirib yozamiz:

```python
ball = int(input())
if ball >= 60:      # ❌ noto'g'ri tartib
    print(3)
elif ball >= 70:
    print(4)
elif ball >= 90:
    print(5)
else:
    print(2)
```

95 kiritsak, nima chiqadi? `95 >= 60` — rost, shuning uchun **3** chiqadi. Qolgan shartlar umuman tekshirilmaydi!

**Qoida:** chegaralar bilan ishlaganda, shartlarni **eng kattasidan** (yoki eng toridan) boshlab yozing.

## if–elif va bir nechta alohida if farqi

```python
n = 10
if n > 5:
    print("A")
if n > 8:
    print("B")
```

Bu yerda ikkita **alohida** `if` bor. Ikkalasi ham tekshiriladi va ekranda `A`, keyin `B` chiqadi.

```python
n = 10
if n > 5:
    print("A")
elif n > 8:
    print("B")
```

Bu esa bitta zanjir: faqat `A` chiqadi.

## Ichma-ich (nested) if

`if` ichida yana `if` yozish mumkin:

```python
n = int(input())
if n > 0:
    if n % 2 == 0:
        print("Musbat juft son")
    else:
        print("Musbat toq son")
else:
    print("Musbat emas")
```

Python'da ichki `if` ning bloklari yana 4 ta bo'sh joy bilan, jami 8 ta bilan suriladi. Ichma-ich shartlar foydali, lekin juda chuqurlashib ketsa, kodni o'qish qiyinlashadi. Keyingi darsda ularni ko'pincha `and` bilan soddalashtirishni o'rganamiz.

## Keng tarqalgan xatolar

1. **Shartlar tartibi noto'g'ri** — yuqoridagi baho misolini eslang.
2. **C++ da `elif` deb yozish** — C++ da faqat `else if`.
3. **`else` dan keyin shart yozish:** `else n < 0:` — xato. `else` shartsiz bo'ladi, shart kerak bo'lsa — `elif`.
4. **Chegaralarni o'tkazib yuborish:** "70–89" uchun 70 ham, 89 ham kirishi kerak. Har doim chegaradagi qiymatlarni (69, 70, 89, 90) sinab ko'ring.

## Xulosa

- `if → elif → ... → else` — ko'p yo'ldan birini tanlaydi.
- Shartlar yuqoridan pastga tekshiriladi, **birinchi rost** chiqqani bajariladi.
- Chegaralarda shartlar tartibi hal qiluvchi.
- C++ da: `if (...) {} else if (...) {} else {}`.

<!-- exercises -->
1. Son berilgan. Musbat bo'lsa `Musbat`, manfiy bo'lsa `Manfiy`, nol bo'lsa `Nol` deb chiqaring.
2. Harorat berilgan. 0 dan past bo'lsa `Sovuq`, 0–20 oralig'ida `Salqin`, 21–30 oralig'ida `Iliq`, 30 dan yuqori bo'lsa `Issiq` deb chiqaring. Chegaralarni (0, 20, 21, 30, 31) sinab ko'ring.
3. Ikki son berilgan. Birinchisi katta bo'lsa `>`, kichik bo'lsa `<`, teng bo'lsa `=` belgisini chiqaring.
4. Hafta kuni raqami (1–7) berilgan. 1–5 bo'lsa `Ish kuni`, 6–7 bo'lsa `Dam olish kuni`, boshqa son bo'lsa `Xato` deb chiqaring.
