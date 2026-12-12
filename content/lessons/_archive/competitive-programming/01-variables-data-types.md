---json
{
  "status": "draft",
  "id": "variables-and-data-types",
  "module": "pf-basics",
  "title": "O'zgaruvchilar va ma'lumot turlari (Python va C++)",
  "summary": "Har qanday dastur ma'lumot bilan ishlaydi: sonlar, matnlar, rost/yolg'on qiymatlar. Bu darsda o'zgaruvchi nima ekanini, ma'lumot turlari nima uchun kerakligini va Python bilan C++ da ular qanday farq qilishini o'rganasiz.",
  "objectives": [
    "O'zgaruvchi tushunchasini o'z so'zlaringiz bilan tushuntirish",
    "int, float/double, bool va string turlarini farqlash",
    "Python va C++ da o'zgaruvchi e'lon qilish",
    "Butun sonlarni bo'lish va to'lib ketish (overflow) xatolaridan qochish"
  ],
  "tags": ["python", "c++", "variables", "data types", "beginner"],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "Python rasmiy qo'llanmasi (Tutorial)", "url": "https://docs.python.org/3/tutorial/" },
    { "title": "cppreference: Fundamental types", "url": "https://en.cppreference.com/w/cpp/language/types" }
  ],
  "references": [
    { "title": "Python Docs — Built-in Types", "url": "https://docs.python.org/3/library/stdtypes.html" },
    { "title": "cppreference — Arithmetic types", "url": "https://en.cppreference.com/w/cpp/language/types" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Python'da `7 // 2` ifodasining natijasi nima?", "options": ["3.5", "3", "4", "1"], "correctIndex": 1, "explanation": "`//` — butun bo'lish operatori: kasr qismi tashlab yuboriladi (pastga yaxlitlanadi), shuning uchun 3." },
      { "id": "q2", "type": "multiple_choice", "prompt": "C++ da `int a = 7, b = 2;` bo'lsa, `a / b` nimaga teng?", "options": ["3.5", "3", "4", "Kompilyatsiya xatosi"], "correctIndex": 1, "explanation": "Ikkala operand ham int bo'lgani uchun C++ butun bo'lish bajaradi va natija 3 bo'ladi." },
      { "id": "q3", "type": "true_false", "prompt": "C++ da o'zgaruvchining turi dastur ishlayotganda o'zgarishi mumkin.", "correctIndex": 1, "explanation": "C++ statik tiplashgan til: tur kompilyatsiya vaqtida belgilanadi va o'zgarmaydi. Python'da esa bitta nom keyinroq boshqa turdagi qiymatga bog'lanishi mumkin." },
      { "id": "q4", "type": "multiple_choice", "prompt": "10⁹ · 10⁹ ko'paytmasini C++ da xavfsiz saqlash uchun qaysi tur mos?", "options": ["int", "short", "long long", "bool"], "correctIndex": 2, "explanation": "10¹⁸ int (taxminan 2.1·10⁹ gacha) ga sig'maydi. long long taxminan 9.2·10¹⁸ gacha qiymatni saqlaydi." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da o'zgaruvchi turini aniqlash uchun qaysi funksiya ishlatiladi? (faqat nomini yozing)", "acceptedAnswers": ["type", "type()"], "explanation": "`type(x)` x qiymatining turini qaytaradi, masalan `type(5)` → `<class 'int'>`." }
    ]
  }
}
---
## Ta'rif

**O'zgaruvchi (variable)** — bu qiymatni saqlash uchun nom berilgan joy. Uni ustiga yorliq yopishtirilgan quti deb tasavvur qiling: yorliq — o'zgaruvchi nomi, ichidagi narsa — qiymat.

**Ma'lumot turi (data type)** — qiymat qanday ko'rinishda ekanini va u bilan qanday amallar bajarish mumkinligini belgilaydi. Masalan, ikkita sonni qo'shish mumkin, lekin "salom" so'zini 3 ga bo'lib bo'lmaydi.

## Batafsil tushuntirish

Kompyuter xotirasi juda ko'p kichik kataklardan iborat. Dastur yozganda biz bu kataklarning manzillarini eslab qolmaymiz — buning o'rniga ularga `yosh`, `ism`, `ball` kabi tushunarli nomlar beramiz.

### Python: dinamik tiplash

Python'da turni alohida yozish shart emas — u qiymatdan avtomatik aniqlanadi:

```python
yosh = 16            # int — butun son
boy = 1.72           # float — kasr son
ism = "Aziza"        # str — satr (matn)
talaba = True        # bool — rost/yolg'on

print(type(yosh))    # <class 'int'>
print(ism, yosh)     # Aziza 16
```

