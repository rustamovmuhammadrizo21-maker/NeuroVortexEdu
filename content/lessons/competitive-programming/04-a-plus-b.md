---json
{
  "id": "cp-a-plus-b",
  "module": "pf-basics",
  "title": "Birinchi masala: A + B va tekshiruvchi tizim qanday ishlaydi",
  "summary": "Olimpiada masalasi qanday tuzilgan, uni qanday o'qish kerak va tekshiruvchi tizim (online judge) yechimingizni qanday baholaydi. Klassik A + B masalasini qadam-baqadam yechib, natijalar (Accepted, Wrong Answer va boshqalar) nimani anglatishini o'rganasiz.",
  "objectives": [
    "Masala shartining qismlarini (shart, kirish, chiqish, misollar) ajrata olish",
    "A + B masalasini Python'da yechish",
    "Tekshiruvchi tizim javoblarini (AC, WA, CE, TLE, RE) tushunish",
    "Javobni aynan talab qilingan formatda chiqarish"
  ],
  "tags": ["boshlang'ich", "a+b", "online judge", "olimpiada"],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 3,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=2RIlgFkub-E",
  "resources": [
    { "title": "Timus Online Judge — 1000. A+B Problem", "url": "https://acm.timus.ru/problem.aspx?space=1&num=1000" },
    { "title": "AtCoder — Practice contest (Welcome to AtCoder)", "url": "https://atcoder.jp/contests/practice/tasks/practice_1" }
  ],
  "references": [
    { "title": "Codeforces — platforma haqida", "url": "https://codeforces.com/" }
  ],
  "quiz": {
    "passingScore": 60,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Tekshiruvchi tizim \"Accepted\" (AC) desa, bu nimani bildiradi?", "options": ["Kod kompilyatsiya bo'lmadi", "Yechim barcha testlardan to'g'ri o'tdi", "Javob noto'g'ri", "Vaqt yetmadi"], "correctIndex": 1, "explanation": "Accepted — eng yaxshi natija: dastur barcha testlarda to'g'ri javob berdi va vaqt chegarasiga sig'di." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Masala ikki sonning yig'indisini so'raydi. Qaysi Python yechimi \"Wrong Answer\" olishi mumkin?", "options": ["print(a + b)", "print(\"Javob:\", a + b)", "print(b + a)", "print(sum([a, b]))"], "correctIndex": 1, "explanation": "Tizim chiqishni misoldagi javob bilan solishtiradi. \"Javob:\" degan ortiqcha so'z tufayli chiqish mos kelmaydi va Wrong Answer bo'ladi." },
      { "id": "q3", "type": "multiple_choice", "prompt": "\"Compilation Error\" odatda nima sababdan chiqadi?", "options": ["Javob noto'g'ri", "Kodda sintaksis xatosi bor (masalan, qavs yopilmagan)", "Dastur juda sekin", "Internet uzildi"], "correctIndex": 1, "explanation": "Tizim kodni tushuna olmasa — masalan, qavs yoki qo'shtirnoq yopilmagan bo'lsa — dastur umuman ishga tushmaydi." },
      { "id": "q4", "type": "true_false", "prompt": "Misoldagi testdan o'tgan yechim har doim Accepted oladi.", "correctIndex": 1, "explanation": "Noto'g'ri. Tizimda yashirin testlar ko'p. Misoldan o'tish yaxshi belgi, lekin kafolat emas." },
      { "id": "q5", "type": "short_answer", "prompt": "Vaqt chegarasidan oshib ketgan yechimga beriladigan natijaning qisqartmasini yozing (3 harf).", "acceptedAnswers": ["TLE", "Time Limit Exceeded"], "explanation": "TLE — Time Limit Exceeded: dastur belgilangan vaqtdan (masalan, 1 soniyadan) uzoq ishladi." },
      { "id": "q6", "type": "multiple_choice", "prompt": "Masalaning qaysi qismi dasturga nima va qanday shaklda berilishini aytadi?", "options": ["Vaqt chegarasi", "Chiqish ma'lumotlari", "Masala nomi", "Kirish ma'lumotlari"], "correctIndex": 3, "explanation": "\"Kirish ma'lumotlari\" qismida nima berilishi va uning joylashuvi yoziladi." },
      { "id": "q7", "type": "multiple_choice", "prompt": "Dastur ishlash paytida 0 ga bo'lib, to'xtab qoldi. Qaysi natija chiqadi?", "options": ["Compilation Error (CE)", "Time Limit Exceeded (TLE)", "Accepted (AC)", "Runtime Error (RE)"], "correctIndex": 3, "explanation": "Ishlash paytidagi xato Runtime Error deyiladi." },
      { "id": "q8", "type": "multiple_choice", "prompt": "Cheklov `1 ≤ A, B ≤ 1000` nimani bildiradi?", "options": ["Masalada 1000 ta test bor", "A va B ning har biri 1 dan 1000 gacha bo'ladi", "Javob 1000 dan oshmaydi", "Dastur 1000 soniya ishlaydi"], "correctIndex": 1, "explanation": "Cheklovlar kirishdagi sonlar qaysi oraliqda bo'lishini aytadi. Javob esa 2000 gacha bo'lishi mumkin." },
      { "id": "q9", "type": "true_false", "prompt": "`input(\"Sonni kiriting: \")` deb yozilgan so'rov matni tekshiruvchi tizimda Wrong Answer'ga sabab bo'lishi mumkin.", "correctIndex": 0, "explanation": "So'rov matni ham ekranga chiqadi va javobga qo'shilib ketadi. `input()` ichiga matn yozmang." },
      { "id": "q10", "type": "multiple_choice", "prompt": "Bitta qatorda `100 250` kiritildi. Kod nima chiqaradi?\n\na, b = map(int, input().split())\nprint(a + b)", "options": ["100 250", "Xato beradi", "350", "100250"], "correctIndex": 2, "explanation": "Ikkala bo'lak songa aylanadi va qo'shiladi: 100 + 250 = 350." },
      { "id": "q11", "type": "multiple_choice", "prompt": "`a = int(input())` qatoriga `3 4` kiritilsa nima bo'ladi?", "options": ["a = 3 bo'ladi", "Xato chiqadi", "a = 34 bo'ladi", "a = 7 bo'ladi"], "correctIndex": 1, "explanation": "`input()` butun qatorni o'qiydi, `int(\"3 4\")` esa ValueError beradi. `split()` kerak." },
      { "id": "q12", "type": "short_answer", "prompt": "Javobi noto'g'ri yechimga beriladigan natijaning qisqartmasini yozing (2 harf).", "acceptedAnswers": ["WA", "Wrong Answer"], "explanation": "WA: Wrong Answer, ya'ni qaysidir testda javob noto'g'ri." }
    ]
  }
}
---
## Olimpiada masalasi qanday ko'rinadi?

