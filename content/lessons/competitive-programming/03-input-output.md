---json
{
  "id": "cp-input-output",
  "module": "pf-basics",
  "title": "Kiritish va chiqarish (Input / Output)",
  "summary": "Dastur foydalanuvchidan ma'lumot olishni o'rganadi. Python'da input() va print(), C++ da cin va cout bilan sonlar va matnlarni o'qish, bir qatorda bir nechta son kiritish va natijani chiroyli chiqarishni o'rganasiz.",
  "objectives": [
    "Klaviaturadan son va matn o'qish",
    "Bir qatorda berilgan bir nechta sonni o'qish",
    "Python'da input() matn qaytarishini tushunish va int() bilan songa aylantirish",
    "Natijani bo'sh joy yoki yangi qator bilan chiqarish"
  ],
  "tags": ["boshlang'ich", "input", "output", "cin", "cout"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 2,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "OnlineGDB — onlayn muharrir (pastdagi oynaga kirish ma'lumotini yozish mumkin)", "url": "https://www.onlinegdb.com/" }
  ],
  "references": [
    { "title": "Python Docs — input()", "url": "https://docs.python.org/3/library/functions.html#input" },
    { "title": "cppreference — std::cin", "url": "https://en.cppreference.com/w/cpp/io/cin" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Python'da `x = input()` dan keyin foydalanuvchi `5` kiritsa, x ning turi qanday bo'ladi?", "options": ["int (son)", "str (matn)", "float (kasr)", "bool"], "correctIndex": 1, "explanation": "`input()` har doim matn qaytaradi. Son kerak bo'lsa, `int(input())` deb yozish kerak." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Python'da bir qatorda berilgan ikki sonni (`3 4`) o'qishning to'g'ri usuli qaysi?", "options": ["a, b = input()", "a, b = int(input())", "a, b = map(int, input().split())", "a = b = input()"], "correctIndex": 2, "explanation": "`input().split()` qatorni bo'sh joy bo'yicha bo'laklarga ajratadi, `map(int, ...)` esa har bir bo'lakni songa aylantiradi." },
      { "id": "q3", "type": "multiple_choice", "prompt": "C++ da `int a, b;` ikki sonni o'qish uchun qaysi qator to'g'ri?", "options": ["cin << a << b;", "cin >> a >> b;", "cout >> a >> b;", "input(a, b);"], "correctIndex": 1, "explanation": "O'qishda `cin >>`, chiqarishda `cout <<` ishlatiladi. Strelkalar ma'lumot oqimi yo'nalishini ko'rsatadi." },
      { "id": "q4", "type": "true_false", "prompt": "C++ da `cin >> a >> b;` ikki son bitta qatorda bo'lsa ham, alohida qatorlarda bo'lsa ham to'g'ri o'qiydi.", "correctIndex": 0, "explanation": "To'g'ri. `cin` bo'sh joy va yangi qatorni bir xil — ajratuvchi sifatida qabul qiladi." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da `print(\"2\" + \"3\")` nima chiqaradi?", "acceptedAnswers": ["23"], "explanation": "Ikkala qiymat ham matn. Matnlarni `+` bilan qo'shish ularni yonma-yon yopishtiradi: \"23\"." }
    ]
  }
}
---
## Nega kiritish kerak?

Oldingi darsda qiymatlarni kodning ichiga o'zimiz yozdik: `a = 5`. Lekin haqiqiy dasturlar ma'lumotni **tashqaridan** oladi. Kalkulyator siz kiritgan sonlarni qo'shadi, o'yin siz bosgan tugmaga javob beradi.

- **Kiritish (input)** — dasturga ma'lumot berish.
- **Chiqarish (output)** — dastur natijasini ko'rsatish.

Olimpiada masalalarining hammasi shu sxema bo'yicha ishlaydi: **ma'lumotni o'qi → hisobla → javobni chiqar.**

## Python'da kiritish

```python
ism = input()
print("Salom,", ism)
```

Dastur ishga tushganda kutib turadi. Siz `Aziz` deb yozib Enter bossangiz, ekranda `Salom, Aziz` chiqadi.

`print` ichida vergul bilan ajratilgan qiymatlar orasiga avtomatik bo'sh joy qo'yiladi.

### Diqqat: input() har doim matn qaytaradi!

```python
a = input()      # foydalanuvchi 2 kiritdi
b = input()      # foydalanuvchi 3 kiritdi
print(a + b)     # 23 — 5 emas!
```