### C++: statik tiplash

C++ da har bir o'zgaruvchining turi e'lon qilinganda yoziladi va keyin o'zgarmaydi:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int yosh = 16;
    double boy = 1.72;
    string ism = "Aziza";
    bool talaba = true;
    long long katta = 1000000000LL * 1000000000LL; // 10^18

    cout << ism << " " << yosh << "\n";
    cout << katta << "\n";
    return 0;
}
```

## Asosiy tushunchalar

| Tushuncha | Python | C++ | Izoh |
| --- | --- | --- | --- |
| Butun son | `int` (cheklanmagan) | `int`, `long long` | C++ da `int` odatda ±2.1·10⁹ oralig'ida |
| Kasr son | `float` | `double` | Ikkalasi ham taqribiy qiymat saqlaydi |
| Mantiqiy | `bool` (`True/False`) | `bool` (`true/false`) | Shartlarda ishlatiladi |
| Matn | `str` | `std::string` | Belgilar ketma-ketligi |

- **E'lon qilish (declaration)** — o'zgaruvchini yaratish.
- **Tayinlash (assignment)** — `=` belgisi orqali qiymat berish. Bu matematik tenglik emas: `x = x + 1` "x ni bittaga oshir" degani.
- **Turni o'zgartirish (casting)** — Python'da `int("42")`, C++ da `(double)a` yoki `static_cast<double>(a)`.

## Amaliy misollar

**1. Bo'lish farqi.** Ikki sonning o'rta arifmetigini topamiz:

```python
a, b = 7, 2
print(a / b)    # 3.5  — oddiy bo'lish har doim float beradi
print(a // b)   # 3    — butun bo'lish
print(a % b)    # 1    — qoldiq
```

```cpp
int a = 7, b = 2;
cout << a / b << "\n";           // 3 — ikkala operand int!
cout << (double)a / b << "\n";   // 3.5
cout << a % b << "\n";           // 1
```

**2. Kirish ma'lumotini o'qish.** Olimpiada masalalarida ma'lumot odatda standart kirishdan beriladi:

```python
n = int(input())          # bitta son
x, y = map(int, input().split())  # bir qatorda ikki son
```

```cpp
int n; cin >> n;
long long x, y; cin >> x >> y;
```

## Keng tarqalgan xatolar

1. **C++ da butun bo'lish.** `int` ni `int` ga bo'lganda kasr qism yo'qoladi. Kerak bo'lsa, birini `double` ga aylantiring.
2. **To'lib ketish (overflow).** `int a = 100000; a * a` — natija 10¹⁰, bu `int` ga sig'maydi va noto'g'ri son chiqadi. Katta hisob-kitoblarda `long long` ishlating.
3. **Satrni son deb o'ylash.** Python'da `input()` har doim `str` qaytaradi: `"2" + "3"` → `"23"`. Avval `int()` bilan aylantiring.
4. **Kasr sonlarni `==` bilan solishtirish.** `0.1 + 0.2 == 0.3` Python'da `False`. Kasrlarni kichik xatolik (epsilon) bilan solishtiring.

## Xulosa

O'zgaruvchi — qiymatga berilgan nom, ma'lumot turi esa bu qiymat bilan nima qilish mumkinligini belgilaydi. Python turni o'zi aniqlaydi, C++ esa uni oldindan yozishni talab qiladi. Olimpiada dasturlashida eng ko'p uchraydigan xatolar — butun bo'lish va overflow — shuning uchun sonlar qanchalik katta bo'lishi mumkinligini har doim oldindan baholang.

<!-- exercises -->
1. Foydalanuvchidan ikki butun son o'qib, ularning yig'indisi, ayirmasi, ko'paytmasi, butun bo'linmasi va qoldig'ini chiqaradigan dastur yozing (Python va C++ da).
2. `n` (1 ≤ n ≤ 10⁶) berilgan. 1 dan n gacha sonlar yig'indisini $\frac{n(n+1)}{2}$ formulasi bilan hisoblang. C++ da qaysi tur kerak bo'ladi va nega?
3. Haroratni Selsiydan Farengeytga o'tkazing: $F = C \cdot \frac{9}{5} + 32$. C++ da `9/5` yozsangiz nima bo'ladi? Tekshirib ko'ring.
4. **O'ylab ko'ring:** nima uchun Python'da `int` cheklanmagan, C++ da esa cheklangan? Bu tezlikka qanday ta'sir qiladi?
