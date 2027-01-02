---json
{
  "id": "cp-elif",
  "module": "pf-basics",
  "title": "Bir nechta shart: elif (else if)",
  "summary": "Ikki emas, uch va undan ko'p yo'ldan birini tanlash kerak bo'lsa nima qilamiz? Python'dagi elif bilan tanishasiz, shartlar tartibi nima uchun muhimligini tushunasiz va baho chiqarish, musbat-manfiy-nol kabi masalalarni yechasiz.",
  "objectives": [
    "elif / else if yordamida bir nechta holatni tekshirish",
    "Shartlar yuqoridan pastga tekshirilishini va faqat bittasi bajarilishini tushunish",
    "Shartlarni to'g'ri tartibda yozish",
    "Ichma-ich (nested) if dan foydalanish"
  ],
  "tags": ["boshlang'ich", "elif", "else if", "shart", "python"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 5,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=QbtLnFYLa2g",
  "resources": [
    { "title": "OnlineGDB — onlayn muharrir", "url": "https://www.onlinegdb.com/" }
  ],
  "references": [
    { "title": "Python Tutorial — if / elif / else", "url": "https://docs.python.org/3/tutorial/controlflow.html#if-statements" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Python'da `elif` qatori qanday belgi bilan tugaydi?", "options": [";", ":", ".", "Hech qanday belgi kerak emas"], "correctIndex": 1, "explanation": "`if`, `elif` va `else` qatorlari ikki nuqta `:` bilan tugaydi, ichidagi buyruqlar esa 4 ta bo'sh joy bilan suriladi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "`n = 0` bo'lsa, quyidagi kod nima chiqaradi?\n\nif n > 0:\n    print(\"Musbat\")\nelif n < 0:\n    print(\"Manfiy\")\nelse:\n    print(\"Nol\")", "options": ["Musbat", "Manfiy", "Nol", "Hech narsa"], "correctIndex": 2, "explanation": "0 > 0 ham, 0 < 0 ham yolg'on. Hech bir shart bajarilmagani uchun else ishlaydi: Nol." },
      { "id": "q3", "type": "true_false", "prompt": "if–elif–else zanjirida bir nechta shart rost bo'lsa, ularning hammasi bajariladi.", "correctIndex": 1, "explanation": "Noto'g'ri. Shartlar yuqoridan pastga tekshiriladi va birinchi rost chiqqani bajariladi, qolganlari o'tkazib yuboriladi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "`ball = 95` bo'lsa, bu kod nima chiqaradi?\n\nif ball >= 60:\n    print(3)\nelif ball >= 90:\n    print(5)\nelse:\n    print(2)", "options": ["5", "3", "2", "3 va 5"], "correctIndex": 1, "explanation": "Birinchi shart 95 >= 60 — rost, shuning uchun 3 chiqadi va qolganlari tekshirilmaydi. Shartlar tartibi noto'g'ri: kattasidan boshlash kerak edi." },
      { "id": "q5", "type": "short_answer", "prompt": "Python'da \"else if\" ning qisqa shakli qanday yoziladi? (bitta so'z)", "acceptedAnswers": ["elif"], "explanation": "`elif` — \"else if\" so'zlarining qisqartmasi." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nball = 75\nif ball >= 90:\n    print(5)\nelif ball >= 70:\n    print(4)\nelif ball >= 60:\n    print(3)\nelse:\n    print(2)", "options": ["5", "4 va 3", "4", "3"], "correctIndex": 2, "explanation": "75 >= 90 yolg'on, 75 >= 70 rost: 4 chiqadi va qolgan shartlar tekshirilmaydi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 10\nif n > 5:\n    print(\"A\")\nif n > 8:\n    print(\"B\")", "options": ["A va B", "Faqat B", "Hech narsa", "Faqat A"], "correctIndex": 0, "explanation": "Bu ikkita alohida `if`, ikkalasi ham tekshiriladi va ikkalasi ham rost." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 10\nif n > 5:\n    print(\"A\")\nelif n > 8:\n    print(\"B\")", "options": ["Faqat B", "A va B", "Hech narsa", "Faqat A"], "correctIndex": 3, "explanation": "Bu bitta zanjir. Birinchi shart rost, shuning uchun `elif` tekshirilmaydi." },
      { "id": "q9", "type": "true_false", "prompt": "`else n < 0:` yozuvi to'g'ri.", "correctIndex": 1, "explanation": "`else` shartsiz yoziladi. Shart kerak bo'lsa `elif` ishlatiladi." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Bitta `if` dan keyin nechta `elif` yozish mumkin?", "options": ["Ko'pi bilan ikkita", "Ko'pi bilan beshta", "Istalgancha", "Faqat bitta"], "correctIndex": 2, "explanation": "`elif` lar soni cheklanmagan." },
      { "id": "q11", "type": "multiple_choice", "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 7\nif n > 0:\n    if n % 2 == 0:\n        print(\"Musbat juft\")\n    else:\n        print(\"Musbat toq\")\nelse:\n    print(\"Musbat emas\")", "options": ["Hech narsa", "Musbat toq", "Musbat juft", "Musbat emas"], "correctIndex": 1, "explanation": "7 > 0 rost, ichki shartda 7 % 2 = 1, demak ichki `else` ishlaydi." },
      { "id": "q12", "type": "short_answer", "prompt": "`if–elif` zanjiridagi shartlarning hech biri rost bo'lmaganda bajariladigan kalit so'zni yozing.", "acceptedAnswers": ["else"], "explanation": "`else` eng oxirida turadi va hech bir shart bajarilmasa ishlaydi." }
    ]
  }
}
---
## Ikki yo'l yetmasa

Oldingi darsda `if` va `else` bilan ikki yo'ldan birini tanladik. Lekin ko'pincha yo'llar ko'proq bo'ladi:

- son **musbat**, **manfiy** yoki **nol**;
- baho **5**, **4**, **3** yoki **2**;
- svetofor **qizil**, **sariq** yoki **yashil**.

Buning uchun `elif` ishlatiladi. U "else if" so'zlarining qisqartmasi, ma'nosi: "aks holda, agar...".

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
2. **`elif` o'rniga `else if` yozish** — Python'da to'g'ri yozuv faqat `elif`.
3. **`else` dan keyin shart yozish:** `else n < 0:` — xato. `else` shartsiz bo'ladi, shart kerak bo'lsa — `elif`.
4. **Chegaralarni o'tkazib yuborish:** "70–89" uchun 70 ham, 89 ham kirishi kerak. Har doim chegaradagi qiymatlarni (69, 70, 89, 90) sinab ko'ring.

## Xulosa

- `if → elif → ... → else` — ko'p yo'ldan birini tanlaydi.
- Shartlar yuqoridan pastga tekshiriladi, **birinchi rost** chiqqani bajariladi.
- Chegaralarda shartlar tartibi hal qiluvchi.

<!-- exercises -->
1. Son berilgan. Musbat bo'lsa `Musbat`, manfiy bo'lsa `Manfiy`, nol bo'lsa `Nol` deb chiqaring.
2. Harorat berilgan. 0 dan past bo'lsa `Sovuq`, 0–20 oralig'ida `Salqin`, 21–30 oralig'ida `Iliq`, 30 dan yuqori bo'lsa `Issiq` deb chiqaring. Chegaralarni (0, 20, 21, 30, 31) sinab ko'ring.
3. Ikki son berilgan. Birinchisi katta bo'lsa `>`, kichik bo'lsa `<`, teng bo'lsa `=` belgisini chiqaring.
4. Hafta kuni raqami (1–7) berilgan. 1–5 bo'lsa `Ish kuni`, 6–7 bo'lsa `Dam olish kuni`, boshqa son bo'lsa `Xato` deb chiqaring.
5. Svetofor rangi matn bo'lib berilgan: `qizil`, `sariq` yoki `yashil`. Mos ravishda `To'xta`, `Tayyorlan`, `Yur` deb chiqaring.
6. Uchta son berilgan. Eng kattasini `if`, `elif`, `else` bilan toping. Kirish: `4 9 7` → Chiqish: `9`.
7. Oy raqami (1–12) berilgan. 12, 1, 2 uchun `Qish`, 3–5 uchun `Bahor`, 6–8 uchun `Yoz`, 9–11 uchun `Kuz` deb chiqaring.
8. Foydalanuvchi yoshi berilgan. 7 dan kichik bo'lsa `Bog'cha`, 7–17 bo'lsa `Maktab`, 18 va undan katta bo'lsa `Kattalar` deb chiqaring. 6, 7, 17, 18 da sinang.
9. Ikki son va amal belgisi (`+`, `-`, `*`) uch alohida qatorda berilgan. Natijani chiqaring, boshqa belgi kelsa `Xato` deb yozing.
10. Darsdagi baho dasturida shartlar tartibini ataylab o'zgartiring va 95 uchun nima chiqishini tushuntiring.
