---json
{
  "id": "cp-what-is-programming",
  "module": "pf-intro",
  "title": "Dasturlash nima? Birinchi dasturimiz — \"Hello, World!\"",
  "summary": "Hech qachon kod yozmagan bo'lsangiz ham, shu yerdan boshlang. Dastur nima ekanini, kompyuter buyruqlarni qanday bajarishini tushunasiz va Python hamda C++ da birinchi dasturingizni ishga tushirasiz.",
  "objectives": [
    "Dastur va dasturlash tili nima ekanini oddiy so'zlar bilan tushuntirish",
    "Python va C++ farqini umumiy tushunish",
    "Onlayn muharrirda birinchi dasturni ishga tushirish",
    "Ekranga matn chiqarish (print / cout)"
  ],
  "tags": ["boshlang'ich", "python", "c++", "hello world"],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "OnlineGDB — brauzerda Python va C++ kodini ishga tushirish", "url": "https://www.onlinegdb.com/" },
    { "title": "Python rasmiy qo'llanmasi", "url": "https://docs.python.org/3/tutorial/" }
  ],
  "references": [
    { "title": "Python Docs — print()", "url": "https://docs.python.org/3/library/functions.html#print" },
    { "title": "cppreference — std::cout", "url": "https://en.cppreference.com/w/cpp/io/cout" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Dastur (programma) nima?", "options": ["Kompyuterning ekrani", "Kompyuter bajaradigan buyruqlar ketma-ketligi", "Internet sayti nomi", "Kompyuterning xotirasi"], "correctIndex": 1, "explanation": "Dastur — kompyuterga nima qilishni bosqichma-bosqich aytib beradigan buyruqlar ro'yxati." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Python'da ekranga matn chiqarish uchun qaysi buyruq ishlatiladi?", "options": ["cout", "print", "write", "show"], "correctIndex": 1, "explanation": "Python'da `print(\"...\")` ekranga matn chiqaradi. `cout` esa C++ da ishlatiladi." },
      { "id": "q3", "type": "true_false", "prompt": "C++ da har bir buyruq oxiriga nuqtali vergul ( ; ) qo'yiladi.", "correctIndex": 0, "explanation": "To'g'ri. C++ da `cout << \"Salom\";` kabi har bir buyruq `;` bilan tugaydi. Python'da bunday belgi kerak emas." },
      { "id": "q4", "type": "multiple_choice", "prompt": "`print(\"2 + 3\")` dasturi ekranga nima chiqaradi?", "options": ["5", "2 + 3", "\"2 + 3\"", "Xato beradi"], "correctIndex": 1, "explanation": "Qo'shtirnoq ichidagi narsa — oddiy matn. Kompyuter uni hisoblamaydi, xuddi o'zini chiqaradi: `2 + 3`." },
      { "id": "q5", "type": "short_answer", "prompt": "C++ dasturi qaysi funksiyadan boshlab bajariladi? (faqat nomini yozing)", "acceptedAnswers": ["main", "main()"], "explanation": "Har bir C++ dasturida `int main()` bo'ladi — kompyuter dasturni aynan shu yerdan bajara boshlaydi." }
    ]
  }
}
---
## Dasturlash nima?

Tasavvur qiling, siz do'stingizga choy damlashni o'rgatyapsiz:

1. Choynakka suv quy.
2. Suvni qaynat.
3. Choynakka choy sol.
4. Ustidan qaynoq suv quy.
5. 5 daqiqa kut.

Bu — **ko'rsatmalar ketma-ketligi**. Har bir qadam aniq va tartib muhim: suvni qaynatmasdan choy damlab bo'lmaydi.

**Dastur (programma)** ham xuddi shunday: kompyuterga nima qilishni qadam-baqadam aytib beradigan buyruqlar ro'yxati. **Dasturlash** esa shu buyruqlarni yozish jarayoni.

Kompyuter juda tez, lekin o'zi o'ylamaydi. U faqat aytilganini, aynan aytilgan tartibda bajaradi. Shuning uchun buyruqlar aniq bo'lishi kerak.

## Dasturlash tili nima?

Kompyuter o'zbek yoki ingliz tilini tushunmaydi. Biz u bilan maxsus tillarda "gaplashamiz" — ular **dasturlash tillari** deyiladi. Bu kursda ikkitasini ko'ramiz:

| | Python | C++ |
| --- | --- | --- |
| O'rganish | Juda oson, matni o'qilishi qulay | Biroz qiyinroq, qoidalari ko'proq |
| Tezlik | Sekinroq ishlaydi | Juda tez ishlaydi |
| Olimpiadalarda | Ko'p platformalarda ruxsat etilgan | Eng ko'p ishlatiladigan til |

