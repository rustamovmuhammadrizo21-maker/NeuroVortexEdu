---json
{
  "id": "cp-if-else",
  "module": "pf-basics",
  "title": "Shart operatori: if va else",
  "summary": "Dastur qaror qabul qilishni o'rganadi: agar shart bajarilsa bir ish, aks holda boshqa ish. Taqqoslash belgilari (>, <, ==, !=), if va else hamda Python'dagi bo'sh joy (indentatsiya) qoidasi bilan tanishasiz.",
  "objectives": [
    "Taqqoslash amallarini (>, <, >=, <=, ==, !=) qo'llash",
    "if va else yordamida ikki yo'ldan birini tanlash",
    "Python'da indentatsiya (bo'sh joy) qoidasini bilish",
    "Juft-toq va kattasini topish kabi masalalarni yechish"
  ],
  "tags": ["boshlang'ich", "if", "else", "shart", "python"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 4,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=QbtLnFYLa2g",
  "resources": [
    { "title": "Codeforces 4A — Watermelon (shart operatori uchun klassik masala)", "url": "https://codeforces.com/problemset/problem/4/A" }
  ],
  "references": [
    { "title": "Python Tutorial — if Statements", "url": "https://docs.python.org/3/tutorial/controlflow.html#if-statements" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Ikki qiymat tengligini tekshirish uchun qaysi belgi ishlatiladi?", "options": ["=", "==", "===", "!="], "correctIndex": 1, "explanation": "`==` — tenglikni tekshiradi. Bitta `=` esa o'zgaruvchiga qiymat yozadi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`n = 7` bo'lsa, qaysi shart bajariladi (rost bo'ladi)?", "options": ["n % 2 == 0", "n % 2 == 1", "n < 5", "n == 8"], "correctIndex": 1, "explanation": "7 ni 2 ga bo'lganda qoldiq 1 chiqadi, demak `n % 2 == 1` — rost. Bu son toq ekanini bildiradi." },
      { "id": "q3", "type": "true_false", "prompt": "Python'da if ichidagi buyruqlar bo'sh joy bilan surib (indent qilib) yozilishi shart.", "correctIndex": 0, "explanation": "To'g'ri. Python qaysi buyruqlar if ga tegishli ekanini aynan bo'sh joy (odatda 4 ta) orqali aniqlaydi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Quyidagi Python kodi `a = 3, b = 9` da nima chiqaradi?\n\nif a > b:\n    print(a)\nelse:\n    print(b)", "options": ["3", "9", "3 va 9", "Hech narsa"], "correctIndex": 1, "explanation": "3 > 9 — yolg'on, shuning uchun else qismi bajariladi va 9 chiqadi." },
      { "id": "q5", "type": "short_answer", "prompt": "\"Teng emas\" degan taqqoslash belgisini yozing (2 ta belgi).", "acceptedAnswers": ["!="], "explanation": "`!=` — teng emas. Masalan, `5 != 3` rost, `4 != 4` esa yolg'on." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Qaysi yozuv `x` ga 5 qiymatini beradi?", "options": ["`x = 5`", "`x == 5`", "`x >= 5`", "`x != 5`"], "correctIndex": 0, "explanation": "Bitta `=` qiymat yozadi. `==` esa tenglikni tekshiradi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nyosh = 15\nif yosh >= 18:\n    print(\"Katta\")\nprint(\"Tamom\")", "options": ["Tamom", "Hech narsa", "Katta va Tamom", "Katta"], "correctIndex": 0, "explanation": "15 >= 18 yolg'on, `if` ichidagi qator o'tkaziladi. `Tamom` surilmagan, u har doim chiqadi." },
      { "id": "q8", "type": "multiple_choice", "prompt": "\"60 va undan yuqori\" sharti qanday yoziladi?", "options": ["`ball <= 60`", "`ball == 60`", "`ball >= 60`", "`ball > 60`"], "correctIndex": 2, "explanation": "`>=` katta yoki teng degani, 60 ning o'zi ham kiradi." },
      { "id": "q9", "type": "multiple_choice", "prompt": "Qaysi qator to'g'ri yozilgan?", "options": ["`if (a > b) then`", "`if a > b`", "`if a = b:`", "`if a > b:`"], "correctIndex": 3, "explanation": "`if` qatori ikki nuqta bilan tugaydi, tenglik esa `==` bilan tekshiriladi." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 8\nif n % 2 == 0:\n    print(\"Juft\")\nelse:\n    print(\"Toq\")", "options": ["0", "Juft", "Juft va Toq", "Toq"], "correctIndex": 1, "explanation": "8 % 2 = 0, shart rost, demak `Juft`." },
      { "id": "q11", "type": "true_false", "prompt": "`if` va `else` bloklarining ikkalasi ham bir vaqtda bajarilishi mumkin.", "correctIndex": 1, "explanation": "Ulardan faqat bittasi bajariladi: shart rost bo'lsa `if`, yolg'on bo'lsa `else`." },
      { "id": "q12", "type": "short_answer", "prompt": "`7 != 7` ifodasining qiymatini yozing (True yoki False).", "acceptedAnswers": ["False", "Yolg'on"], "explanation": "7 o'ziga teng, demak \"teng emas\" degan shart yolg'on." }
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

## else — "aks holda"

Shart yolg'on bo'lganda boshqa ish qilish uchun `else` ishlatiladi:

```python
n = int(input())
if n % 2 == 0:
    print("Juft")
else:
    print("Toq")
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

## Uchta holat bo'lsa-chi?

Son musbat, manfiy yoki nol bo'lishi mumkin, ya'ni holat ikkita emas, uchta. Bunday paytda `if` va `else` orasiga `elif` ("aks holda, agar") qo'shiladi:

```python
n = int(input())
if n > 0:
    print("Musbat")
elif n < 0:
    print("Manfiy")
else:
    print("Nol")
```

Python shartlarni **yuqoridan pastga** tekshiradi va birinchi rost chiqqan blokni bajaradi: `5` → `Musbat`, `-3` → `Manfiy`, `0` → `Nol`. `elif` haqida keyingi darsda batafsil gaplashamiz.

## Keng tarqalgan xatolar

1. **`=` o'rniga `==`** — shartda doim `==` yozing.
2. **Python'da `:` ni unutish:** `if a > b` — xato, to'g'risi `if a > b:`.
3. **Bo'sh joylar aralash:** bir joyda 4 ta, boshqa joyda 2 ta bo'sh joy — Python xato beradi. Hamma joyda bir xil suring.
4. **`>` va `>=` ni adashtirish:** "60 va undan yuqori" — `>= 60`, "60 dan yuqori" — `> 60`.

## Xulosa

- Shart — rost yoki yolg'on bo'ladigan ifoda: `a > b`, `n % 2 == 0`.
- `if` — shart rost bo'lsa bajariladi; `else` — yolg'on bo'lsa.
- Yozilishi: `if shart:`, ichidagi qatorlar 4 ta bo'sh joy bilan suriladi.
- Tenglik — `==`, teng emas — `!=`.

<!-- exercises -->
1. Son berilgan. U musbat bo'lsa `Musbat`, aks holda `Musbat emas` deb chiqaring.
2. Son berilgan. U 5 ga bo'linsa `Ha`, bo'linmasa `Yo'q` deb chiqaring. (Maslahat: `% 5 == 0`.)
3. Ikki son berilgan. Kichigini chiqaring.
4. Yil berilgan. Agar u 2000 dan keyin bo'lsa `XXI asr`, aks holda `XXI asrdan oldin` deb chiqaring.
5. **Codeforces 4A "Watermelon":** tarvuz og'irligi w berilgan. Uni ikkita **juft** og'irlikdagi bo'lakka bo'lish mumkinmi? Masala shartini o'qing va yechishga urinib ko'ring. Maslahat: w = 2 holatini alohida o'ylang.
6. Son berilgan. U juft bo'lsa `Juft`, aks holda `Toq` deb chiqaring. Kirish: `13` → Chiqish: `Toq`.
7. Ikki son berilgan. Ular teng bo'lsa `Teng`, aks holda `Teng emas` deb chiqaring.
8. Test bali berilgan. 60 va undan yuqori bo'lsa `O'tdi`, aks holda `O'tmadi` deb chiqaring. 59, 60 va 61 da sinab ko'ring.
9. Ikki son berilgan. Kattasidan kichigini ayirib chiqaring. Kirish: `4 10` → Chiqish: `6`.
10. Chipta 5000 so'm. Cho'ntakdagi pul berilgan. Yetsa qaytimni, yetmasa `Yetmaydi` so'zini chiqaring. Kirish: `8000` → Chiqish: `3000`.
