---json
{
  "id": "cp-if-else",
  "module": "pf-basics",
  "title": "Shart operatori: if va else",
  "summary": "Dastur qaror qabul qilishni o'rganadi: agar shart bajarilsa bir ish, aks holda boshqa ish. Taqqoslash belgilari (>, <, ==, !=), if va else, Python'dagi bo'sh joy (indentatsiya) va C++ dagi jingalak qavslar bilan tanishasiz.",
  "objectives": [
    "Taqqoslash amallarini (>, <, >=, <=, ==, !=) qo'llash",
    "if va else yordamida ikki yo'ldan birini tanlash",
    "Python'da indentatsiya, C++ da { } qoidalarini bilish",
    "Juft-toq va kattasini topish kabi masalalarni yechish"
  ],
  "tags": ["boshlang'ich", "if", "else", "shart", "python", "c++"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 4,
  "lastReviewedAt": "2026-12-12",
  "resources": [
    { "title": "Codeforces 4A — Watermelon (shart operatori uchun klassik masala)", "url": "https://codeforces.com/problemset/problem/4/A" }
  ],
  "references": [
    { "title": "Python Tutorial — if Statements", "url": "https://docs.python.org/3/tutorial/controlflow.html#if-statements" },
    { "title": "cppreference — if statement", "url": "https://en.cppreference.com/w/cpp/language/if" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Ikki qiymat tengligini tekshirish uchun qaysi belgi ishlatiladi?", "options": ["=", "==", "===", "!="], "correctIndex": 1, "explanation": "`==` — tenglikni tekshiradi. Bitta `=` esa o'zgaruvchiga qiymat yozadi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`n = 7` bo'lsa, qaysi shart bajariladi (rost bo'ladi)?", "options": ["n % 2 == 0", "n % 2 == 1", "n < 5", "n == 8"], "correctIndex": 1, "explanation": "7 ni 2 ga bo'lganda qoldiq 1 chiqadi, demak `n % 2 == 1` — rost. Bu son toq ekanini bildiradi." },
      { "id": "q3", "type": "true_false", "prompt": "Python'da if ichidagi buyruqlar bo'sh joy bilan surib (indent qilib) yozilishi shart.", "correctIndex": 0, "explanation": "To'g'ri. Python qaysi buyruqlar if ga tegishli ekanini aynan bo'sh joy (odatda 4 ta) orqali aniqlaydi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Quyidagi Python kodi `a = 3, b = 9` da nima chiqaradi?\n\nif a > b:\n    print(a)\nelse:\n    print(b)", "options": ["3", "9", "3 va 9", "Hech narsa"], "correctIndex": 1, "explanation": "3 > 9 — yolg'on, shuning uchun else qismi bajariladi va 9 chiqadi." },
      { "id": "q5", "type": "short_answer", "prompt": "\"Teng emas\" degan taqqoslash belgisini yozing (2 ta belgi).", "acceptedAnswers": ["!="], "explanation": "`!=` — teng emas. Masalan, `5 != 3` rost, `4 != 4` esa yolg'on." }
    ]
  }
}
---
## Hayotdagi shartlar

Biz har kuni shart asosida qaror qabul qilamiz:

- **Agar** yomg'ir yog'sa, soyabon olaman, **aks holda** olmayman.
- **Agar** bahom 5 bo'lsa, xursand bo'laman.

Dasturlar ham shunday ishlaydi. Buning uchun **shart operatori** — `if` ("agar") va `else` ("aks holda") ishlatiladi.

## Taqqoslash amallari

Shart — bu **rost** (`True`) yoki **yolg'on** (`False`) bo'ladigan ifoda. U taqqoslash orqali tuziladi:

| Belgi | Ma'nosi | Misol | Natija |
| --- | --- | --- | --- |
| `>` | katta | `5 > 3` | rost |
| `<` | kichik | `5 < 3` | yolg'on |
| `>=` | katta yoki teng | `5 >= 5` | rost |
| `<=` | kichik yoki teng | `4 <= 3` | yolg'on |
| `==` | teng | `4 == 4` | rost |
| `!=` | teng emas | `4 != 4` | yolg'on |

⚠️ **Eng ko'p uchraydigan xato:** `=` va `==` ni adashtirish.

- `x = 5` — "x ga 5 ni yoz";
- `x == 5` — "x 5 ga tengmi?" degan savol.

## if — "agar"

```python
yosh = int(input())
if yosh >= 18:
    print("Siz kattasiz")
print("Dastur tugadi")
```

Agar `18` yoki undan katta son kiritilsa, ikkala qator ham chiqadi. Kichik son kiritilsa, faqat `Dastur tugadi` chiqadi.

### Python'da indentatsiya (bo'sh joy)

Python qaysi qatorlar `if` ichida ekanini **bo'sh joy** orqali biladi:

- `if` qatori oxirida `:` (ikki nuqta) qo'yiladi;
- ichidagi qatorlar **4 ta bo'sh joy** bilan suriladi (Tab tugmasi ham bo'ladi);
- surilmagan qator `if` ga tegishli emas, u har doim bajariladi.

### C++ da

```cpp
#include <iostream>
using namespace std;

int main() {
    int yosh;
    cin >> yosh;
    if (yosh >= 18) {
        cout << "Siz kattasiz" << endl;
    }
    cout << "Dastur tugadi" << endl;
    return 0;
}
```

C++ da shart **oddiy qavs** `( )` ichiga yoziladi, `if` ga tegishli buyruqlar esa **jingalak qavslar** `{ }` ichida bo'ladi. Bo'sh joy bu yerda faqat chiroylilik uchun, lekin uni ham yozish yaxshi odat.

## else — "aks holda"

Shart yolg'on bo'lganda boshqa ish qilish uchun `else` ishlatiladi:

```python
n = int(input())
if n % 2 == 0:
    print("Juft")
else:
    print("Toq")
```

```cpp
int n;
cin >> n;
if (n % 2 == 0) {
    cout << "Juft" << endl;
} else {
    cout << "Toq" << endl;
}
```

Oldingi darsdan eslang: `n % 2` — 2 ga bo'lgandagi qoldiq. Qoldiq 0 bo'lsa, son juft.

`if` va `else` dan **faqat bittasi** bajariladi — hech qachon ikkalasi birga emas.

## Misol: ikki sonning kattasi

> Ikki butun son berilgan. Kattasini chiqaring.

```python
a, b = map(int, input().split())
if a > b:
    print(a)
else:
    print(b)
```

```cpp
int a, b;
cin >> a >> b;
if (a > b) {
    cout << a << endl;
} else {
    cout << b << endl;
}
```

Sonlar teng bo'lsa nima bo'ladi? `a > b` yolg'on, `else` ishlaydi va `b` chiqadi. Sonlar teng bo'lgani uchun bu baribir to'g'ri javob.

## Misol: o'tdi yoki o'tmadi

> O'quvchining test bali (0 dan 100 gacha) berilgan. 60 va undan yuqori bo'lsa `O'tdi`, aks holda `O'tmadi` deb chiqaring.

```python
ball = int(input())
if ball >= 60:
    print("O'tdi")
else:
    print("O'tmadi")
```

Bu yerda `>=` (katta **yoki teng**) muhim: aynan 60 bal olgan o'quvchi ham o'tadi.

## Keng tarqalgan xatolar

1. **`=` o'rniga `==`** — shartda doim `==` yozing.
2. **Python'da `:` ni unutish:** `if a > b` — xato, to'g'risi `if a > b:`.
3. **Bo'sh joylar aralash:** bir joyda 4 ta, boshqa joyda 2 ta bo'sh joy — Python xato beradi. Hamma joyda bir xil suring.
4. **`>` va `>=` ni adashtirish:** "60 va undan yuqori" — `>= 60`, "60 dan yuqori" — `> 60`.
5. **C++ da shartni qavssiz yozish:** `if a > b` — xato, to'g'risi `if (a > b)`.

## Xulosa

- Shart — rost yoki yolg'on bo'ladigan ifoda: `a > b`, `n % 2 == 0`.
- `if` — shart rost bo'lsa bajariladi; `else` — yolg'on bo'lsa.
- Python: `if shart:` va 4 ta bo'sh joy. C++: `if (shart) { ... }`.
- Tenglik — `==`, teng emas — `!=`.

<!-- exercises -->
1. Son berilgan. U musbat bo'lsa `Musbat`, aks holda `Musbat emas` deb chiqaring.
2. Son berilgan. U 5 ga bo'linsa `Ha`, bo'linmasa `Yo'q` deb chiqaring. (Maslahat: `% 5 == 0`.)
3. Ikki son berilgan. Kichigini chiqaring.
4. Yil berilgan. Agar u 2000 dan keyin bo'lsa `XXI asr`, aks holda `XXI asrdan oldin` deb chiqaring.
5. **Codeforces 4A "Watermelon":** tarvuz og'irligi w berilgan. Uni ikkita **juft** og'irlikdagi bo'lakka bo'lish mumkinmi? Masala shartini o'qing va yechishga urinib ko'ring. Maslahat: w = 2 holatini alohida o'ylang.