**Qaysi birini tanlash kerak?** Hozircha bittasini tanlang va o'shani o'rganing. Har bir darsda ikkala tildagi kodni ham ko'rsatamiz. Bir tilni yaxshi o'rgansangiz, ikkinchisini o'rganish ancha oson bo'ladi.

## Kodni qayerda yozamiz?

Hech narsa o'rnatish shart emas. Brauzerda **OnlineGDB** saytini oching (havolasi pastda, "Manbalar" bo'limida):

1. Yuqori o'ng burchakdagi **Language** ro'yxatidan `Python 3` yoki `C++` ni tanlang.
2. Kodni oynaga yozing.
3. **Run** tugmasini bosing.
4. Natija pastdagi oynada chiqadi.

## Birinchi dastur: "Hello, World!"

Dasturchilar an'anasi bor: yangi tilni o'rganganda birinchi dastur ekranga **"Hello, World!"** ("Salom, Dunyo!") yozadi.

### Python'da

```python
print("Hello, World!")
```

Bor-yo'g'i bitta qator:

- `print` — "chiqar" degani. Qavs ichidagi narsani ekranga chiqaradi.
- `"Hello, World!"` — qo'shtirnoq ichidagi matn. Kompyuter uni xuddi o'zidek chiqaradi.

### C++ da

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!";
    return 0;
}
```

C++ da kod ko'proq, lekin qo'rqmang. Hozircha har bir qatorni "tayyor qolip" deb qabul qiling:

- `#include <iostream>` — ekranga chiqarish va klaviaturadan o'qish vositalarini ulaydi.
- `using namespace std;` — `std::cout` o'rniga qisqa qilib `cout` yozish imkonini beradi.
- `int main() { ... }` — dasturning **asosiy qismi**. Kompyuter shu yerdan boshlaydi.
- `cout << "Hello, World!";` — ekranga matn chiqaradi. Oxiridagi `;` (nuqtali vergul) majburiy.
- `return 0;` — "dastur muvaffaqiyatli tugadi" degan signal.

Keyingi darslarda biz faqat `main` ichidagi qismni o'zgartiramiz, qolgani har doim bir xil bo'ladi.

## Bir nechta qator chiqarish

```python
print("Salom!")
print("Men dasturlashni o'rganyapman.")
```

```cpp
cout << "Salom!" << endl;
cout << "Men dasturlashni o'rganyapman." << endl;
```

C++ da `endl` keyingi qatorga o'tkazadi (Enter bosgandek). Python'da har bir `print` o'zi yangi qatordan boshlaydi.

**Natija:**

```text
Salom!
Men dasturlashni o'rganyapman.
```

## Matn va son farqi

```python
print("2 + 3")   # ekranda: 2 + 3
print(2 + 3)     # ekranda: 5
```

Qo'shtirnoq ichida bo'lsa — **matn**, kompyuter uni hisoblamaydi. Qo'shtirnoqsiz yozilsa — kompyuter **hisoblaydi**.

`#` belgisidan keyingi yozuv **izoh** (komentariy) deyiladi. Kompyuter uni o'qimaydi, u odamlar uchun yoziladi. C++ da izoh `//` bilan boshlanadi.

## Boshlovchilarning keng tarqalgan xatolari

1. **Qo'shtirnoqni yopishni unutish:** `print("Salom)` — xato. Ochilgan qo'shtirnoq yopilishi kerak.
2. **C++ da `;` ni unutish:** `cout << "Salom"` — kompilyator xato beradi.
3. **Katta-kichik harf:** `Print("Salom")` ishlamaydi, to'g'risi `print`. Dasturlash tillari harflarning katta-kichikligini farqlaydi.
4. **Xato xabaridan qo'rqish.** Xato chiqishi — normal holat. Xabarni o'qing: odatda u qaysi qatorda nima noto'g'ri ekanini aytadi.

## Xulosa

- Dastur — kompyuter bajaradigan buyruqlar ketma-ketligi.
- Python o'rganish uchun oson, C++ esa tez ishlaydi va olimpiadalarda ko'p ishlatiladi.
- Ekranga matn chiqarish: Python'da `print("...")`, C++ da `cout << "...";`.
- Qo'shtirnoq ichidagi narsa — matn, qo'shtirnoqsiz `2 + 3` esa hisoblanadi.

<!-- exercises -->
1. OnlineGDB'da "Hello, World!" dasturini o'zingiz yozib, ishga tushiring.
2. Ekranga ismingizni, yoshingizni va sevimli faningizni **uchta alohida qatorda** chiqaring.
3. `print(10 * 5)` va `print("10 * 5")` dasturlarini ishga tushiring. Natijalar nega har xil?
4. Ataylab xato qiling: qo'shtirnoqni yopmang yoki C++ da `;` ni olib tashlang. Xato xabarini o'qing va tuzating.