Nega 23? Chunki `a` va `b` — sonlar emas, `"2"` va `"3"` degan **matnlar**. Matnlarni `+` bilan qo'shish ularni yopishtiradi.

To'g'risi — `int()` bilan songa aylantirish:

```python
a = int(input())
b = int(input())
print(a + b)     # 5
```

Kasr son kerak bo'lsa — `float(input())`.

### Bir qatorda bir nechta son

Ko'pincha sonlar bitta qatorda, bo'sh joy bilan beriladi: `3 4`. Buning uchun:

```python
a, b = map(int, input().split())
print(a + b)
```

Bu qatorni bo'laklab tushunamiz:

1. `input()` — butun qatorni o'qiydi: `"3 4"`.
2. `.split()` — bo'sh joy bo'yicha ajratadi: `["3", "4"]`.
3. `map(int, ...)` — har bir bo'lakni songa aylantiradi: `3` va `4`.
4. `a, b = ...` — birinchisini `a` ga, ikkinchisini `b` ga yozadi.

Uchta son bo'lsa: `a, b, c = map(int, input().split())`.

## C++ da kiritish

C++ da kiritish uchun `cin` (o'qiladi "si-in") ishlatiladi:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}
```

- `int a, b;` — avval o'zgaruvchilarni yaratamiz;
- `cin >> a >> b;` — klaviaturadan ikki son o'qiymiz.

C++ ning qulay tomoni: sonlar bitta qatorda (`3 4`) yoki alohida qatorlarda bo'lishidan qat'i nazar, `cin` ularni bir xil o'qiydi. `int` turidagi o'zgaruvchiga son avtomatik son bo'lib tushadi.

**Strelkalarni eslab qolish:** ma'lumot qayerga oqayotganini ko'rsatadi.

- `cin >> a` — klaviaturadan `a` ga;
- `cout << a` — `a` dan ekranga.

## Chiroyli chiqarish

Ko'pincha javoblarni bo'sh joy bilan yoki alohida qatorlarda chiqarish kerak.

**Python:**

```python
a, b = 3, 4
print(a, b)          # 3 4
print(a + b, a * b)  # 7 12
print(a)
print(b)             # har biri alohida qatorda
```

**C++:**

```cpp
int a = 3, b = 4;
cout << a << " " << b << endl;          // 3 4
cout << a + b << " " << a * b << endl;  // 7 12
cout << a << "\n" << b << "\n";         // alohida qatorlarda
```

C++ da `" "` — bo'sh joy, `"\n"` yoki `endl` — yangi qator. Ularni yozishni unutsangiz, sonlar yopishib qoladi: `cout << 3 << 4;` → `34`.

## OnlineGDB'da qanday sinash kerak?

Kod ishga tushgach, pastdagi oynada kursor paydo bo'ladi. O'sha yerga kirish ma'lumotini yozib, Enter bosing.

## Keng tarqalgan xatolar

1. **Python'da `int()` ni unutish** — sonlar matn bo'lib qoladi.
2. **Bir qatordagi sonlarni alohida `input()` bilan o'qish.** `a = int(input())` butun qatorni (`"3 4"`) o'qiydi va xato beradi. `split()` dan foydalaning.
3. **C++ da strelka yo'nalishini adashtirish:** `cin << a` — xato, to'g'risi `cin >> a`.
4. **Ortiqcha matn chiqarish.** Olimpiadada `print("Javob:", s)` deb yozmang, faqat `print(s)`. Tekshiruvchi tizim ortiqcha so'zni xato deb hisoblaydi. Bu haqda keyingi darsda batafsil gaplashamiz.

## Xulosa

- Python: `int(input())` — bitta son; `map(int, input().split())` — bir qatordagi bir nechta son.
- C++: `cin >> a >> b;` — sonlar qanday joylashganidan qat'i nazar o'qiydi.
- Chiqarishda sonlar orasiga bo'sh joy yoki yangi qator qo'yishni unutmang.

<!-- exercises -->
1. Foydalanuvchining ismini o'qib, `Salom, <ism>!` deb chiqaring.
2. Bitta qatorda ikki son berilgan. Ularning ko'paytmasini chiqaring. Kirish: `6 7` → Chiqish: `42`.
3. Bitta qatorda uchta son berilgan. Ularning yig'indisini chiqaring. Kirish: `1 2 3` → Chiqish: `6`.
4. Bitta son `n` berilgan. Bitta qatorda bo'sh joy bilan `n`, uning ikki baravari va kvadratini chiqaring. Kirish: `5` → Chiqish: `5 10 25`.
