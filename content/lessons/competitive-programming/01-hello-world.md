---json
{
  "id": "cp-what-is-programming",
  "module": "pf-intro",
  "title": "Dasturlash nima? Birinchi dasturimiz: \"Hello, World!\"",
  "summary": "Hech qachon kod yozmagan bo'lsangiz ham, shu yerdan boshlang. Dastur nima ekanini, kompyuter buyruqlarni qanday bajarishini tushunasiz va Python tilida birinchi dasturingizni ishga tushirasiz.",
  "objectives": [
    "Dastur va dasturlash tili nima ekanini oddiy so'zlar bilan tushuntirish",
    "Nima uchun Python'dan boshlashimizni tushunish",
    "Shu sahifadagi muharrirda birinchi dasturni ishga tushirish",
    "Ekranga matn chiqarish (print)"
  ],
  "tags": ["boshlang'ich", "python", "hello world"],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=2zTa270x4b8",
  "resources": [
    { "title": "OnlineGDB — brauzerda Python kodini ishga tushirish", "url": "https://www.onlinegdb.com/" },
    { "title": "Python rasmiy qo'llanmasi", "url": "https://docs.python.org/3/tutorial/" }
  ],
  "references": [
    { "title": "Python Docs — print()", "url": "https://docs.python.org/3/library/functions.html#print" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Dastur (programma) nima?", "options": ["Kompyuterning ekrani", "Kompyuter bajaradigan buyruqlar ketma-ketligi", "Internet sayti nomi", "Kompyuterning xotirasi"], "correctIndex": 1, "explanation": "Dastur — kompyuterga nima qilishni bosqichma-bosqich aytib beradigan buyruqlar ro'yxati." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Python'da ekranga matn chiqarish uchun qaysi buyruq ishlatiladi?", "options": ["echo", "print", "write", "show"], "correctIndex": 1, "explanation": "Python'da `print(\"...\")` ekranga matn chiqaradi." },
      { "id": "q3", "type": "true_false", "prompt": "Python'da `Print(\"Salom\")` (katta P harfi bilan) ham to'g'ri ishlaydi.", "correctIndex": 1, "explanation": "Noto'g'ri. Python katta va kichik harflarni farqlaydi: to'g'ri yozuv — `print`." },
      { "id": "q4", "type": "multiple_choice", "prompt": "`print(\"2 + 3\")` dasturi ekranga nima chiqaradi?", "options": ["5", "2 + 3", "\"2 + 3\"", "Xato beradi"], "correctIndex": 1, "explanation": "Qo'shtirnoq ichidagi narsa — oddiy matn. Kompyuter uni hisoblamaydi, xuddi o'zini chiqaradi: `2 + 3`." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da izoh (komentariy) qaysi belgi bilan boshlanadi?", "acceptedAnswers": ["#"], "explanation": "`#` belgisidan keyingi yozuvni kompyuter o'qimaydi — u odamlar uchun yoziladi." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(\"Salom!\")\nprint(\"Dunyo!\")", "options": ["Salom!Dunyo! bitta qatorda", "Faqat Dunyo!", "Salom! va Dunyo! ikki alohida qatorda", "Faqat Salom!"], "correctIndex": 2, "explanation": "Har bir `print` natijani yangi qatordan boshlaydi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(10 * 5)", "options": ["\"50\"", "50", "105", "10 * 5"], "correctIndex": 1, "explanation": "Qo'shtirnoq yo'q, shuning uchun kompyuter ifodani hisoblaydi: 10 * 5 = 50." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Qaysi qatorda xato bor?", "options": ["`print(2 + 3)`", "`print(\"Salom)`", "`print(\"2 + 3\")`", "`print(\"Salom\")`"], "correctIndex": 1, "explanation": "Ochilgan qo'shtirnoq yopilmagan. To'g'risi: `print(\"Salom\")`." },
      { "id": "q9", "type": "true_false", "prompt": "Kompyuter dasturdagi buyruqlarni aynan yozilgan tartibda bajaradi.", "correctIndex": 0, "explanation": "Kompyuter o'zi o'ylamaydi: u buyruqlarni birin-ketin, yozilgan tartibda bajaradi." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(\"Bir\")  # print(\"Ikki\")", "options": ["Bir", "Xato beradi", "Ikki", "Bir va Ikki"], "correctIndex": 0, "explanation": "`#` dan keyingi hamma narsa izoh, kompyuter uni o'qimaydi. Shuning uchun faqat `Bir` chiqadi." }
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

Kompyuter o'zbek yoki ingliz tilini tushunmaydi. Biz u bilan maxsus tillarda "gaplashamiz" — ular **dasturlash tillari** deyiladi. Dunyoda ular juda ko'p: Python, Java, JavaScript va boshqalar.

Bu kursda biz **Python** tilini o'rganamiz, chunki:

- uning yozuvi oddiy va ingliz tiliga yaqin, o'qish oson;
- birinchi dasturni bitta qatorda yozish mumkin;
- ko'plab olimpiada platformalarida (masalan, Codeforces) Python'da yechim yuborish mumkin.

Bir tilni yaxshi o'rgansangiz, keyinchalik boshqa tillarni o'rganish ancha oson bo'ladi.

## Kodni qayerda yozamiz?

Hech narsa o'rnatish shart emas, kod shu sahifaning o'zida ishlaydi:

1. Darsdagi kod misoli ostidagi **Ishga tushirish** tugmasini bosing.
2. Natija kodning pastida chiqadi.
3. Kodni o'zgartirib, tugmani yana bosing va natija qanday o'zgarganini ko'ring.
4. O'zingizning dasturingizni esa pastdagi **Amaliy mashqlar** bo'limidagi bo'sh muharrirda yozing.

## Birinchi dastur: "Hello, World!"

Dasturchilar an'anasi bor: yangi tilni o'rganganda birinchi dastur ekranga **"Hello, World!"** ("Salom, Dunyo!") yozadi.

```python
print("Hello, World!")
```

Bor-yo'g'i bitta qator:

- `print` — "chiqar" degani. Qavs ichidagi narsani ekranga chiqaradi.
- `"Hello, World!"` — qo'shtirnoq ichidagi matn. Kompyuter uni xuddi o'zidek chiqaradi.

## Bir nechta qator chiqarish

```python
print("Salom!")
print("Men dasturlashni o'rganyapman.")
```

Har bir `print` natijani yangi qatordan boshlaydi.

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

`#` belgisidan keyingi yozuv **izoh** (komentariy) deyiladi. Kompyuter uni o'qimaydi, u odamlar uchun yoziladi.

## Boshlovchilarning keng tarqalgan xatolari

1. **Qo'shtirnoqni yopishni unutish:** `print("Salom)` — xato. Ochilgan qo'shtirnoq yopilishi kerak.
2. **Qavsni unutish:** `print "Salom"` — xato. To'g'risi: `print("Salom")`.
3. **Katta-kichik harf:** `Print("Salom")` ishlamaydi, to'g'risi `print`. Dasturlash tillari harflarning katta-kichikligini farqlaydi.
4. **Xato xabaridan qo'rqish.** Xato chiqishi — normal holat. Xabarni o'qing: odatda u qaysi qatorda nima noto'g'ri ekanini aytadi.

## Xulosa

- Dastur — kompyuter bajaradigan buyruqlar ketma-ketligi.
- Python — o'rganish uchun oson va qulay til, kursni u bilan boshlaymiz.
- Ekranga matn chiqarish: `print("...")`.
- Qo'shtirnoq ichidagi narsa — matn, qo'shtirnoqsiz `2 + 3` esa hisoblanadi.

<!-- exercises -->
1. Pastdagi muharrirda "Hello, World!" dasturini o'zingiz yozib, ishga tushiring.
2. Ekranga ismingizni, yoshingizni va sevimli faningizni **uchta alohida qatorda** chiqaring.
3. `print(10 * 5)` va `print("10 * 5")` dasturlarini ishga tushiring. Natijalar nega har xil?
4. Ataylab xato qiling: qo'shtirnoqni yopmang yoki qavsni olib tashlang. Xato xabarini o'qing va tuzating.
5. Ekranga quyidagi uch qatorni aynan shu ko'rinishda chiqaring: `Bir`, `Ikki`, `Uch`.
6. Kompyuter yordamida hisoblang: `25 + 17`, `100 - 64`, `12 * 12`. Har birini alohida `print` bilan chiqaring (javoblar: 42, 36, 144).
7. Bitta dasturda avval `7 + 8` yozuvining o'zini, keyingi qatorda esa uning natijasini chiqaring.
8. Yozgan dasturingizning har bir qatoriga `#` bilan qisqa izoh qo'shing. Izohlar natijaga ta'sir qilmasligini tekshiring.
9. Xatoni toping va tuzating: `Print("Salom")`, `print "Salom"`, `print("Salom)`.
10. Yulduzchalar yordamida kichik uchburchak chizing: birinchi qatorda `*`, ikkinchisida `**`, uchinchisida `***`.