Har qanday masala deyarli bir xil qismlardan iborat. Keling, eng mashhur birinchi masalani ko'ramiz.

> **A + B masalasi**
>
> Ikki butun son A va B berilgan. Ularning yig'indisini toping.
>
> **Kirish ma'lumotlari:** bitta qatorda bo'sh joy bilan ajratilgan ikki butun son A va B (1 ≤ A, B ≤ 1000).
>
> **Chiqish ma'lumotlari:** bitta son — A + B.
>
> | Kirish | Chiqish |
> | --- | --- |
> | `3 4` | `7` |

Qismlarni ajratamiz:

1. **Shart** — nima qilish kerakligi.
2. **Kirish ma'lumotlari (Input)** — dasturga nima va qanday shaklda berilishi. Bu yerda — bitta qatorda ikki son.
3. **Chiqish ma'lumotlari (Output)** — dastur aynan nima chiqarishi kerakligi.
4. **Cheklovlar** — sonlar qanchalik katta bo'lishi mumkinligi: `1 ≤ A, B ≤ 1000`.
5. **Misollar** — bitta-ikkita tayyor kirish va to'g'ri chiqish.

Ko'p platformalarda yana ikki cheklov yoziladi: **vaqt chegarasi** (masalan, 1 soniya) va **xotira chegarasi** (masalan, 256 MB). Boshlang'ich masalalarda ular deyarli muammo tug'dirmaydi.

## Yechim: 4 qadam

1. **O'qish:** ikki sonni o'qiymiz.
2. **Hisoblash:** ularni qo'shamiz.
3. **Chiqarish:** natijani chiqaramiz.
4. **Tekshirish:** misoldagi `3 4` ni kiritib, `7` chiqishini ko'ramiz.

```python
a, b = map(int, input().split())
print(a + b)
```

Hammasi shu! Birinchi olimpiada masalangiz yechildi.

### Nega `int(input())` emas?

Ikkala son **bitta qatorda** berilgan, shuning uchun `int(input())` ishlamaydi: `input()` butun qatorni, ya'ni `"3 4"` degan matnni o'qiydi va uni bitta songa aylantirib bo'lmaydi. Shuning uchun qatorni bo'laklaymiz:

1. `input()` → `"3 4"` (bitta matn);
2. `.split()` → `["3", "4"]` (ikki matn, hali son emas);
3. `map(int, ...)` → har biriga `int` qo'llanadi: `3` va `4`;
4. `a, b = ...` → `a = 3`, `b = 4`.

Python'da butun sonlar chegarasiz, shuning uchun cheklov `10⁹` yoki undan katta bo'lsa ham `a + b` to'g'ri hisoblanadi.

## Tekshiruvchi tizim (Online Judge) qanday ishlaydi?

Codeforces, AtCoder, Timus kabi saytlarda yechimingizni odam emas, **avtomatik tizim** tekshiradi:

1. Siz kodni yuborasiz (**Submit**).
2. Tizim uni o'z serverida ishga tushiradi.
3. Dasturga ko'plab **yashirin testlar** beriladi — misoldagidan tashqari o'nlab yoki yuzlab boshqa kirishlar.
4. Har bir testda dastur chiqarganini to'g'ri javob bilan **harfma-harf** solishtiradi.
5. Natija (verdikt) chiqaradi.

### Natijalar nimani anglatadi?

| Natija | Qisqartma | Ma'nosi | Nima qilish kerak |
| --- | --- | --- | --- |
| Accepted | AC | Barcha testlar to'g'ri | Tabriklaymiz! |
| Wrong Answer | WA | Qaysidir testda javob noto'g'ri | Mantiqni va chiqish formatini tekshiring |
| Compilation Error | CE | Kodda sintaksis xatosi bor | Qavslar va qo'shtirnoqlarni, tanlangan tilni tekshiring |
| Runtime Error | RE | Dastur ishlash paytida "yiqildi" | Masalan, 0 ga bo'lish yoki noto'g'ri o'qish |
| Time Limit Exceeded | TLE | Dastur juda sekin ishladi | Tezroq usul kerak (keyingi mavzularda) |

## Chiqish formati — eng ko'p xato qilinadigan joy

Tizim chiqishni **so'zma-so'z** solishtiradi. Shuning uchun:

- ❌ `print("Javob:", a + b)` → ekranda `Javob: 7`, tizim `7` ni kutyapti → **WA**.
- ❌ `print("Yig'indini kiriting:")` kabi so'rov matnlari ham kerak emas. `input()` ichiga ham matn yozmang.
- ✅ Faqat talab qilingan narsani chiqaring: `7`.

Odatda qator oxiridagi ortiqcha bo'sh joy yoki oxirgi yangi qator muammo tug'dirmaydi, lekin ortiqcha **so'zlar** albatta xato hisoblanadi.

## Kirish formatiga e'tibor

Bir xil masala kirish ma'lumotini har xil berishi mumkin:

- `3 4` — bitta qatorda;
- `3` va `4` — ikki alohida qatorda.

Har bir `input()` bitta qatorni o'qigani uchun bu farq muhim:

```python
# Bitta qatorda bo'lsa:
a, b = map(int, input().split())

# Alohida qatorlarda bo'lsa:
a = int(input())
b = int(input())
```

Shuning uchun masaladagi **"Kirish ma'lumotlari"** qismini doim diqqat bilan o'qing.

## Birinchi yuborish: amaliyot

1. **Timus 1000 "A+B Problem"** — bitta qatorda ikki son, javob — yig'indi. Havolasi pastda, "Manbalar" bo'limida. Kodni yuborish uchun saytdan ro'yxatdan o'tish kerak bo'ladi.
2. **AtCoder "Welcome to AtCoder"** — biroz murakkabroq: uch son va bitta so'z o'qib, sonlar yig'indisi va so'zni chiqarish kerak. Kirish formatini diqqat bilan o'qing!

**Yuborishda tilni to'g'ri tanlang.** Submit oynasida til ro'yxatidan **Python 3** ni tanlang. Codeforces'da **PyPy 3** varianti ham bor: u odatda tezroq ishlaydi.

Agar WA olsangiz, xafa bo'lmang: eng tajribali dasturchilar ham har kuni WA oladi. Xatoni topish ham o'rganishning bir qismi.

## Xulosa

- Masala: shart, kirish, chiqish, cheklovlar va misollardan iborat.
- Yechim sxemasi: **o'qi → hisobla → chiqar → misolda tekshir**.
- Tizim yashirin testlarda tekshiradi va chiqishni harfma-harf solishtiradi.
- Faqat talab qilingan javobni chiqaring, ortiqcha so'z yozmang.

<!-- exercises -->
1. A + B masalasini Python'da yozing, `3 4`, `100 250` va `1 1` kirishlarida sinang.
2. **A − B:** ikki son berilgan, ularning ayirmasini chiqaring. Kirish: `10 3` → Chiqish: `7`.
3. **A · B va A + B:** ikki son berilgan. Bitta qatorda bo'sh joy bilan avval yig'indini, keyin ko'paytmani chiqaring. Kirish: `2 5` → Chiqish: `7 10`.
4. Timus 1000 masalasiga yechim yuboring va natijani (verdiktni) yozib qo'ying.
5. **O'ylab ko'ring:** `print("Natija =", a + b)` deb yozgan do'stingizga nega WA olganini qanday tushuntirasiz?
6. Ikki son ikki alohida qatorda berilgan. Yig'indisini chiqaring. Kirish: `8` va `15` → Chiqish: `23`.
7. Uch son bitta qatorda berilgan. Yig'indisini chiqaring. Kirish: `1 10 100` → Chiqish: `111`.
8. To'g'ri to'rtburchak tomonlari bitta qatorda berilgan. Perimetrini chiqaring. Kirish: `4 6` → Chiqish: `20`.
9. Yuqoridagi uch yechimning har biri uchun o'zingiz yana 2 tadan test o'ylab toping va tekshiring.
10. AC, WA, CE, RE va TLE ning har biri nimani bildirishini o'z so'zlaringiz bilan bir gapdan yozing.
