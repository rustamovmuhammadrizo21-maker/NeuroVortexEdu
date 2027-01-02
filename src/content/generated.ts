// AVTOMATIK YARATILGAN — tahrirlamang. Manba: content/lessons/**/*.md (npm run content)
import type { RawLesson } from "./rawLesson";
export const LESSONS: RawLesson[] = [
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
  "tags": [
   "python",
   "c++",
   "variables",
   "data types",
   "beginner"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Python rasmiy qo'llanmasi (Tutorial)",
    "url": "https://docs.python.org/3/tutorial/"
   },
   {
    "title": "cppreference: Fundamental types",
    "url": "https://en.cppreference.com/w/cpp/language/types"
   }
  ],
  "references": [
   {
    "title": "Python Docs — Built-in Types",
    "url": "https://docs.python.org/3/library/stdtypes.html"
   },
   {
    "title": "cppreference — Arithmetic types",
    "url": "https://en.cppreference.com/w/cpp/language/types"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Python'da `7 // 2` ifodasining natijasi nima?",
     "options": [
      "3.5",
      "3",
      "4",
      "1"
     ],
     "correctIndex": 1,
     "explanation": "`//` — butun bo'lish operatori: kasr qismi tashlab yuboriladi (pastga yaxlitlanadi), shuning uchun 3."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "C++ da `int a = 7, b = 2;` bo'lsa, `a / b` nimaga teng?",
     "options": [
      "3.5",
      "3",
      "4",
      "Kompilyatsiya xatosi"
     ],
     "correctIndex": 1,
     "explanation": "Ikkala operand ham int bo'lgani uchun C++ butun bo'lish bajaradi va natija 3 bo'ladi."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "C++ da o'zgaruvchining turi dastur ishlayotganda o'zgarishi mumkin.",
     "correctIndex": 1,
     "explanation": "C++ statik tiplashgan til: tur kompilyatsiya vaqtida belgilanadi va o'zgarmaydi. Python'da esa bitta nom keyinroq boshqa turdagi qiymatga bog'lanishi mumkin."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "10⁹ · 10⁹ ko'paytmasini C++ da xavfsiz saqlash uchun qaysi tur mos?",
     "options": [
      "int",
      "short",
      "long long",
      "bool"
     ],
     "correctIndex": 2,
     "explanation": "10¹⁸ int (taxminan 2.1·10⁹ gacha) ga sig'maydi. long long taxminan 9.2·10¹⁸ gacha qiymatni saqlaydi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Python'da o'zgaruvchi turini aniqlash uchun qaysi funksiya ishlatiladi? (faqat nomini yozing)",
     "acceptedAnswers": [
      "type",
      "type()"
     ],
     "explanation": "`type(x)` x qiymatining turini qaytaradi, masalan `type(5)` → `<class 'int'>`."
    }
   ]
  },
  "content": "## Ta'rif\n\n**O'zgaruvchi (variable)** — bu qiymatni saqlash uchun nom berilgan joy. Uni ustiga yorliq yopishtirilgan quti deb tasavvur qiling: yorliq — o'zgaruvchi nomi, ichidagi narsa — qiymat.\n\n**Ma'lumot turi (data type)** — qiymat qanday ko'rinishda ekanini va u bilan qanday amallar bajarish mumkinligini belgilaydi. Masalan, ikkita sonni qo'shish mumkin, lekin \"salom\" so'zini 3 ga bo'lib bo'lmaydi.\n\n## Batafsil tushuntirish\n\nKompyuter xotirasi juda ko'p kichik kataklardan iborat. Dastur yozganda biz bu kataklarning manzillarini eslab qolmaymiz — buning o'rniga ularga `yosh`, `ism`, `ball` kabi tushunarli nomlar beramiz.\n\n### Python: dinamik tiplash\n\nPython'da turni alohida yozish shart emas — u qiymatdan avtomatik aniqlanadi:\n\n```python\nyosh = 16            # int — butun son\nboy = 1.72           # float — kasr son\nism = \"Aziza\"        # str — satr (matn)\ntalaba = True        # bool — rost/yolg'on\n\nprint(type(yosh))    # <class 'int'>\nprint(ism, yosh)     # Aziza 16\n```\n\n### C++: statik tiplash\n\nC++ da har bir o'zgaruvchining turi e'lon qilinganda yoziladi va keyin o'zgarmaydi:\n\n```cpp\n#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int yosh = 16;\n    double boy = 1.72;\n    string ism = \"Aziza\";\n    bool talaba = true;\n    long long katta = 1000000000LL * 1000000000LL; // 10^18\n\n    cout << ism << \" \" << yosh << \"\\n\";\n    cout << katta << \"\\n\";\n    return 0;\n}\n```\n\n## Asosiy tushunchalar\n\n| Tushuncha | Python | C++ | Izoh |\n| --- | --- | --- | --- |\n| Butun son | `int` (cheklanmagan) | `int`, `long long` | C++ da `int` odatda ±2.1·10⁹ oralig'ida |\n| Kasr son | `float` | `double` | Ikkalasi ham taqribiy qiymat saqlaydi |\n| Mantiqiy | `bool` (`True/False`) | `bool` (`true/false`) | Shartlarda ishlatiladi |\n| Matn | `str` | `std::string` | Belgilar ketma-ketligi |\n\n- **E'lon qilish (declaration)** — o'zgaruvchini yaratish.\n- **Tayinlash (assignment)** — `=` belgisi orqali qiymat berish. Bu matematik tenglik emas: `x = x + 1` \"x ni bittaga oshir\" degani.\n- **Turni o'zgartirish (casting)** — Python'da `int(\"42\")`, C++ da `(double)a` yoki `static_cast<double>(a)`.\n\n## Amaliy misollar\n\n**1. Bo'lish farqi.** Ikki sonning o'rta arifmetigini topamiz:\n\n```python\na, b = 7, 2\nprint(a / b)    # 3.5  — oddiy bo'lish har doim float beradi\nprint(a // b)   # 3    — butun bo'lish\nprint(a % b)    # 1    — qoldiq\n```\n\n```cpp\nint a = 7, b = 2;\ncout << a / b << \"\\n\";           // 3 — ikkala operand int!\ncout << (double)a / b << \"\\n\";   // 3.5\ncout << a % b << \"\\n\";           // 1\n```\n\n**2. Kirish ma'lumotini o'qish.** Olimpiada masalalarida ma'lumot odatda standart kirishdan beriladi:\n\n```python\nn = int(input())          # bitta son\nx, y = map(int, input().split())  # bir qatorda ikki son\n```\n\n```cpp\nint n; cin >> n;\nlong long x, y; cin >> x >> y;\n```\n\n## Keng tarqalgan xatolar\n\n1. **C++ da butun bo'lish.** `int` ni `int` ga bo'lganda kasr qism yo'qoladi. Kerak bo'lsa, birini `double` ga aylantiring.\n2. **To'lib ketish (overflow).** `int a = 100000; a * a` — natija 10¹⁰, bu `int` ga sig'maydi va noto'g'ri son chiqadi. Katta hisob-kitoblarda `long long` ishlating.\n3. **Satrni son deb o'ylash.** Python'da `input()` har doim `str` qaytaradi: `\"2\" + \"3\"` → `\"23\"`. Avval `int()` bilan aylantiring.\n4. **Kasr sonlarni `==` bilan solishtirish.** `0.1 + 0.2 == 0.3` Python'da `False`. Kasrlarni kichik xatolik (epsilon) bilan solishtiring.\n\n## Xulosa\n\nO'zgaruvchi — qiymatga berilgan nom, ma'lumot turi esa bu qiymat bilan nima qilish mumkinligini belgilaydi. Python turni o'zi aniqlaydi, C++ esa uni oldindan yozishni talab qiladi. Olimpiada dasturlashida eng ko'p uchraydigan xatolar — butun bo'lish va overflow — shuning uchun sonlar qanchalik katta bo'lishi mumkinligini har doim oldindan baholang.\n",
  "exercises": "1. Foydalanuvchidan ikki butun son o'qib, ularning yig'indisi, ayirmasi, ko'paytmasi, butun bo'linmasi va qoldig'ini chiqaradigan dastur yozing (Python va C++ da).\n2. `n` (1 ≤ n ≤ 10⁶) berilgan. 1 dan n gacha sonlar yig'indisini $\\frac{n(n+1)}{2}$ formulasi bilan hisoblang. C++ da qaysi tur kerak bo'ladi va nega?\n3. Haroratni Selsiydan Farengeytga o'tkazing: $F = C \\cdot \\frac{9}{5} + 32$. C++ da `9/5` yozsangiz nima bo'ladi? Tekshirib ko'ring.\n4. **O'ylab ko'ring:** nima uchun Python'da `int` cheklanmagan, C++ da esa cheklangan? Bu tezlikka qanday ta'sir qiladi?"
 },
 {
  "status": "draft",
  "id": "big-o-notation",
  "module": "ca-bigo",
  "title": "Big O notatsiyasi: algoritm tezligini qanday o'lchaymiz",
  "summary": "Ikki dastur bir xil javob berishi mumkin, lekin biri bir soniyada, ikkinchisi bir soatda. Big O notatsiyasi algoritm ish vaqti kirish hajmiga qarab qanday o'sishini ifodalaydi va olimpiadada qaysi yechim vaqt chegarasiga sig'ishini oldindan baholashga yordam beradi.",
  "objectives": [
   "Time va space complexity tushunchalarini tushuntirish",
   "O(1), O(log n), O(n), O(n log n), O(n²) ni kod orqali aniqlash",
   "Kirish chegaralariga qarab qaysi murakkablik yetarli ekanini baholash"
  ],
  "tags": [
   "big o",
   "complexity",
   "algorithms",
   "python",
   "c++"
  ],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Big-O Cheat Sheet",
    "url": "https://www.bigocheatsheet.com/"
   },
   {
    "title": "CP-Algorithms",
    "url": "https://cp-algorithms.com/"
   }
  ],
  "references": [
   {
    "title": "Antti Laaksonen — Competitive Programmer's Handbook (bepul PDF)",
    "url": "https://cses.fi/book/book.pdf"
   },
   {
    "title": "MIT OpenCourseWare 6.006 Introduction to Algorithms",
    "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Ichma-ich joylashgan ikkita `for i in range(n)` sikli (ichida O(1) amal) qanday murakkablikka ega?",
     "options": [
      "O(n)",
      "O(2n)",
      "O(n²)",
      "O(log n)"
     ],
     "correctIndex": 2,
     "explanation": "Tashqi sikl n marta, har birida ichki sikl n marta ishlaydi: n·n = n²."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Har qadamda qidiruv oralig'ini ikki baravar qisqartiradigan algoritm murakkabligi qanday?",
     "options": [
      "O(n)",
      "O(log n)",
      "O(n log n)",
      "O(1)"
     ],
     "correctIndex": 1,
     "explanation": "n ni necha marta 2 ga bo'lib 1 ga yetish mumkin — log₂ n marta."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "O(3n + 100) va O(n) bir xil murakkablik sinfi hisoblanadi.",
     "correctIndex": 0,
     "explanation": "Big O konstanta ko'paytuvchi va kichik hadlarni tashlab yuboradi: 3n + 100 → O(n)."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "n ≤ 2·10⁵ va vaqt chegarasi 1 soniya. Qaysi yechim xavfsiz?",
     "options": [
      "O(n²)",
      "O(n log n)",
      "O(2ⁿ)",
      "O(n³)"
     ],
     "correctIndex": 1,
     "explanation": "n log n ≈ 2·10⁵ · 18 ≈ 3.6·10⁶ amal — tez. n² = 4·10¹⁰ — juda sekin."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Vaqt murakkabligi (time complexity)** — algoritm bajaradigan asosiy amallar soni kirish hajmi `n` ga qarab qanday o'sishi.\n\n**Xotira murakkabligi (space complexity)** — algoritm qo'shimcha qancha xotira ishlatishi.\n\n**Big O notatsiyasi** — o'sishning eng yomon holatdagi yuqori chegarasini konstantalarsiz ifodalash usuli. Masalan, $f(n) = 3n^2 + 5n + 7$ bo'lsa, $f(n) = O(n^2)$.\n\n## Batafsil tushuntirish\n\nKompyuter tezligi har xil, shuning uchun algoritmlarni soniyalarda emas, **amallar sonining o'sishi** bilan solishtiramiz. Bizni n katta bo'lganda nima bo'lishi qiziqtiradi: 10 ta element bilan hamma algoritm tez, 10⁶ ta element bilan esa farq yaqqol ko'rinadi.\n\nBig O ni topishda ikki qoida:\n\n1. **Konstantalarni tashlang:** $O(2n) = O(n)$, $O(n/2) = O(n)$.\n2. **Faqat eng tez o'suvchi hadni qoldiring:** $O(n^2 + n) = O(n^2)$.\n\n## Asosiy murakkablik sinflari\n\n| Sinf | Nomi | Misol | n = 10⁶ da taxminiy amallar |\n| --- | --- | --- | --- |\n| O(1) | Konstanta | Massiv elementiga indeks orqali murojaat | 1 |\n| O(log n) | Logarifmik | Binary search | ~20 |\n| O(n) | Chiziqli | Massivdagi maksimumni topish | 10⁶ |\n| O(n log n) | Chiziqli-logarifmik | Merge sort, `sort()` | ~2·10⁷ |\n| O(n²) | Kvadratik | Barcha juftliklarni tekshirish | 10¹² — juda sekin! |\n\n## Kod misollari\n\n**O(1)** — n ga bog'liq emas:\n\n```python\ndef birinchi(a):\n    return a[0]\n```\n\n**O(n)** — har bir element bir marta ko'riladi:\n\n```python\ndef maksimum(a):\n    m = a[0]\n    for x in a:\n        if x > m:\n            m = x\n    return m\n```\n\n**O(n²)** — barcha juftliklar:\n\n```cpp\n// a[i] + a[j] == k bo'lgan juftlik bormi?\nbool bor(const vector<int>& a, int k) {\n    int n = a.size();\n    for (int i = 0; i < n; i++)\n        for (int j = i + 1; j < n; j++)\n            if (a[i] + a[j] == k) return true;\n    return false;\n}\n```\n\n**O(log n)** — har qadamda yarmini tashlaymiz:\n\n```python\ndef necha_marta_bolinadi(n):\n    qadam = 0\n    while n > 1:\n        n //= 2\n        qadam += 1\n    return qadam   # ≈ log2(n)\n```\n\n**O(n log n)** — saralash:\n\n```cpp\nsort(a.begin(), a.end());   // C++ standart saralashi O(n log n)\n```\n\n## Amaliy qoida: olimpiada chegaralari\n\nKo'pchilik sudyalarda C++ bir soniyada taxminan **10⁸** oddiy amal bajaradi (bu qo'pol baho; Python ancha sekinroq). Shundan kelib chiqib:\n\n| n chegarasi | Yetarli murakkablik |\n| --- | --- |\n| n ≤ 10–12 | O(n!) |\n| n ≤ 20 | O(2ⁿ) |\n| n ≤ 500 | O(n³) |\n| n ≤ 5000 | O(n²) |\n| n ≤ 10⁶ | O(n log n) yoki O(n) |\n| n ≤ 10¹⁸ | O(log n) yoki O(1) |\n\nMasala shartidagi chegaraga qarab, kerakli algoritm turini oldindan taxmin qilish mumkin.\n\n## Keng tarqalgan xatolar\n\n1. **Ichki \"yashirin\" sikllarni unutish.** Python'da `x in list` — O(n), `list.insert(0, x)` — O(n). Ular sikl ichida bo'lsa, umumiy murakkablik O(n²) ga aylanadi.\n2. **Konstantani mutlaqo e'tiborsiz qoldirish.** Nazariyada O(n) bo'lsa ham, 100·n amal amalda sekin bo'lishi mumkin.\n3. **Faqat vaqtga qarash.** 10⁹ elementli massiv vaqtga emas, xotiraga sig'maydi.\n\n## Xulosa\n\nBig O — algoritmlarni solishtirish tili. Kod yozishdan oldin murakkablikni baholang va uni masala chegaralari bilan solishtiring: bu sizni \"Time Limit Exceeded\" xatosidan saqlaydi.\n",
  "exercises": "1. Quyidagi kodning murakkabligini aniqlang:\n   ```python\n   for i in range(n):\n       j = 1\n       while j < n:\n           j *= 2\n   ```\n2. Massivda takrorlanuvchi element bor-yo'qligini (a) O(n²), (b) O(n log n) — saralash orqali, (c) o'rtacha O(n) — `set` yordamida tekshiradigan uchta yechim yozing.\n3. n ≤ 10⁵ bo'lgan masala uchun O(n²) yechim 1 soniyaga sig'adimi? Hisoblab ko'rsating.\n4. 1 dan n gacha yig'indini O(n) va O(1) da hisoblang."
 },
 {
  "status": "draft",
  "id": "binary-search",
  "module": "ss-search",
  "title": "Binary Search (ikkilik qidiruv)",
  "summary": "Lug'atda so'z qidirganda uni birinchi sahifadan boshlab varaqlamaysiz — o'rtasini ochib, kerakli yarmiga o'tasiz. Binary search aynan shu g'oyani dasturlashga olib kiradi va saralangan massivda qidiruvni O(n) dan O(log n) ga tushiradi.",
  "objectives": [
   "Binary search qachon qo'llanishini aniqlash (saralangan yoki monoton qidiruv maydoni)",
   "Iterativ binary search ni xatosiz yozish",
   "lower_bound / bisect_left funksiyalaridan foydalanish",
   "\"Javob bo'yicha binary search\" g'oyasini tushunish"
  ],
  "tags": [
   "binary search",
   "searching",
   "algorithms",
   "python",
   "c++"
  ],
  "difficulty": "beginner",
  "minutes": 35,
  "order": 2,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "CP-Algorithms: Binary search",
    "url": "https://cp-algorithms.com/num_methods/binary_search.html"
   },
   {
    "title": "Python bisect moduli",
    "url": "https://docs.python.org/3/library/bisect.html"
   }
  ],
  "references": [
   {
    "title": "cppreference — std::lower_bound",
    "url": "https://en.cppreference.com/w/cpp/algorithm/lower_bound"
   },
   {
    "title": "Competitive Programmer's Handbook, 3-bob",
    "url": "https://cses.fi/book/book.pdf"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "true_false",
     "prompt": "Binary search ixtiyoriy (saralanmagan) massivda ham to'g'ri ishlaydi.",
     "correctIndex": 1,
     "explanation": "Binary search faqat saralangan yoki monoton (shart bir nuqtadan keyin o'zgarmaydigan) qidiruv maydonida to'g'ri ishlaydi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "10⁶ elementli saralangan massivda binary search eng ko'pi bilan taxminan nechta qadam qiladi?",
     "options": [
      "~20",
      "~1000",
      "~500 000",
      "~10⁶"
     ],
     "correctIndex": 0,
     "explanation": "log₂(10⁶) ≈ 20."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "`(lo + hi) // 2` o'rniga C++ da nega ba'zan `lo + (hi - lo) / 2` yoziladi?",
     "options": [
      "Tezroq ishlaydi",
      "Katta sonlarda overflow bo'lmasligi uchun",
      "Natija boshqacha chiqadi",
      "Kompilyator talab qiladi"
     ],
     "correctIndex": 1,
     "explanation": "lo + hi int chegarasidan oshib ketishi mumkin; lo + (hi - lo) / 2 bu xavfni yo'qotadi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "a = [1, 3, 3, 5] uchun Python'da `bisect_left(a, 3)` nimani qaytaradi?",
     "options": [
      "0",
      "1",
      "2",
      "3"
     ],
     "correctIndex": 1,
     "explanation": "bisect_left 3 dan kichik bo'lmagan birinchi element indeksini qaytaradi — 1."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Binary search (ikkilik qidiruv)** — qidiruv oralig'ini har qadamda ikki baravar qisqartirib, kerakli qiymatni topadigan algoritm. Murakkabligi — $O(\\log n)$.\n\n> **Muhim shart:** binary search faqat **saralangan** massivda yoki umuman **monoton** qidiruv maydonida ishlaydi — ya'ni biror shart bir nuqtagacha \"yolg'on\", undan keyin doim \"rost\" bo'lishi (yoki aksincha) kerak.\n\n## Batafsil tushuntirish\n\nSaralangan massivda `x` ni qidiramiz. Oraliq `[lo, hi]`:\n\n1. O'rtadagi indeks `mid` ni olamiz.\n2. Agar `a[mid] == x` — topildi.\n3. Agar `a[mid] < x` — `x` faqat o'ng yarmida bo'lishi mumkin: `lo = mid + 1`.\n4. Aks holda chap yarmida: `hi = mid - 1`.\n5. `lo > hi` bo'lsa — element yo'q.\n\nHar qadamda oraliq yarmiga qisqaradi, shuning uchun 10⁶ ta elementda ~20 qadam yetarli.\n\n### Diagramma\n\n```text\nx = 23\nindeks:  0   1   2   3   4   5   6   7   8\na:      [2,  5,  8, 12, 16, 23, 38, 56, 72]\n         lo              mid             hi    a[4]=16 < 23 → lo = 5\n                             lo  mid     hi    a[6]=38 > 23 → hi = 5\n                             lo=mid=hi         a[5]=23 = 23 → topildi!\n```\n\n## Kod misollari\n\n**Python:**\n\n```python\ndef binary_search(a, x):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == x:\n            return mid\n        elif a[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1   # topilmadi\n\nprint(binary_search([2, 5, 8, 12, 16, 23, 38], 23))  # 5\n```\n\n**C++:**\n\n```cpp\nint binarySearch(const vector<int>& a, int x) {\n    int lo = 0, hi = (int)a.size() - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;   // overflow'dan himoya\n        if (a[mid] == x) return mid;\n        if (a[mid] < x) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\n```\n\n### Tayyor funksiyalar\n\n```python\nfrom bisect import bisect_left, bisect_right\na = [1, 3, 3, 5, 8]\nprint(bisect_left(a, 3))   # 1 — 3 dan kichik bo'lmagan birinchi joy\nprint(bisect_right(a, 3))  # 3 — 3 dan katta birinchi joy\nprint(bisect_right(a, 3) - bisect_left(a, 3))  # 2 — nechta 3 bor\n```\n\n```cpp\nvector<int> a = {1, 3, 3, 5, 8};\nauto it = lower_bound(a.begin(), a.end(), 3);   // >= 3 bo'lgan birinchi element\ncout << (it - a.begin()) << \"\\n\";               // 1\n```\n\n## Javob bo'yicha binary search\n\nBinary search faqat massivda emas. Masalan: \"kamida `k` ta mahsulot ishlab chiqarish uchun eng kam necha soat kerak?\" Agar `t` soat yetarli bo'lsa, `t + 1` soat ham albatta yetarli — bu **monoton shart**. Demak, eng kichik yetarli `t` ni binary search bilan topish mumkin:\n\n```python\ndef yetarlimi(t):          # t soatda nechta mahsulot chiqadi?\n    return sum(t // v for v in mashinalar) >= k\n\nlo, hi = 0, 10**18\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if yetarlimi(mid):\n        hi = mid           # mid ham javob bo'lishi mumkin\n    else:\n        lo = mid + 1\nprint(lo)\n```\n\n## Keng tarqalgan xatolar\n\n1. **Saralanmagan massivda ishlatish** — natija noto'g'ri bo'ladi, xato xabari esa chiqmaydi.\n2. **Cheksiz sikl.** `lo = mid` va `mid = (lo + hi) // 2` birga kelganda `lo + 1 == hi` holatida oraliq qisqarmaydi. Chegaralarni ehtiyotkorlik bilan tanlang.\n3. **Off-by-one xatolar** — `<` va `<=`, `mid - 1` va `mid` ni aralashtirish. Kichik misolda (2–3 element) qo'lda tekshiring.\n4. **Overflow** — C++ da `(lo + hi) / 2` katta sonlarda to'lib ketishi mumkin.\n\n## Xulosa\n\nBinary search qidiruv maydonini har qadamda yarmiga qisqartiradi va O(log n) da ishlaydi. Asosiy shart — saralanganlik yoki monotonlik. Uni nafaqat massivda, balki \"eng kichik yetarli qiymat\"ni topish masalalarida ham qo'llang.\n",
  "exercises": "1. Saralangan massivda `x` ning **birinchi** va **oxirgi** uchrash indekslarini O(log n) da toping.\n2. Butun son `n` (0 ≤ n ≤ 10¹⁸) berilgan. $\\lfloor\\sqrt{n}\\rfloor$ ni binary search bilan toping (kasr sonlarsiz).\n3. Saralangan massivda `x` dan katta bo'lgan elementlar sonini toping.\n4. **Javob bo'yicha qidiruv:** uzunliklari berilgan `n` ta yog'ochni bir xil uzunlikdagi kamida `k` bo'lakka kesish kerak. Bo'lakning maksimal butun uzunligini toping.\n5. Mashq uchun: CSES Problem Set ([cses.fi/problemset](https://cses.fi/problemset/)) dagi \"Sorting and Searching\" bo'limidan binary search masalalarini toping va yeching."
 },
 {
  "status": "draft",
  "id": "prefix-sum",
  "module": "pst-arrays",
  "title": "Prefix Sum: oraliq yig'indisini O(1) da hisoblash",
  "summary": "Massivning turli oraliqlari yig'indisini minglab marta so'rashsa, har safar qaytadan qo'shib chiqish juda sekin. Prefix sum — oldindan bir marta hisoblab qo'yib, keyin har bir so'rovga bir zumda javob berish texnikasi.",
  "objectives": [
   "Prefix sum massivini qurish",
   "[l, r] oraliq yig'indisini O(1) da topish",
   "Difference array g'oyasini tushunish",
   "Ikki o'lchamli prefix sum formulasini bilish"
  ],
  "tags": [
   "prefix sum",
   "arrays",
   "techniques",
   "difference array",
   "python",
   "c++"
  ],
  "difficulty": "intermediate",
  "minutes": 30,
  "order": 3,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "CSES: Static Range Sum Queries",
    "url": "https://cses.fi/problemset/task/1646"
   },
   {
    "title": "USACO Guide: Prefix Sums",
    "url": "https://usaco.guide/silver/prefix-sums"
   }
  ],
  "references": [
   {
    "title": "Competitive Programmer's Handbook, 9-bob (Range queries)",
    "url": "https://cses.fi/book/book.pdf"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "p[0] = 0, p[i] = a[0] + … + a[i−1] bo'lsa, a[l..r] (0 dan indekslangan, ikkala chegara kiradi) yig'indisi qanday topiladi?",
     "options": [
      "p[r] − p[l]",
      "p[r+1] − p[l]",
      "p[r+1] − p[l+1]",
      "p[r] − p[l−1]"
     ],
     "correctIndex": 1,
     "explanation": "p[r+1] — a[0..r] yig'indisi, p[l] — a[0..l−1] yig'indisi. Ayirmasi aynan a[l..r]."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "n elementli massiv va q ta oraliq so'rovi bo'lsa, prefix sum bilan umumiy murakkablik qanday?",
     "options": [
      "O(n·q)",
      "O(n + q)",
      "O(q log n)",
      "O(n²)"
     ],
     "correctIndex": 1,
     "explanation": "Qurish O(n), har bir so'rov O(1): jami O(n + q)."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Oddiy prefix sum massiv elementlari tez-tez o'zgarib turadigan masalalar uchun ham eng yaxshi tanlov.",
     "correctIndex": 1,
     "explanation": "Har bir o'zgarishdan keyin prefix massivni qayta qurish O(n). Bunday holda Fenwick yoki Segment tree kabi tuzilmalar ishlatiladi."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Prefix sum (yig'ma yig'indi)** massivi `p` — bu `p[i]` massivning dastlabki `i` ta elementi yig'indisiga teng bo'lgan massiv:\n\n$$p[0] = 0, \\qquad p[i] = a[0] + a[1] + \\dots + a[i-1]$$\n\nShunda istalgan oraliq yig'indisi bitta ayirish bilan topiladi:\n\n$$\\text{sum}(l, r) = p[r+1] - p[l]$$\n\n## Batafsil tushuntirish\n\nTasavvur qiling, har kungi tushumlar ro'yxati bor va sizdan \"5-kundan 20-kungacha qancha tushum bo'lgan?\" degan savol 100 000 marta so'raladi. Har safar sikl bilan qo'shsangiz — O(n·q) amal. Agar n = q = 10⁵ bo'lsa, bu 10¹⁰ — juda sekin.\n\nPrefix sum bilan: avval bir marta O(n) da `p` ni quramiz, keyin har bir savolga O(1) da javob beramiz.\n\n```text\na = [3, 1, 4, 1, 5, 9]\np = [0, 3, 4, 8, 9, 14, 23]\n\nsum(2, 4) = a[2] + a[3] + a[4] = 4 + 1 + 5 = 10\n          = p[5] - p[2]        = 14 - 4    = 10 ✓\n```\n\n## Kod misollari\n\n**Python:**\n\n```python\nimport sys\ninput = sys.stdin.readline\n\nn, q = map(int, input().split())\na = list(map(int, input().split()))\n\np = [0] * (n + 1)\nfor i in range(n):\n    p[i + 1] = p[i] + a[i]\n\nout = []\nfor _ in range(q):\n    l, r = map(int, input().split())   # 1 dan indekslangan, [l, r]\n    out.append(p[r] - p[l - 1])\nprint(\"\\n\".join(map(str, out)))\n```\n\n**C++:**\n\n```cpp\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, q; cin >> n >> q;\n    vector<long long> p(n + 1, 0);\n    for (int i = 1; i <= n; i++) {\n        long long x; cin >> x;\n        p[i] = p[i - 1] + x;      // long long — yig'indi katta bo'lishi mumkin\n    }\n    while (q--) {\n        int l, r; cin >> l >> r;  // 1 dan indekslangan\n        cout << p[r] - p[l - 1] << \"\\n\";\n    }\n}\n```\n\n## Difference array — teskari g'oya\n\nAgar masala \"**[l, r] oraliqdagi barcha elementlarga v qo'shing**\" degan ko'p amallardan iborat bo'lsa, **difference array** `d` ishlatiladi:\n\n```python\nd = [0] * (n + 1)\nfor l, r, v in amallar:      # 0 dan indekslangan, [l, r]\n    d[l] += v\n    d[r + 1] -= v\n\n# yakuniy massiv — d ning prefix yig'indisi\njoriy = 0\nfor i in range(n):\n    joriy += d[i]\n    a[i] += joriy\n```\n\nHar bir amal O(1), oxirida bitta O(n) o'tish.\n\n## Ikki o'lchamli prefix sum\n\nMatritsadagi to'g'ri to'rtburchak yig'indisi uchun:\n\n$$P[i][j] = A[i-1][j-1] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]$$\n\n$(r_1, c_1)$ dan $(r_2, c_2)$ gacha (1 dan indekslangan) yig'indi:\n\n$$P[r_2][c_2] - P[r_1-1][c_2] - P[r_2][c_1-1] + P[r_1-1][c_1-1]$$\n\n## Keng tarqalgan xatolar\n\n1. **Indekslarni chalkashtirish** (0 yoki 1 dan boshlash). Bitta qoidani tanlang va unga amal qiling.\n2. **Overflow.** 10⁵ ta 10⁹ ning yig'indisi 10¹⁴ — C++ da `long long` kerak.\n3. **Python'da sekin kirish.** Ko'p so'rovlarda `sys.stdin.readline` ishlating.\n4. **O'zgaruvchan massivga qo'llash.** Elementlar o'zgarsa, oddiy prefix sum yaroqsiz bo'ladi.\n\n## Xulosa\n\nPrefix sum — oddiy, ammo juda kuchli texnika: O(n) oldindan hisoblash evaziga har bir oraliq so'roviga O(1) da javob beradi. Uning \"egizagi\" difference array esa oraliqqa qo'shish amallarini O(1) da bajaradi.\n",
  "exercises": "1. Massiv va `k` berilgan. Uzunligi aynan `k` bo'lgan qism-massivlar orasidan maksimal yig'indini O(n) da toping.\n2. Yig'indisi aynan `s` ga teng bo'lgan qism-massivlar sonini toping. *Maslahat: prefix sum + lug'at (dict / map).*\n3. `n` ta lampa o'chiq. `m` ta amal: [l, r] oraliqdagi lampalar holatini teskarisiga o'zgartirish. Oxirida qaysilari yoniq? (difference array)\n4. CSES'dagi [Static Range Sum Queries](https://cses.fi/problemset/task/1646) masalasini yeching."
 },
 {
  "status": "draft",
  "id": "dynamic-programming-intro",
  "module": "pst-dp",
  "title": "Dinamik dasturlashga kirish: Fibonacci misolida",
  "summary": "Dinamik dasturlash (DP) — katta masalani kichik, takrorlanuvchi qism-masalalarga ajratib, har birini faqat bir marta yechish usuli. Bu darsda memoization, tabulation, DP holati va o'tishlarni Fibonacci va zinapoya masalasi misolida o'rganasiz.",
  "objectives": [
   "Overlapping subproblems va optimal substructure tushunchalarini tushuntirish",
   "Memoization (yuqoridan pastga) va tabulation (pastdan yuqoriga) farqini bilish",
   "DP holati va o'tish formulasini yozish",
   "Eksponensial rekursiyani chiziqli vaqtga tushirish"
  ],
  "tags": [
   "dynamic programming",
   "dp",
   "recursion",
   "memoization",
   "python",
   "c++"
  ],
  "difficulty": "intermediate",
  "minutes": 40,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "CSES Problem Set — Dynamic Programming",
    "url": "https://cses.fi/problemset/"
   },
   {
    "title": "AtCoder Educational DP Contest",
    "url": "https://atcoder.jp/contests/dp"
   }
  ],
  "references": [
   {
    "title": "Competitive Programmer's Handbook, 7-bob",
    "url": "https://cses.fi/book/book.pdf"
   },
   {
    "title": "MIT 6.006 — Dynamic Programming ma'ruzalari",
    "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Oddiy rekursiv `fib(n) = fib(n-1) + fib(n-2)` ning murakkabligi qanday?",
     "options": [
      "O(n)",
      "O(n²)",
      "Eksponensial (taxminan O(1.62ⁿ))",
      "O(log n)"
     ],
     "correctIndex": 2,
     "explanation": "Bir xil qism-masalalar qayta-qayta hisoblanadi, chaqiruvlar soni eksponensial o'sadi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Memoization nima?",
     "options": [
      "Natijalarni jadvalga pastdan yuqoriga to'ldirish",
      "Rekursiyada hisoblangan natijani saqlab qo'yib, qayta hisoblamaslik",
      "Massivni saralash",
      "Xotirani tozalash"
     ],
     "correctIndex": 1,
     "explanation": "Memoization — yuqoridan pastga yondashuv: rekursiya + kesh."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "DP qo'llash uchun qism-masalalar takrorlanishi (overlapping subproblems) muhim.",
     "correctIndex": 0,
     "explanation": "Agar qism-masalalar takrorlanmasa, natijalarni saqlashdan foyda yo'q — bu oddiy divide and conquer bo'ladi."
    },
    {
     "id": "q4",
     "type": "short_answer",
     "prompt": "Zinapoyada bir qadamda 1 yoki 2 pog'ona ko'tarilish mumkin. 4 pog'onali zinapoyaga necha xil usulda chiqish mumkin? (son bilan)",
     "acceptedAnswers": [
      "5"
     ],
     "explanation": "dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=dp[3]+dp[2]=5."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Dinamik dasturlash (Dynamic Programming, DP)** — masalani kichikroq qism-masalalarga bo'lib, har bir qism-masalani **faqat bir marta** yechib, natijasini saqlab qo'yadigan usul.\n\nDP ikki shart bajarilganda ishlaydi:\n\n1. **Overlapping subproblems (takrorlanuvchi qism-masalalar)** — bir xil kichik masala qayta-qayta uchraydi.\n2. **Optimal substructure (optimal qism-tuzilma)** — katta masalaning javobi kichik masalalar javoblaridan quriladi.\n\n## Muammo: oddiy rekursiya\n\nFibonacci sonlari: $F(0)=0,\\ F(1)=1,\\ F(n)=F(n-1)+F(n-2)$.\n\n```python\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n```\n\n`fib(5)` chaqiruvlar daraxti:\n\n```text\n                fib(5)\n            /          \\\n        fib(4)          fib(3)\n       /     \\          /    \\\n   fib(3)   fib(2)   fib(2)  fib(1)\n   /   \\\nfib(2) fib(1)   ...\n```\n\n`fib(3)` ikki marta, `fib(2)` uch marta hisoblanadi. `fib(50)` uchun chaqiruvlar soni milliardlab — bu eksponensial vaqt.\n\n## Yechim 1: Memoization (yuqoridan pastga)\n\nHar bir natijani birinchi marta hisoblaganda saqlab qo'yamiz:\n\n```python\nfrom functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(90))   # bir zumda: 2880067194370816120\n```\n\nHar bir `n` faqat bir marta hisoblanadi → **O(n)**.\n\n## Yechim 2: Tabulation (pastdan yuqoriga)\n\nJadvalni kichik qiymatlardan boshlab to'ldiramiz — rekursiya yo'q:\n\n```cpp\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int n = 90;\n    vector<long long> dp(n + 1);\n    dp[0] = 0; dp[1] = 1;\n    for (int i = 2; i <= n; i++)\n        dp[i] = dp[i - 1] + dp[i - 2];   // o'tish (transition)\n    cout << dp[n] << \"\\n\";\n}\n```\n\n## DP holati va o'tish\n\nDP masalasini yechishda doim uchta savolga javob bering:\n\n| Savol | Fibonacci uchun |\n| --- | --- |\n| **Holat (state)** — `dp[i]` nimani bildiradi? | `dp[i]` = i-Fibonacci soni |\n| **O'tish (transition)** — `dp[i]` qanday hisoblanadi? | `dp[i] = dp[i-1] + dp[i-2]` |\n| **Boshlang'ich qiymatlar (base cases)** | `dp[0] = 0`, `dp[1] = 1` |\n\n## Amaliy misol: zinapoya masalasi\n\n`n` pog'onali zinapoya. Bir qadamda 1 yoki 2 pog'ona ko'tarilish mumkin. Necha xil usul bor?\n\n- **Holat:** `dp[i]` — i-pog'onaga chiqish usullari soni.\n- **O'tish:** i-pog'onaga yo (i−1) dan, yo (i−2) dan kelinadi: `dp[i] = dp[i-1] + dp[i-2]`.\n- **Boshlang'ich:** `dp[0] = 1` (hech qayerga bormaslik — bitta usul), `dp[1] = 1`.\n\n```python\ndef usullar(n):\n    dp = [0] * (n + 1)\n    dp[0] = 1\n    for i in range(1, n + 1):\n        dp[i] = dp[i - 1] + (dp[i - 2] if i >= 2 else 0)\n    return dp[n]\n\nprint(usullar(4))   # 5\n```\n\nKo'rib turganingizdek, bu ham aslida Fibonacci! DP ko'pincha turli masalalar ortidagi umumiy tuzilmani ko'rishga yordam beradi.\n\n## Keng tarqalgan xatolar\n\n1. **Holatni noaniq ta'riflash.** `dp[i]` nimani anglatishini so'z bilan yozmasdan kod yozish — eng ko'p uchraydigan xato.\n2. **Boshlang'ich qiymatlarni unutish** yoki noto'g'ri berish.\n3. **Python'da chuqur rekursiya.** Standart rekursiya chegarasi ~1000. Katta `n` uchun tabulation ishlating.\n4. **Overflow.** Usullar soni juda tez o'sadi — ko'p masalalarda javob `10⁹ + 7` ga bo'lgandagi qoldiq so'raladi.\n\n## Xulosa\n\nDP = rekursiv fikrlash + natijalarni saqlash. Avval holatni ta'riflang, so'ng o'tish formulasini va boshlang'ich qiymatlarni yozing. Memoization tabiiyroq, tabulation esa odatda tezroq va rekursiya chegarasiga duch kelmaydi.\n",
  "exercises": "1. Zinapoya masalasini 1, 2 **yoki 3** pog'onali qadamlar uchun yeching.\n2. Tangalar: qiymatlari `c₁, …, cₖ` bo'lgan tangalar bilan `x` summani yig'ishning minimal tangalar sonini toping. Holat va o'tishni avval so'z bilan yozing.\n3. Fibonacci'ni O(1) qo'shimcha xotira bilan hisoblang (faqat ikkita oxirgi qiymatni saqlang).\n4. AtCoder [Educational DP Contest](https://atcoder.jp/contests/dp) dagi A (Frog 1) masalasini yeching."
 },
 {
  "status": "draft",
  "id": "what-is-an-algorithm",
  "module": "at-basics",
  "title": "Algoritm nima: masalani tahlil qilish va psevdokod",
  "summary": "Dastur yozishdan oldin yechimni boshda aniq tasavvur qilish kerak. Algoritm — masalani yechish uchun aniq, tartiblangan qadamlar ketma-ketligi. Bu darsda algoritmning xususiyatlarini, masalani tahlil qilish usulini va yechimni psevdokodda yozishni o'rganasiz.",
  "objectives": [
   "Algoritmni ta'riflash va uning asosiy xususiyatlarini sanash",
   "Masalani kirish, chiqish va cheklovlarga ajratish",
   "Yechimni psevdokodda yozish",
   "Brute force yechimni tuzish va uni yaxshilash g'oyasini tushunish"
  ],
  "tags": [
   "algorithm",
   "pseudocode",
   "problem analysis",
   "brute force",
   "beginner"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "CS50 — Algorithms ma'ruzasi",
    "url": "https://cs50.harvard.edu/x/"
   },
   {
    "title": "CSES Problem Set — Introductory Problems",
    "url": "https://cses.fi/problemset/"
   }
  ],
  "references": [
   {
    "title": "Competitive Programmer's Handbook, 1–2-boblar",
    "url": "https://cses.fi/book/book.pdf"
   },
   {
    "title": "MIT OpenCourseWare 6.006 Introduction to Algorithms",
    "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Quyidagilardan qaysi biri algoritmning majburiy xususiyati?",
     "options": [
      "Faqat Python'da yozilishi",
      "Chekli sondagi qadamda tugashi",
      "Grafik interfeysga ega bo'lishi",
      "Tasodifiy natija berishi"
     ],
     "correctIndex": 1,
     "explanation": "Algoritm cheklilik xususiyatiga ega: u chekli sondagi qadamdan keyin to'xtashi kerak."
    },
    {
     "id": "q2",
     "type": "true_false",
     "prompt": "Psevdokod — kompyuter to'g'ridan-to'g'ri bajaradigan dasturlash tili.",
     "correctIndex": 1,
     "explanation": "Psevdokod — odamlar uchun yozilgan, tilga bog'liq bo'lmagan yechim tavsifi. Uni kompyuter bajarmaydi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Brute force (to'liq tanlash) yondashuvi nimani anglatadi?",
     "options": [
      "Barcha mumkin bo'lgan variantlarni tekshirish",
      "Har doim eng tez yechim",
      "Faqat rekursiya ishlatish",
      "Kodni qisqartirish"
     ],
     "correctIndex": 0,
     "explanation": "Brute force barcha variantlarni ko'rib chiqadi. U oddiy va ishonchli, lekin ko'pincha sekin."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Algoritm** — biror masalani yechish uchun bajariladigan **aniq, tartiblangan va chekli** qadamlar ketma-ketligi.\n\nKundalik misol — choy damlash: suvni qaynatish → choynakni chayish → choy solish → qaynoq suv quyish → 5 daqiqa kutish. Har bir qadam aniq, tartibi muhim va jarayon tugaydi.\n\n## Algoritmning xususiyatlari\n\n| Xususiyat | Ma'nosi |\n| --- | --- |\n| **Aniqlik** | Har bir qadam bir xil tushuniladi, noaniqlik yo'q |\n| **Cheklilik** | Chekli sondagi qadamdan keyin tugaydi |\n| **Kirish** | Nol yoki undan ko'p kirish ma'lumoti oladi |\n| **Chiqish** | Kamida bitta natija beradi |\n| **Samaradorlik** | Har bir qadam amalda bajarilishi mumkin |\n\n## Masalani tahlil qilish: 4 savol\n\nKod yozishdan oldin quyidagilarga javob bering:\n\n1. **Kirish nima?** Qanday ma'lumot beriladi va qanday formatda?\n2. **Chiqish nima?** Aynan nimani chiqarish kerak?\n3. **Cheklovlar qanday?** Masalan, `n ≤ 10⁵`, sonlar `|aᵢ| ≤ 10⁹`. Bu qaysi yechim yetarli ekanini ko'rsatadi.\n4. **Chegaraviy holatlar:** n = 1? Barcha sonlar bir xil? Manfiy sonlar?\n\n### Misol masala\n\n> `n` ta butun son berilgan. Ular orasidan **eng katta ikkinchi** turli qiymatni toping. Agar bunday qiymat yo'q bo'lsa, `-1` chiqaring.\n\n- **Kirish:** n va n ta son.\n- **Chiqish:** bitta son.\n- **Chegaraviy holatlar:** barcha sonlar teng → `-1`; n = 1 → `-1`.\n\n## Psevdokod\n\nPsevdokod — yechimni oddiy, tilga bog'liq bo'lmagan ko'rinishda yozish:\n\n```text\nBIRINCHI ← −∞\nIKKINCHI ← −∞\nhar bir x uchun ro'yxatda:\n    agar x > BIRINCHI bo'lsa:\n        IKKINCHI ← BIRINCHI\n        BIRINCHI ← x\n    aks holda agar BIRINCHI > x > IKKINCHI bo'lsa:\n        IKKINCHI ← x\nagar IKKINCHI = −∞ bo'lsa: chiqar −1\naks holda: chiqar IKKINCHI\n```\n\nEndi uni istalgan tilga o'tkazish oson:\n\n```python\ndef ikkinchi_max(a):\n    b1 = b2 = float(\"-inf\")\n    for x in a:\n        if x > b1:\n            b2, b1 = b1, x\n        elif b1 > x > b2:\n            b2 = x\n    return -1 if b2 == float(\"-inf\") else b2\n\nprint(ikkinchi_max([5, 1, 5, 3]))  # 3\nprint(ikkinchi_max([7, 7]))        # -1\n```\n\n## Brute force va optimallashtirish\n\n**Brute force** — barcha variantlarni tekshirish. Masalan, yuqoridagi masalani har bir element uchun \"undan katta nechta turli son bor?\" deb tekshirib yechish mumkin — bu O(n²). Psevdokoddagi yechim esa massivni bir marta aylanadi — O(n).\n\nYaxshi strategiya:\n1. Avval **to'g'ri** brute force yechim yozing.\n2. Uni kichik testlarda tekshiring.\n3. So'ng **tezroq** yechim yozing va ikkalasining javoblarini tasodifiy testlarda solishtiring (stress testing).\n\n## Keng tarqalgan xatolar\n\n1. Masalani to'liq o'qimasdan kod yozishni boshlash.\n2. Chegaraviy holatlarni (bo'sh ro'yxat, bitta element, bir xil qiymatlar) tekshirmaslik.\n3. Cheklovlarga qaramasdan sekin yechim yozish.\n4. Psevdokodni o'tkazib yuborib, birdaniga murakkab kod yozish.\n\n## Xulosa\n\nAlgoritm — aniq, chekli va tartiblangan qadamlar. Yaxshi yechim tahlildan boshlanadi: kirish, chiqish, cheklovlar va chegaraviy holatlar. Psevdokod fikrni tartibga soladi, brute force esa to'g'rilikni tekshirish uchun ishonchli poydevor.\n",
  "exercises": "1. Choy damlash algoritmini 8–10 qadamda, iloji boricha aniq yozing. Qaysi qadamlarning tartibi muhim?\n2. Massivdagi juft sonlar yig'indisini topish uchun psevdokod yozing, so'ng uni Python yoki C++ ga o'tkazing.\n3. Berilgan so'z palindrom ekanini (oldindan va orqadan bir xil o'qilishini) tekshiradigan algoritmni psevdokodda yozing.\n4. \"Eng katta ikkinchi qiymat\" masalasi uchun O(n²) brute force yozing va uni darsdagi O(n) yechim bilan 100 ta tasodifiy massivda solishtiring."
 },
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
  "tags": [
   "data structures",
   "stack",
   "queue",
   "deque",
   "python",
   "c++"
  ],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Python Docs — collections.deque",
    "url": "https://docs.python.org/3/library/collections.html#collections.deque"
   },
   {
    "title": "cppreference — std::stack",
    "url": "https://en.cppreference.com/w/cpp/container/stack"
   }
  ],
  "references": [
   {
    "title": "cppreference — std::queue",
    "url": "https://en.cppreference.com/w/cpp/container/queue"
   },
   {
    "title": "Python Tutorial — Using lists as stacks and queues",
    "url": "https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Stack qaysi tamoyil bo'yicha ishlaydi?",
     "options": [
      "FIFO",
      "LIFO",
      "Tasodifiy",
      "Saralangan"
     ],
     "correctIndex": 1,
     "explanation": "LIFO — Last In, First Out: oxirgi qo'shilgan element birinchi olinadi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Bo'sh stackka 1, 2, 3 ketma-ket qo'shildi, keyin ikki marta pop qilindi. Stack tepasida qaysi son qoldi?",
     "options": [
      "1",
      "2",
      "3",
      "Stack bo'sh"
     ],
     "correctIndex": 0,
     "explanation": "3 va 2 olinadi, tepada 1 qoladi."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Python'da list.pop(0) bilan navbat (queue) qilish katta hajmda samarali.",
     "correctIndex": 1,
     "explanation": "list.pop(0) O(n), chunki barcha elementlar suriladi. collections.deque.popleft() O(1)."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Qavslar ketma-ketligi \"([)]\" to'g'rimi?",
     "options": [
      "Ha",
      "Yo'q"
     ],
     "correctIndex": 1,
     "explanation": "'[' ochilgan, lekin ')' bilan yopilmoqda — juftlik mos emas. Stack aynan shuni aniqlaydi."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **Stack (stek)** — **LIFO** (*Last In, First Out*) tamoyili: oxirgi qo'yilgan element birinchi olinadi. Ustma-ust qo'yilgan likopchalarni tasavvur qiling — faqat eng ustkisini olasiz.\n- **Queue (navbat)** — **FIFO** (*First In, First Out*) tamoyili: birinchi kelgan birinchi xizmat oladi. Do'kondagi navbat kabi.\n\n## Asosiy amallar va murakkablik\n\n| Tuzilma | Amal | Vazifasi | Murakkablik |\n| --- | --- | --- | --- |\n| Stack | `push(x)` | Tepaga qo'shish | O(1) |\n| Stack | `pop()` | Tepadagini olish | O(1) |\n| Stack | `top()` | Tepadagini ko'rish | O(1) |\n| Queue | `push(x)` / enqueue | Oxiriga qo'shish | O(1) |\n| Queue | `pop()` / dequeue | Boshidan olish | O(1) |\n| Queue | `front()` | Boshidagini ko'rish | O(1) |\n\n```text\nStack:   push 1, push 2, push 3        Queue:  push 1, push 2, push 3\n         ┌───┐                                 boshi → [1, 2, 3] ← oxiri\n         │ 3 │ ← top (pop shu yerdan)          pop → 1 chiqadi\n         │ 2 │\n         │ 1 │\n         └───┘\n```\n\n## Kod misollari\n\n**Python:**\n\n```python\n# Stack — oddiy list yetarli\nstack = []\nstack.append(1); stack.append(2); stack.append(3)\nprint(stack.pop())   # 3\nprint(stack[-1])     # 2 (tepadagi)\n\n# Queue — collections.deque ishlating\nfrom collections import deque\nq = deque()\nq.append(1); q.append(2); q.append(3)\nprint(q.popleft())   # 1\nprint(q[0])          # 2 (boshidagi)\n```\n\n**C++:**\n\n```cpp\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    stack<int> st;\n    st.push(1); st.push(2); st.push(3);\n    cout << st.top() << \"\\n\";  // 3\n    st.pop();\n\n    queue<int> q;\n    q.push(1); q.push(2); q.push(3);\n    cout << q.front() << \"\\n\"; // 1\n    q.pop();\n}\n```\n\n## Real hayotdagi qo'llanish\n\n| Stack | Queue |\n| --- | --- |\n| Brauzerdagi \"Orqaga\" tugmasi | Printer navbati |\n| Matn muharriridagi \"Undo\" | Server so'rovlari navbati |\n| Funksiya chaqiruvlari (call stack) | BFS — graf bo'ylab qidiruv |\n| Qavslarni tekshirish | Vazifalarni rejalashtirish |\n\n## Amaliy misol: qavslar muvozanati\n\n> `()[]{}` belgilaridan iborat satr to'g'ri yopilganmi?\n\nG'oya: ochuvchi qavsni stackka qo'yamiz; yopuvchi qavs kelganda tepadagi qavs unga mos bo'lishi kerak.\n\n```python\ndef togrimi(s):\n    juft = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    st = []\n    for ch in s:\n        if ch in \"([{\":\n            st.append(ch)\n        else:\n            if not st or st[-1] != juft[ch]:\n                return False\n            st.pop()\n    return not st   # oxirida stack bo'sh bo'lishi kerak\n\nprint(togrimi(\"([]{})\"))  # True\nprint(togrimi(\"([)]\"))    # False\nprint(togrimi(\"((\"))      # False\n```\n\nMurakkablik — O(n).\n\n## Keng tarqalgan xatolar\n\n1. **Bo'sh stack/queue dan olish.** C++ da `st.top()` bo'sh stackda aniqlanmagan xatti-harakatga olib keladi — avval `empty()` ni tekshiring.\n2. **Python'da `list.pop(0)` bilan navbat qilish** — O(n). `deque.popleft()` ishlating.\n3. **Qavslar masalasida oxirgi tekshiruvni unutish:** `\"((\"` uchun stack bo'sh emasligini tekshirish kerak.\n\n## Xulosa\n\nStack — LIFO, queue — FIFO. Ikkalasida ham asosiy amallar O(1). Python'da stack uchun `list`, queue uchun `deque`; C++ da `std::stack` va `std::queue` ishlating. Ular ko'plab algoritmlarning, jumladan BFS va DFS ning asosi.\n",
  "exercises": "1. Satrni stack yordamida teskari tartibda chiqaring.\n2. Brauzer tarixini simulyatsiya qiling: `visit url`, `back`, `forward` buyruqlari uchun ikkita stack ishlating.\n3. Teskari Polsha yozuvidagi ifodani hisoblang: `3 4 + 2 *` → 14.\n4. `n` kishi doira bo'ylab turibdi, har `k`-kishi chiqib ketadi (Iosif masalasi). Oxirgi qolgan kishini queue yordamida toping."
 },
 {
  "status": "draft",
  "id": "breadth-first-search",
  "module": "ga-traversal",
  "title": "BFS: graf bo'ylab kenglik bo'yicha qidiruv",
  "summary": "Ijtimoiy tarmoqda \"do'stingizning do'sti\" qanchalik uzoqda? Labirintdan chiqishning eng qisqa yo'li qaysi? Bunday savollarga BFS (Breadth-First Search) javob beradi. Bu darsda grafni xotirada tasvirlash va vaznsiz grafda eng qisqa masofani BFS bilan topishni o'rganasiz.",
  "objectives": [
   "Graf, uch (vertex) va qirra (edge) tushunchalarini bilish",
   "Grafni qo'shnilik ro'yxati (adjacency list) bilan tasvirlash",
   "BFS ni queue yordamida yozish",
   "Vaznsiz grafda eng qisqa masofani topish"
  ],
  "tags": [
   "graphs",
   "bfs",
   "shortest path",
   "queue",
   "python",
   "c++"
  ],
  "difficulty": "intermediate",
  "minutes": 35,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "CP-Algorithms — Breadth-first search",
    "url": "https://cp-algorithms.com/graph/breadth-first-search.html"
   },
   {
    "title": "CSES — Graph Algorithms bo'limi",
    "url": "https://cses.fi/problemset/"
   }
  ],
  "references": [
   {
    "title": "Competitive Programmer's Handbook, 11–12-boblar",
    "url": "https://cses.fi/book/book.pdf"
   },
   {
    "title": "CP-Algorithms — BFS",
    "url": "https://cp-algorithms.com/graph/breadth-first-search.html"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "BFS qaysi ma'lumotlar tuzilmasidan foydalanadi?",
     "options": [
      "Stack",
      "Queue",
      "Heap",
      "Hash table"
     ],
     "correctIndex": 1,
     "explanation": "BFS uchlarni navbat (queue) bo'yicha, yaqinroqlarini birinchi qilib ko'rib chiqadi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "V ta uch va E ta qirrali grafda qo'shnilik ro'yxati bilan BFS murakkabligi qanday?",
     "options": [
      "O(V)",
      "O(V + E)",
      "O(V · E)",
      "O(V²·E)"
     ],
     "correctIndex": 1,
     "explanation": "Har bir uch bir marta navbatga tushadi, har bir qirra bir (yoki yo'naltirilmagan bo'lsa ikki) marta ko'riladi."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "BFS vaznli grafda (qirralar uzunligi har xil) ham har doim eng qisqa yo'lni topadi.",
     "correctIndex": 1,
     "explanation": "BFS faqat vaznsiz (yoki barcha vaznlar teng) grafda eng qisqa yo'lni kafolatlaydi. Vaznli graf uchun Dijkstra ishlatiladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Uchni qachon 'ko'rilgan' deb belgilash to'g'ri?",
     "options": [
      "Navbatdan olinganda",
      "Navbatga qo'shilganda",
      "Algoritm oxirida",
      "Hech qachon"
     ],
     "correctIndex": 1,
     "explanation": "Qo'shilish paytida belgilansa, bitta uch navbatga bir necha marta tushmaydi."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **Graf** — uchlar (vertices) va ularni bog'lovchi qirralar (edges) to'plami. Masalan: shaharlar va yo'llar, odamlar va do'stlik aloqalari.\n- **BFS (Breadth-First Search, kenglik bo'yicha qidiruv)** — boshlang'ich uchdan boshlab avval barcha qo'shnilarni, keyin ularning qo'shnilarini va hokazo, **qatlam-qatlam** ko'rib chiqadigan algoritm.\n\nSuvga tosh tashlaganingizda to'lqinlar doira-doira tarqaladi — BFS ham shunday \"tarqaladi\".\n\n## Grafni tasvirlash: qo'shnilik ro'yxati\n\n```text\n   1 ── 2 ── 5\n   │    │\n   3 ── 4    6 ── 7\n```\n\n```python\nn = 7\nqirralar = [(1, 2), (1, 3), (2, 4), (3, 4), (2, 5), (6, 7)]\nadj = [[] for _ in range(n + 1)]\nfor u, v in qirralar:\n    adj[u].append(v)\n    adj[v].append(u)     # yo'naltirilmagan graf\n# adj[2] = [1, 4, 5]\n```\n\n## BFS qanday ishlaydi\n\n1. Boshlang'ich uchni navbatga qo'ying, masofasini 0 deb belgilang.\n2. Navbat bo'sh bo'lmaguncha: navbatdan uch `u` ni oling.\n3. `u` ning har bir **ko'rilmagan** qo'shnisi `v` uchun: `dist[v] = dist[u] + 1`, `v` ni navbatga qo'shing.\n\n1-uchdan boshlasak, qatlamlar: `{1}` → `{2, 3}` → `{4, 5}`. 6 va 7 ga yetib bo'lmaydi.\n\n## Kod\n\n**Python:**\n\n```python\nfrom collections import deque\n\ndef bfs(adj, start, n):\n    dist = [-1] * (n + 1)          # -1 = hali ko'rilmagan\n    dist[start] = 0\n    q = deque([start])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if dist[v] == -1:\n                dist[v] = dist[u] + 1\n                q.append(v)\n    return dist\n\nprint(bfs(adj, 1, 7)[1:])   # [0, 1, 1, 2, 2, -1, -1]\n```\n\n**C++:**\n\n```cpp\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int n, m; cin >> n >> m;\n    vector<vector<int>> adj(n + 1);\n    for (int i = 0; i < m; i++) {\n        int u, v; cin >> u >> v;\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n    vector<int> dist(n + 1, -1);\n    queue<int> q;\n    dist[1] = 0; q.push(1);\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        for (int v : adj[u])\n            if (dist[v] == -1) {\n                dist[v] = dist[u] + 1;\n                q.push(v);\n            }\n    }\n    for (int i = 1; i <= n; i++) cout << dist[i] << \" \";\n}\n```\n\nMurakkablik: **O(V + E)** vaqt va O(V) qo'shimcha xotira.\n\n## Nima uchun BFS eng qisqa yo'lni topadi?\n\nBFS uchlarni masofa bo'yicha o'sish tartibida ko'radi: avval 0, keyin 1, keyin 2 qadam uzoqdagilar. Shuning uchun uch birinchi marta topilganda, unga yetishning eng kam qadamli yo'li topilgan bo'ladi. Bu faqat **barcha qirralar bir xil uzunlikda** bo'lganda to'g'ri.\n\n## Panjara (grid) ustida BFS\n\nLabirint masalalarida har bir katak — uch, qo'shni bo'sh kataklar — qirra:\n\n```python\ndirs = [(1, 0), (-1, 0), (0, 1), (0, -1)]\n# (r, c) dan qo'shnilar: (r+dr, c+dc), agar panjara ichida va devor emas bo'lsa\n```\n\n## Keng tarqalgan xatolar\n\n1. **Uchni navbatdan olinganda belgilash** — bitta uch navbatga ko'p marta tushadi va dastur sekinlashadi.\n2. **Vaznli grafda BFS ishlatish** — noto'g'ri javob beradi, Dijkstra kerak.\n3. **Bog'lanmagan grafni unutish** — ba'zi uchlarga yetib bo'lmaydi (`-1`).\n4. **Python'da `list.pop(0)`** — `deque` ishlating.\n\n## Xulosa\n\nBFS grafni qatlam-qatlam, queue yordamida aylanib chiqadi va vaznsiz grafda eng qisqa masofani O(V + E) da topadi. U labirintlar, ijtimoiy tarmoqlar va \"eng kam qadam\" masalalarining asosiy vositasi.\n",
  "exercises": "1. Darsdagi grafda 4-uchdan boshlab BFS qiling. Har bir uchgacha masofani yozing.\n2. BFS ni shunday o'zgartiringki, u 1-uchdan `n`-uchgacha bo'lgan **yo'lning o'zini** ham chiqarsin (`parent` massivi yordamida).\n3. Panjaradagi labirint (`#` — devor, `.` — bo'sh) uchun S dan E gacha eng kam qadamni toping.\n4. Grafdagi bog'langan komponentlar sonini BFS yordamida toping."
 },
 {
  "status": "draft",
  "id": "primes-and-sieve",
  "module": "nt-primes",
  "title": "Tub sonlar va Eratosfen elagi",
  "summary": "Tub sonlar sonlar nazariyasining va kriptografiyaning asosi. Olimpiada masalalarida ko'pincha millionlab sonlar orasidan tub sonlarni tez topish kerak bo'ladi. Bu darsda tub sonni tekshirishning samarali usulini va Eratosfen elagi algoritmini o'rganasiz.",
  "objectives": [
   "Tub va murakkab sonlarni ta'riflash",
   "Tublikni O(√n) da tekshirish",
   "Eratosfen elagini yozish va uning murakkabligini bilish",
   "Elak yordamida sonni tub ko'paytuvchilarga ajratish"
  ],
  "tags": [
   "number theory",
   "primes",
   "sieve",
   "math",
   "python",
   "c++"
  ],
  "difficulty": "intermediate",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "CP-Algorithms — Sieve of Eratosthenes",
    "url": "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html"
   },
   {
    "title": "CSES — Mathematics bo'limi",
    "url": "https://cses.fi/problemset/"
   }
  ],
  "references": [
   {
    "title": "CP-Algorithms — Sieve of Eratosthenes",
    "url": "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html"
   },
   {
    "title": "Competitive Programmer's Handbook, 21-bob (Number theory)",
    "url": "https://cses.fi/book/book.pdf"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "true_false",
     "prompt": "1 tub son hisoblanadi.",
     "correctIndex": 1,
     "explanation": "Tub son aynan ikkita turli bo'luvchiga (1 va o'ziga) ega. 1 ning bitta bo'luvchisi bor, shuning uchun u tub emas."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "n ning tubligini tekshirish uchun bo'luvchilarni qaysi songacha tekshirish yetarli?",
     "options": [
      "n − 1",
      "n / 2",
      "√n",
      "log n"
     ],
     "correctIndex": 2,
     "explanation": "Agar n = a·b bo'lsa, a va b dan biri albatta √n dan katta emas."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Eratosfen elagining murakkabligi qanday?",
     "options": [
      "O(n²)",
      "O(n log log n)",
      "O(n√n)",
      "O(2ⁿ)"
     ],
     "correctIndex": 1,
     "explanation": "Elak O(n log log n) vaqtda ishlaydi — amalda deyarli chiziqli."
    },
    {
     "id": "q4",
     "type": "short_answer",
     "prompt": "1 dan 30 gacha nechta tub son bor? (son bilan)",
     "acceptedAnswers": [
      "10"
     ],
     "explanation": "2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — jami 10 ta."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **Tub son** — 1 dan katta va faqat ikkita bo'luvchisi (1 va o'zi) bor natural son: 2, 3, 5, 7, 11, 13, …\n- **Murakkab son** — 1 dan katta va tub bo'lmagan son: 4, 6, 8, 9, …\n- **1** na tub, na murakkab.\n\n**Arifmetikaning asosiy teoremasi:** 1 dan katta har bir natural son tub sonlar ko'paytmasi ko'rinishida yagona tarzda yoziladi. Masalan, $360 = 2^3 \\cdot 3^2 \\cdot 5$.\n\n## Tublikni tekshirish: O(√n)\n\nAgar $n = a \\cdot b$ bo'lsa, $a$ va $b$ dan biri $\\sqrt{n}$ dan oshmaydi. Shuning uchun bo'luvchilarni faqat $\\sqrt{n}$ gacha tekshirish yetarli:\n\n```python\ndef tubmi(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:      # i <= sqrt(n), kasr sonlarsiz\n        if n % i == 0:\n            return False\n        i += 1\n    return True\n\nprint([x for x in range(1, 31) if tubmi(x)])\n# [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]\n```\n\n$n = 10^{12}$ uchun ham bor-yo'g'i $10^6$ qadam.\n\n## Eratosfen elagi\n\nAgar **1 dan n gacha barcha** tub sonlar kerak bo'lsa, har birini alohida tekshirish sekin. Elak g'oyasi:\n\n1. 2 dan n gacha barcha sonlarni \"tub\" deb belgilang.\n2. Eng kichik belgilangan son `p` ni oling — u tub.\n3. `p` ning barcha karralilarini (`p²` dan boshlab) \"tub emas\" deb o'chiring.\n4. Keyingi o'chirilmagan songa o'ting va `p² > n` bo'lguncha takrorlang.\n\n```text\n2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20\np=2: 4, 6, 8, 10, 12, 14, 16, 18, 20 o'chiriladi\np=3: 9, 15 o'chiriladi (6, 12, 18 allaqachon o'chgan)\np=5: 25 > 20 — to'xtaymiz\nQolganlar: 2 3 5 7 11 13 17 19\n```\n\nNega `p²` dan? Chunki `p` ning undan kichik karralilari (`2p`, `3p`, …) kichikroq tub sonlar tomonidan allaqachon o'chirilgan.\n\n**Python:**\n\n```python\ndef elak(n):\n    tub = [True] * (n + 1)\n    tub[0] = tub[1] = False\n    p = 2\n    while p * p <= n:\n        if tub[p]:\n            for k in range(p * p, n + 1, p):\n                tub[k] = False\n        p += 1\n    return [i for i in range(n + 1) if tub[i]]\n\nprint(len(elak(10**6)))   # 78498\n```\n\n**C++:**\n\n```cpp\nvector<bool> tub(n + 1, true);\ntub[0] = tub[1] = false;\nfor (long long p = 2; p * p <= n; p++)\n    if (tub[p])\n        for (long long k = p * p; k <= n; k += p)\n            tub[k] = false;\n```\n\nMurakkablik: **O(n log log n)** vaqt, O(n) xotira. $n = 10^7$ gacha C++ da bemalol ishlaydi.\n\n## Bonus: eng kichik tub bo'luvchi (SPF)\n\nElakda har bir son uchun uning eng kichik tub bo'luvchisini saqlasak, istalgan sonni O(log n) da ko'paytuvchilarga ajratish mumkin:\n\n```python\ndef spf_elak(n):\n    spf = list(range(n + 1))\n    p = 2\n    while p * p <= n:\n        if spf[p] == p:\n            for k in range(p * p, n + 1, p):\n                if spf[k] == k:\n                    spf[k] = p\n        p += 1\n    return spf\n\nspf = spf_elak(1000)\nx, kop = 360, []\nwhile x > 1:\n    kop.append(spf[x]); x //= spf[x]\nprint(kop)   # [2, 2, 2, 3, 3, 5]\n```\n\n## Keng tarqalgan xatolar\n\n1. **1 ni tub deb hisoblash.**\n2. **`i <= sqrt(n)` ni kasr son bilan yozish** — yaxlitlash xatolari. `i * i <= n` ishlating (C++ da `long long`).\n3. **`p * p` overflow** — katta n da `int` yetmaydi.\n4. **Juda katta n (10⁹) uchun elak** — xotiraga sig'maydi; bunday holda √n gacha tekshirish yoki segmentli elak kerak.\n\n## Xulosa\n\nBitta sonni tekshirish uchun √n gacha bo'luvchilarni ko'rish yetarli. Ko'p sonlar uchun Eratosfen elagi barcha tub sonlarni O(n log log n) da topadi, SPF varianti esa tez ko'paytuvchilarga ajratish imkonini beradi.\n",
  "exercises": "1. 1 dan 100 gacha tub sonlarni elak bilan toping. Nechta chiqdi? (Javob: 25)\n2. Berilgan n (n ≤ 10¹²) uchun barcha tub ko'paytuvchilarini √n usulida toping.\n3. 10⁶ gacha bo'lgan \"egizak tub sonlar\" (farqi 2 ga teng juftliklar, masalan 11 va 13) sonini toping.\n4. `q` ta so'rov: har bir so'rovda [l, r] oraliqdagi tub sonlar sonini toping. *Maslahat: elak + prefix sum.*"
 },
 {
  "status": "draft",
  "id": "cp-platforms-roadmap",
  "module": "cpe-platforms",
  "title": "Sport dasturlash platformalari va o'rganish yo'l xaritasi",
  "summary": "Sport dasturlashni qayerdan boshlash kerak? Codeforces, AtCoder, LeetCode, CSES — ularning farqi nimada? ICPC va IOI qanday olimpiadalar? Bu dars platformalar, musobaqa formatlari va reyting tizimlari bilan tanishtirib, bosqichma-bosqich amaliy yo'l xaritasini beradi.",
  "objectives": [
   "Asosiy platformalar va ularning maqsadini farqlash",
   "ICPC va IOI olimpiadalarini bilish",
   "Online judge hukmlarini (AC, WA, TLE …) tushunish",
   "O'zingiz uchun realistik o'rganish rejasini tuzish"
  ],
  "tags": [
   "competitive programming",
   "codeforces",
   "atcoder",
   "leetcode",
   "icpc",
   "ioi",
   "roadmap"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Codeforces",
    "url": "https://codeforces.com/"
   },
   {
    "title": "AtCoder",
    "url": "https://atcoder.jp/"
   },
   {
    "title": "CSES Problem Set",
    "url": "https://cses.fi/problemset/"
   },
   {
    "title": "USACO Guide",
    "url": "https://usaco.guide/"
   }
  ],
  "references": [
   {
    "title": "ICPC — rasmiy sayt",
    "url": "https://icpc.global/"
   },
   {
    "title": "IOI — rasmiy sayt",
    "url": "https://ioinformatics.org/"
   },
   {
    "title": "LeetCode",
    "url": "https://leetcode.com/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "IOI kimlar uchun mo'ljallangan?",
     "options": [
      "Universitet talabalari jamoalari uchun",
      "Maktab o'quvchilari uchun",
      "Professional dasturchilar uchun",
      "Faqat o'qituvchilar uchun"
     ],
     "correctIndex": 1,
     "explanation": "IOI — maktab o'quvchilari uchun Xalqaro informatika olimpiadasi. ICPC esa universitet talabalari jamoalari uchun."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Online judge'da \"TLE\" nimani anglatadi?",
     "options": [
      "Noto'g'ri javob",
      "Vaqt chegarasidan oshib ketdi",
      "Kompilyatsiya xatosi",
      "Xotira chegarasidan oshdi"
     ],
     "correctIndex": 1,
     "explanation": "TLE — Time Limit Exceeded: dastur belgilangan vaqtda tugamadi. Odatda samaraliroq algoritm kerak."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Musobaqadan keyin editorial (rasmiy yechim tahlili)ni o'qish o'rganishning muhim qismi.",
     "correctIndex": 0,
     "explanation": "Yecha olmagan masalalaringizni editorial bilan tahlil qilish — eng tez o'sish usullaridan biri."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Sport (competitive) dasturlash** — algoritmik masalalarni cheklangan vaqtda to'g'ri va samarali yechish bo'yicha musobaqa. Yechimlar **online judge** — avtomatik tekshiruvchi tizim tomonidan yashirin testlarda tekshiriladi.\n\n## Asosiy platformalar\n\n| Platforma | Nima uchun yaxshi | Kim uchun |\n| --- | --- | --- |\n| [Codeforces](https://codeforces.com/) | Muntazam reytingli raundlar, katta hamjamiyat, editoriallar | Boshlang'ichdan yuqorigacha |\n| [AtCoder](https://atcoder.jp/) | Sifatli, aniq shartli masalalar; ABC raundlari boshlovchilarga qulay | Boshlang'ich va o'rta |\n| [CSES Problem Set](https://cses.fi/problemset/) | Mavzular bo'yicha tartiblangan klassik masalalar | Mavzularni tizimli o'rganish |\n| [LeetCode](https://leetcode.com/) | Texnik intervyu uslubidagi masalalar | Ishga tayyorgarlik |\n| [USACO Guide](https://usaco.guide/) | Bepul tuzilgan o'quv dasturi va izohlar | Maktab o'quvchilari |\n\n## Olimpiadalar\n\n- **IOI (International Olympiad in Informatics)** — maktab o'quvchilari uchun xalqaro olimpiada. Ishtirokchilar odatda milliy tanlovlar orqali saralanadi.\n- **ICPC (International Collegiate Programming Contest)** — universitet talabalari uchun jamoaviy musobaqa: uch kishilik jamoa bitta kompyuterda ishlaydi.\n\nTanlov tartibi va muddatlarini har doim rasmiy saytlar va milliy tashkilotchilardan tekshiring.\n\n## Online judge hukmlari\n\n| Hukm | Ma'nosi | Odatiy sabab |\n| --- | --- | --- |\n| **AC** — Accepted | Barcha testlar o'tdi ✅ | — |\n| **WA** — Wrong Answer | Noto'g'ri javob | Mantiqiy xato, chegaraviy holat |\n| **TLE** — Time Limit Exceeded | Vaqt yetmadi | Sekin algoritm, sekin kirish/chiqish |\n| **MLE** — Memory Limit Exceeded | Xotira yetmadi | Juda katta massivlar |\n| **RE** — Runtime Error | Dastur yiqildi | Massiv chegarasidan chiqish, nolga bo'lish |\n| **CE** — Compilation Error | Kompilyatsiya xatosi | Sintaksis, noto'g'ri til tanlangan |\n\n## Musobaqa formatlari va reyting\n\n- **Individual raundlar** (Codeforces, AtCoder): odatda 2–3 soat, bir nechta masala, qiyinlik o'sib boradi.\n- **Jarima tizimi:** ko'p platformalarda noto'g'ri urinishlar va vaqt natijaga ta'sir qiladi — aniq qoidalar platformaga bog'liq.\n- **Reyting:** har bir reytingli musobaqadan keyin natijangizga qarab o'zgaradi. Reyting — o'sishni o'lchash vositasi, maqsad emas.\n\n## Amaliy yo'l xaritasi\n\n| Bosqich | Mavzular | Amaliyot |\n| --- | --- | --- |\n| **1. Asoslar** (1–2 oy) | Bitta til (C++ yoki Python), kirish/chiqish, shart, sikl, massiv, satr | CSES Introductory, AtCoder ABC ning A–B masalalari |\n| **2. Asosiy algoritmlar** (2–3 oy) | Saralash, binary search, prefix sum, two pointers, greedy, Big O | Codeforces Div. 3/4, AtCoder ABC C masalalari |\n| **3. O'rta daraja** (3–6 oy) | Rekursiya, DP asoslari, BFS/DFS, sonlar nazariyasi | CSES DP va Graph bo'limlari, AtCoder Educational DP |\n| **4. Chuqurlashish** | Dijkstra, DSU, segment tree, murakkab DP | Div. 2 raundlari, virtual musobaqalar |\n\n### Kundalik odatlar\n\n1. **Har kuni oz-ozdan** — bir kunda 10 ta emas, har kuni 1–2 ta masala.\n2. **Darajangizdan biroz qiyinroq masalalar** tanlang.\n3. **30–45 daqiqa** urinib ko'ring, keyin editorialni o'qing va masalani **o'zingiz qaytadan yozing**.\n4. **Xatolar daftari** yuriting: qaysi g'oyani bilmagansiz?\n5. **Musobaqalarda muntazam qatnashing** — bosim ostida ishlash ham ko'nikma.\n\n## Mualliflik huquqi haqida\n\nPlatformalardagi masala shartlari ularning mualliflariga tegishli. Ularni ko'chirib tarqatmang — havolasini ulashing. NeuroVortex darslaridagi mashqlar original holda yozilgan.\n\n## Keng tarqalgan xatolar\n\n1. Faqat oson masalalarni yechib, \"comfort zone\" da qolish.\n2. Editorialni darhol o'qish — avval o'zingiz o'ylang.\n3. Reytingga haddan tashqari e'tibor berish.\n4. Bir vaqtda ko'p tilni o'rganishga urinish.\n\n## Xulosa\n\nBoshlash uchun bitta til, bitta asosiy platforma va muntazam reja yetarli. CSES mavzularni tizimli o'rgatadi, Codeforces va AtCoder musobaqa tajribasini beradi. Eng muhimi — izchillik va har bir yechilmagan masaladan saboq olish.\n",
  "exercises": "1. Codeforces va AtCoder'da hisob oching va profilingizni sozlang.\n2. CSES Introductory Problems bo'limidan dastlabki 5 ta masalani yeching.\n3. Keyingi bir hafta ichidagi bitta AtCoder ABC yoki Codeforces Div. 3/4 raundida qatnashing. Natijangizni va yecha olmagan masalalar editorialini tahlil qiling.\n4. Yuqoridagi jadval asosida o'zingiz uchun 3 oylik haftalik reja tuzing."
 },
 {
  "status": "draft",
  "id": "binary-number-system",
  "module": "csf-data",
  "title": "Ikkilik sanoq sistemasi: kompyuter sonlarni qanday ko'radi",
  "summary": "Kompyuter ichida faqat ikki holat bor: tok bor (1) yoki yo'q (0). Shu ikki raqam yordamida sonlar, matnlar, rasmlar va videolar saqlanadi. Bu darsda ikkilik sanoq sistemasini, o'nlikdan ikkilikka va aksincha o'tkazishni hamda bit va baytni o'rganasiz.",
  "objectives": [
   "Pozitsion sanoq sistemasi g'oyasini tushunish",
   "O'nlik sonni ikkilikka va ikkilikni o'nlikka o'tkazish",
   "Bit, bayt va n bitda nechta qiymat saqlanishini bilish",
   "O'n oltilik (hex) sistemaga qisqacha kirish"
  ],
  "tags": [
   "binary",
   "number systems",
   "bits",
   "bytes",
   "hexadecimal"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Khan Academy — Computers and the Internet",
    "url": "https://www.khanacademy.org/computing/computers-and-internet"
   },
   {
    "title": "CS50 (Harvard) — bepul kurs",
    "url": "https://cs50.harvard.edu/x/"
   }
  ],
  "references": [
   {
    "title": "Khan Academy — Bits and bytes",
    "url": "https://www.khanacademy.org/computing/computers-and-internet"
   },
   {
    "title": "Python Docs — bin(), int() funksiyalari",
    "url": "https://docs.python.org/3/library/functions.html"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "short_answer",
     "prompt": "Ikkilik 1011 sonini o'nlikka o'tkazing.",
     "acceptedAnswers": [
      "11"
     ],
     "explanation": "1·8 + 0·4 + 1·2 + 1·1 = 11."
    },
    {
     "id": "q2",
     "type": "short_answer",
     "prompt": "O'nlik 13 sonini ikkilikka o'tkazing.",
     "acceptedAnswers": [
      "1101"
     ],
     "explanation": "13 = 8 + 4 + 1 = 1101₂."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "8 bit (1 bayt) yordamida nechta turli qiymatni ifodalash mumkin?",
     "options": [
      "8",
      "16",
      "255",
      "256"
     ],
     "correctIndex": 3,
     "explanation": "2⁸ = 256 ta qiymat: 0 dan 255 gacha."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "O'n oltilik FF o'nlikda nechaga teng?",
     "options": [
      "15",
      "16",
      "255",
      "256"
     ],
     "correctIndex": 2,
     "explanation": "F = 15, FF = 15·16 + 15 = 255."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Sanoq sistemasi** — sonlarni yozish qoidasi. Biz kundalik hayotda **o'nlik (decimal)** sistemadan foydalanamiz: 10 ta raqam (0–9).\n\n**Ikkilik (binary) sistema** — faqat ikki raqamdan (0 va 1) foydalanadigan sistema. Kompyuterda har bir 0 yoki 1 **bit** (binary digit) deyiladi.\n\n## Nega kompyuter ikkilik sistemadan foydalanadi?\n\nElektron sxemada ikki holatni ajratish eng ishonchli: kuchlanish **bor** yoki **yo'q**. 10 ta turli kuchlanish darajasini ajratish qiyinroq va xatoga moyil bo'lardi.\n\n## Pozitsion sistema g'oyasi\n\nO'nlikda har bir xona 10 ning darajasi:\n\n$$472 = 4 \\cdot 10^2 + 7 \\cdot 10^1 + 2 \\cdot 10^0$$\n\nIkkilikda esa har bir xona **2 ning darajasi**:\n\n| Xona | 2⁷ | 2⁶ | 2⁵ | 2⁴ | 2³ | 2² | 2¹ | 2⁰ |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Qiymati | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |\n\n## Ikkilikdan o'nlikka\n\n$1011_2$ ni o'tkazamiz:\n\n$$1 \\cdot 8 + 0 \\cdot 4 + 1 \\cdot 2 + 1 \\cdot 1 = 11_{10}$$\n\nQoida: 1 turgan xonalarning qiymatlarini qo'shing.\n\n## O'nlikdan ikkilikka\n\n**Usul: 2 ga ketma-ket bo'lish.** Qoldiqlarni pastdan yuqoriga o'qiymiz. 13 ni o'tkazamiz:\n\n```text\n13 : 2 = 6, qoldiq 1   ↑\n 6 : 2 = 3, qoldiq 0   │\n 3 : 2 = 1, qoldiq 1   │\n 1 : 2 = 0, qoldiq 1   │  pastdan yuqoriga o'qing\n                         → 1101₂\n```\n\nTekshiramiz: $8 + 4 + 0 + 1 = 13$ ✓\n\n## Bit va bayt\n\n- **1 bit** — 0 yoki 1.\n- **1 bayt (byte) = 8 bit.**\n- `n` bit bilan $2^n$ ta turli qiymat ifodalanadi.\n\n| Bitlar | Qiymatlar soni | Diapazon (manfiy bo'lmagan) |\n| --- | --- | --- |\n| 1 | 2 | 0–1 |\n| 4 | 16 | 0–15 |\n| 8 | 256 | 0–255 |\n| 16 | 65 536 | 0–65 535 |\n| 32 | ~4.29 mlrd | 0–4 294 967 295 |\n\nMasalan, rasmdagi har bir rang kanali (qizil, yashil, ko'k) ko'pincha 8 bit — shuning uchun qiymatlar 0 dan 255 gacha.\n\n## O'n oltilik (hexadecimal) sistema\n\n16 ta raqam: 0–9 va A(10), B(11), C(12), D(13), E(14), F(15). Har bir hex raqam aynan **4 bit**ga to'g'ri keladi, shuning uchun uzun ikkilik sonlarni qisqa yozish uchun qulay:\n\n$$1111\\,1111_2 = \\text{FF}_{16} = 255_{10}$$\n\nVeb-ranglar shunday yoziladi: `#3989E8` → qizil `39`, yashil `89`, ko'k `E8`.\n\n## Kodda tekshirish\n\n```python\nprint(bin(13))          # 0b1101\nprint(int(\"1011\", 2))   # 11\nprint(hex(255))         # 0xff\nprint(int(\"FF\", 16))    # 255\n```\n\n```cpp\n#include <bitset>\n#include <iostream>\nint main() {\n    std::cout << std::bitset<8>(13) << \"\\n\";  // 00001101\n}\n```\n\n## Keng tarqalgan xatolar\n\n1. **Qoldiqlarni teskari tartibda o'qimaslik** — ular pastdan yuqoriga o'qiladi.\n2. **Xona qiymatlarini noldan emas, birdan boshlash** — eng o'ng xona $2^0 = 1$.\n3. **8 bitning maksimal qiymatini 256 deb o'ylash** — 256 ta qiymat bor, lekin eng kattasi 255.\n\n## Xulosa\n\nKompyuter barcha ma'lumotni 0 va 1 bilan saqlaydi. Ikkilik sistema — pozitsion sistema, unda har bir xona 2 ning darajasi. `n` bit $2^n$ ta qiymatni ifodalaydi, hex esa uzun ikkilik sonlarni qisqa yozish usuli.\n",
  "exercises": "1. Ikkilikdan o'nlikka o'tkazing: 1001, 11111, 1000000.\n2. O'nlikdan ikkilikka o'tkazing: 25, 100, 255.\n3. 10 bit bilan nechta turli qiymat ifodalash mumkin?\n4. `#26A67A` rangining qizil, yashil, ko'k qiymatlarini o'nlikda toping.\n5. Python'da istalgan musbat butun sonni ikkilikka o'tkazadigan funksiyani `bin()` ishlatmasdan yozing.\n\n*Javoblar: 1) 9, 31, 64; 2) 11001, 1100100, 11111111; 3) 1024; 4) 38, 166, 122.*"
 },
 {
  "status": "draft",
  "id": "how-dns-works",
  "module": "cn-basics",
  "title": "DNS qanday ishlaydi: domen nomidan IP manzilgacha",
  "summary": "Brauzerga sayt nomini yozganingizda kompyuter avval bu nomga mos IP manzilni topishi kerak. Bu vazifani DNS — internetning \"telefon kitobi\" bajaradi. Bu darsda DNS so'rovi qadamma-qadam qanday o'tishini, asosiy yozuv turlarini va keshlashni o'rganasiz.",
  "objectives": [
   "IP manzil va domen nomi farqini tushunish",
   "DNS so'rovi bosqichlarini (resolver, root, TLD, authoritative) tushuntirish",
   "A, AAAA, CNAME, MX yozuvlarini farqlash",
   "Kesh va TTL nima uchun kerakligini bilish"
  ],
  "tags": [
   "dns",
   "networks",
   "internet",
   "ip address"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Cloudflare Learning Center — What is DNS?",
    "url": "https://www.cloudflare.com/learning/dns/what-is-dns/"
   },
   {
    "title": "MDN — How the web works",
    "url": "https://developer.mozilla.org/"
   }
  ],
  "references": [
   {
    "title": "RFC 1034 — Domain Names: Concepts and Facilities",
    "url": "https://www.rfc-editor.org/rfc/rfc1034"
   },
   {
    "title": "Cloudflare — DNS record types",
    "url": "https://www.cloudflare.com/learning/dns/dns-records/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "DNS ning asosiy vazifasi nima?",
     "options": [
      "Saytni shifrlash",
      "Domen nomini IP manzilga aylantirish",
      "Fayllarni saqlash",
      "Viruslarni aniqlash"
     ],
     "correctIndex": 1,
     "explanation": "DNS domen nomlarini (masalan, example.com) IP manzillarga aylantiradi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Domen uchun IPv4 manzilni qaysi DNS yozuvi saqlaydi?",
     "options": [
      "MX",
      "AAAA",
      "A",
      "CNAME"
     ],
     "correctIndex": 2,
     "explanation": "A — IPv4, AAAA — IPv6, MX — pochta serveri, CNAME — boshqa nomga taxallus."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "TTL DNS javobi keshda qancha vaqt saqlanishini belgilaydi.",
     "correctIndex": 0,
     "explanation": "TTL (Time To Live) — yozuv keshda necha soniya saqlanishi mumkinligini ko'rsatadi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": ".uz, .com, .org kabi qismlar uchun qaysi serverlar javobgar?",
     "options": [
      "Root serverlar",
      "TLD serverlar",
      "Brauzer",
      "Router"
     ],
     "correctIndex": 1,
     "explanation": "TLD (Top-Level Domain) serverlari o'z zonasidagi domenlar uchun authoritative serverlarni ko'rsatadi."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **IP manzil** — tarmoqdagi qurilmaning raqamli manzili. Masalan, IPv4: `93.184.215.14`, IPv6: `2606:2800:21f:cb07:6820:80da:af6b:8b2c`.\n- **Domen nomi** — odamlar uchun qulay nom: `example.com`.\n- **DNS (Domain Name System)** — domen nomlarini IP manzillarga aylantiruvchi taqsimlangan tizim.\n\nDNS ni telefon kitobiga o'xshatish mumkin: siz \"Aziz\" deb qidirasiz, kitob sizga uning raqamini beradi.\n\n## Domen nomining tuzilishi\n\n`www.example.com.` o'ngdan chapga o'qiladi:\n\n```text\n   www   .   example   .   com   .\n    │          │           │     └── root (ildiz, odatda yozilmaydi)\n    │          │           └──────── TLD (Top-Level Domain)\n    │          └──────────────────── ikkinchi darajali domen\n    └─────────────────────────────── subdomen\n```\n\n## DNS so'rovi qadamma-qadam\n\nSiz brauzerga `www.example.com` yozdingiz:\n\n```text\n Brauzer/OS kesh ──(yo'q)──► Recursive resolver (masalan, provayder)\n                                   │\n                                   ├─1──► Root server:     \".com qayerda?\"  → TLD serverlar ro'yxati\n                                   ├─2──► .com TLD server: \"example.com?\"   → authoritative server\n                                   └─3──► Authoritative:   \"www.example.com?\" → 93.184.215.14\n                                   │\n Brauzer ◄──────── IP manzil ──────┘   (natija keshlanadi)\n```\n\n1. **Kesh tekshiriladi** — brauzer va operatsion tizim bu nomni yaqinda so'raganmi?\n2. **Recursive resolver** (odatda internet provayderingiz yoki siz tanlagan DNS xizmati) so'rovni qabul qiladi.\n3. Resolver **root server**dan `.com` zonasini kim boshqarishini so'raydi.\n4. **TLD server** `example.com` uchun **authoritative** serverni ko'rsatadi.\n5. **Authoritative server** yakuniy javobni — IP manzilni beradi.\n6. Resolver javobni keshlab, brauzerga qaytaradi. Brauzer shu IP ga ulanib, sahifani so'raydi.\n\nBularning barchasi odatda soniyaning kichik bir qismida bajariladi.\n\n## Asosiy DNS yozuvlari\n\n| Yozuv | Vazifasi | Misol |\n| --- | --- | --- |\n| **A** | Nomni IPv4 manzilga bog'laydi | `example.com → 93.184.215.14` |\n| **AAAA** | Nomni IPv6 manzilga bog'laydi | `example.com → 2606:2800:…` |\n| **CNAME** | Boshqa nomga taxallus | `www.example.com → example.com` |\n| **MX** | Domen uchun pochta serveri | `example.com → mail.example.com` |\n| **TXT** | Matnli ma'lumot (masalan, domen egaligini tasdiqlash) | `\"v=spf1 …\"` |\n| **NS** | Domen uchun authoritative serverlar | `example.com → ns1.provider.net` |\n\n## Kesh va TTL\n\nHar bir DNS javobida **TTL (Time To Live)** bor — yozuv keshda necha soniya saqlanishi mumkinligi. Kesh tufayli har safar butun zanjir bo'ylab so'rov yuborilmaydi va internet tezroq ishlaydi.\n\nShuning uchun sayt egasi IP manzilni o'zgartirsa, yangilanish hamma joyga darhol emas, eski TTL tugagach tarqaladi.\n\n## Amaliy misol\n\nTerminalda DNS so'rovini o'zingiz yuborishingiz mumkin:\n\n```bash\nnslookup example.com\n# yoki (Linux/macOS)\ndig example.com A\n```\n\nJavobda IP manzil va TTL ko'rinadi.\n\n## Keng tarqalgan xatolar (tushunchalarda)\n\n1. **\"DNS saytni yuklaydi\" deb o'ylash.** DNS faqat manzilni topadi; sahifani esa HTTP/HTTPS orqali veb-server beradi.\n2. **Domen va hostingni chalkashtirish.** Domen — nom, hosting — sayt fayllari joylashgan server.\n3. **O'zgarishlar darhol ko'rinadi deb kutish** — TTL va kesh sababli kechikish bo'ladi.\n\n## Xulosa\n\nDNS — domen nomlarini IP manzillarga aylantiradigan taqsimlangan tizim. So'rov kesh → recursive resolver → root → TLD → authoritative server zanjiri bo'ylab o'tadi. A, AAAA, CNAME, MX — eng ko'p uchraydigan yozuvlar, TTL esa javob qancha vaqt keshlanishini belgilaydi.\n",
  "exercises": "1. `nslookup` yoki `dig` bilan uchta turli saytning IP manzilini toping. Ularda IPv6 (AAAA) bormi?\n2. Bitta domenning MX yozuvini toping: u qaysi pochta xizmatidan foydalanadi?\n3. O'z so'zlaringiz bilan yozing: brauzerga manzil yozilgandan sahifa ochilgunicha nimalar sodir bo'ladi? (DNS, TCP ulanish, HTTPS so'rov)\n4. Nima uchun DNS bitta markaziy server emas, taqsimlangan tizim sifatida qurilgan? 2–3 sabab keltiring."
 },
 {
  "status": "draft",
  "id": "sql-basics-select",
  "module": "db-sql",
  "title": "SQL asoslari: jadvallar va SELECT so'rovi",
  "summary": "Deyarli har bir ilova — bank, onlayn do'kon yoki ta'lim platformasi — ma'lumotlarni bazada saqlaydi. SQL — relyatsion ma'lumotlar bazalari bilan gaplashish tili. Bu darsda jadval tuzilishini, SELECT, WHERE, ORDER BY va agregat funksiyalarni o'rganasiz.",
  "objectives": [
   "Jadval, qator, ustun va primary key tushunchalarini bilish",
   "SELECT, WHERE, ORDER BY, LIMIT bilan so'rov yozish",
   "COUNT, AVG, MAX va GROUP BY dan foydalanish",
   "Ikki jadvalni JOIN bilan birlashtirish g'oyasini tushunish"
  ],
  "tags": [
   "sql",
   "databases",
   "select",
   "relational"
  ],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "SQLite Online — brauzerda SQL mashq qilish",
    "url": "https://sqliteonline.com/"
   },
   {
    "title": "SQLBolt — interaktiv SQL darslari",
    "url": "https://sqlbolt.com/"
   }
  ],
  "references": [
   {
    "title": "SQLite Documentation — SELECT",
    "url": "https://www.sqlite.org/lang_select.html"
   },
   {
    "title": "PostgreSQL Tutorial (rasmiy hujjat)",
    "url": "https://www.postgresql.org/docs/current/tutorial-sql.html"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Jadvaldagi har bir qatorni yagona aniqlaydigan ustun nima deyiladi?",
     "options": [
      "Foreign key",
      "Primary key",
      "Index",
      "View"
     ],
     "correctIndex": 1,
     "explanation": "Primary key — har bir qator uchun takrorlanmas identifikator."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Bahosi 80 dan yuqori talabalarni tanlash uchun qaysi qism ishlatiladi?",
     "options": [
      "ORDER BY",
      "WHERE",
      "GROUP BY",
      "LIMIT"
     ],
     "correctIndex": 1,
     "explanation": "WHERE qatorlarni shart bo'yicha filtrlaydi: WHERE score > 80."
    },
    {
     "id": "q3",
     "type": "short_answer",
     "prompt": "Jadvaldagi qatorlar sonini qaytaradigan agregat funksiya nomini yozing.",
     "acceptedAnswers": [
      "COUNT",
      "count",
      "COUNT(*)"
     ],
     "explanation": "SELECT COUNT(*) FROM students; — qatorlar sonini qaytaradi."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "ORDER BY score DESC natijani kamayish tartibida saralaydi.",
     "correctIndex": 0,
     "explanation": "DESC — kamayish, ASC (sukut bo'yicha) — o'sish tartibi."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **Ma'lumotlar bazasi (database)** — tartiblangan ma'lumotlar to'plami.\n- **Relyatsion baza** — ma'lumotlar o'zaro bog'langan **jadvallarda** saqlanadi.\n- **SQL (Structured Query Language)** — relyatsion bazalar bilan ishlash uchun standart til.\n\n## Jadval tuzilishi\n\n`students` jadvali:\n\n| id | name | city | score |\n| --- | --- | --- | --- |\n| 1 | Aziza | Toshkent | 92 |\n| 2 | Bekzod | Samarqand | 78 |\n| 3 | Dilnoza | Toshkent | 85 |\n| 4 | Jasur | Buxoro | 64 |\n\n- **Ustun (column)** — bitta xususiyat: `name`, `score`.\n- **Qator (row)** — bitta yozuv: bitta talaba.\n- **Primary key** — har bir qatorni yagona aniqlaydigan ustun: `id`.\n\nJadvalni yaratish:\n\n```sql\nCREATE TABLE students (\n  id     INTEGER PRIMARY KEY,\n  name   TEXT NOT NULL,\n  city   TEXT,\n  score  INTEGER\n);\n\nINSERT INTO students (id, name, city, score) VALUES\n  (1, 'Aziza', 'Toshkent', 92),\n  (2, 'Bekzod', 'Samarqand', 78),\n  (3, 'Dilnoza', 'Toshkent', 85),\n  (4, 'Jasur', 'Buxoro', 64);\n```\n\n## SELECT — ma'lumot o'qish\n\n```sql\nSELECT name, score FROM students;      -- tanlangan ustunlar\nSELECT * FROM students;                -- barcha ustunlar\n```\n\n### WHERE — filtrlash\n\n```sql\nSELECT name, score\nFROM students\nWHERE city = 'Toshkent' AND score >= 85;\n```\n\nNatija: Aziza (92), Dilnoza (85).\n\n### ORDER BY va LIMIT — saralash va cheklash\n\n```sql\nSELECT name, score\nFROM students\nORDER BY score DESC\nLIMIT 3;                -- eng yuqori 3 ta natija\n```\n\n## Agregat funksiyalar va GROUP BY\n\n| Funksiya | Vazifasi |\n| --- | --- |\n| `COUNT(*)` | Qatorlar soni |\n| `AVG(col)` | O'rtacha qiymat |\n| `MAX(col)` / `MIN(col)` | Eng katta / kichik |\n| `SUM(col)` | Yig'indi |\n\n```sql\nSELECT COUNT(*) AS jami, AVG(score) AS ortacha FROM students;\n-- jami: 4, ortacha: 79.75\n\nSELECT city, COUNT(*) AS talabalar, MAX(score) AS eng_yuqori\nFROM students\nGROUP BY city;\n```\n\n| city | talabalar | eng_yuqori |\n| --- | --- | --- |\n| Buxoro | 1 | 64 |\n| Samarqand | 1 | 78 |\n| Toshkent | 2 | 92 |\n\n## JOIN — jadvallarni bog'lash (kirish)\n\nIkkinchi jadval `courses` va ular orasidagi bog'lanish `enrollments` bo'lsin. `enrollments.student_id` — **foreign key**, u `students.id` ga ishora qiladi:\n\n```sql\nSELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON s.id = e.student_id\nJOIN courses  c ON c.id = e.course_id;\n```\n\nBu so'rov qaysi talaba qaysi kursga yozilganini ko'rsatadi. JOIN keyingi darslarda batafsil o'rganiladi.\n\n## Keng tarqalgan xatolar\n\n1. **Matnni qo'shtirnoqsiz yozish:** `WHERE city = Toshkent` ❌ → `WHERE city = 'Toshkent'` ✅\n2. **GROUP BY siz agregat bilan oddiy ustunni aralashtirish:** `SELECT city, COUNT(*) FROM students;` — ko'p bazalarda xato yoki kutilmagan natija beradi.\n3. **`= NULL` yozish:** NULL ni tekshirish uchun `IS NULL` ishlating.\n4. **WHERE siz UPDATE/DELETE** — barcha qatorlar o'zgaradi! Har doim avval SELECT bilan tekshiring.\n\n## Xulosa\n\nSQL so'rovining asosiy tuzilishi: `SELECT ustunlar FROM jadval WHERE shart GROUP BY … ORDER BY … LIMIT …`. Agregat funksiyalar ma'lumotlarni umumlashtiradi, JOIN esa bog'langan jadvallarni birlashtiradi.\n",
  "exercises": "[SQLite Online](https://sqliteonline.com/) da yuqoridagi jadvalni yarating va quyidagi so'rovlarni yozing:\n\n1. Bahosi 70 dan past bo'lgan talabalar ismlari.\n2. Talabalarni ism bo'yicha alifbo tartibida chiqaring.\n3. Har bir shahar bo'yicha o'rtacha ball.\n4. Eng yuqori ball olgan talabaning ismi (ikki usulda: `ORDER BY … LIMIT 1` va `MAX` bilan ichki so'rov).\n5. `courses` va `enrollments` jadvallarini yarating, ma'lumot qo'shing va JOIN so'rovini ishga tushiring."
 },
 {
  "status": "draft",
  "id": "hashing-vs-encryption",
  "module": "cyb-crypto",
  "title": "Xeshlash va shifrlash: farqi nimada va qachon ishlatiladi",
  "summary": "Parollar qanday saqlanadi? Xabar qanday qilib faqat qabul qiluvchiga tushunarli bo'ladi? Bu darsda kiberxavfsizlikning ikki asosiy vositasi — shifrlash (encryption) va xeshlash (hashing) — o'rtasidagi farqni himoyaviy nuqtai nazardan o'rganasiz.",
  "objectives": [
   "Shifrlash va xeshlash farqini tushuntirish",
   "Simmetrik va asimmetrik shifrlashni farqlash",
   "Parollar nima uchun xeshlanishi va \"salt\" vazifasini bilish",
   "Har bir vositani to'g'ri vaziyatda tanlash"
  ],
  "tags": [
   "cybersecurity",
   "hashing",
   "encryption",
   "passwords",
   "cryptography"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "OWASP Password Storage Cheat Sheet",
    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
   },
   {
    "title": "Cloudflare — What is encryption?",
    "url": "https://www.cloudflare.com/learning/ssl/what-is-encryption/"
   }
  ],
  "references": [
   {
    "title": "OWASP — Password Storage Cheat Sheet",
    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
   },
   {
    "title": "NIST — Hash Functions (FIPS 180-4, SHA-2)",
    "url": "https://csrc.nist.gov/projects/hash-functions"
   },
   {
    "title": "Python Docs — hashlib",
    "url": "https://docs.python.org/3/library/hashlib.html"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Xeshlashning asosiy xususiyati qaysi?",
     "options": [
      "Kalit bilan orqaga qaytariladi",
      "Bir tomonlama: xeshdan asl ma'lumotni tiklash amalda mumkin emas",
      "Faqat rasmlar uchun ishlaydi",
      "Natija uzunligi kirishga teng"
     ],
     "correctIndex": 1,
     "explanation": "Kriptografik xesh funksiyasi bir tomonlama va natija uzunligi doimiy."
    },
    {
     "id": "q2",
     "type": "true_false",
     "prompt": "Foydalanuvchi parollarini serverda shifrlab (keyin ochish imkoni bilan) saqlash eng yaxshi amaliyot.",
     "correctIndex": 1,
     "explanation": "Parollar maxsus sekin xesh funksiyalari (Argon2, bcrypt, scrypt) va salt bilan xeshlanadi — ularni ochish kerak emas."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Asimmetrik shifrlashda nechta kalit ishlatiladi?",
     "options": [
      "1",
      "2 (ochiq va yopiq)",
      "3",
      "Kalit ishlatilmaydi"
     ],
     "correctIndex": 1,
     "explanation": "Ochiq kalit bilan shifrlanadi, faqat mos yopiq kalit bilan ochiladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "\"Salt\" nima uchun kerak?",
     "options": [
      "Xeshni tezlashtirish uchun",
      "Bir xil parollar har xil xeshga ega bo'lishi va tayyor jadvallar bilan buzishni qiyinlashtirish uchun",
      "Parolni qisqartirish uchun",
      "Shifrlash kaliti sifatida"
     ],
     "correctIndex": 1,
     "explanation": "Har bir foydalanuvchi uchun tasodifiy salt bir xil parollarning xeshlarini farqli qiladi."
    }
   ]
  },
  "content": "> Bu dars **himoyaviy va qonuniy** maqsadlar uchun: o'z tizimlaringiz va ma'lumotlaringizni to'g'ri himoya qilishni o'rganish.\n\n## Ta'rif\n\n- **Shifrlash (encryption)** — ma'lumotni kalit yordamida o'qib bo'lmaydigan ko'rinishga keltirish. Mos kalit bilan **qaytadan ochish (decrypt) mumkin**. Maqsad — **maxfiylik**.\n- **Xeshlash (hashing)** — istalgan uzunlikdagi ma'lumotdan **doimiy uzunlikdagi \"barmoq izi\"**ni hisoblash. **Orqaga qaytarib bo'lmaydi**. Maqsad — **yaxlitlikni tekshirish** va parollarni xavfsiz saqlash.\n\n## Batafsil tushuntirish\n\n### Shifrlash\n\n```text\n\"Salom\"  ──[kalit bilan shifrlash]──►  \"x9#kQ2…\"  ──[kalit bilan ochish]──►  \"Salom\"\n```\n\n**1. Simmetrik shifrlash** — shifrlash va ochish uchun **bitta kalit**. Tez, katta hajmdagi ma'lumot uchun qulay. Muammo: kalitni xavfsiz yetkazish. Misol: AES.\n\n**2. Asimmetrik shifrlash** — **ikki kalit**: ochiq (public) va yopiq (private). Ochiq kalit bilan shifrlangan ma'lumotni faqat mos yopiq kalit ochadi. Misol: RSA, elliptik egri chiziqlarga asoslangan algoritmlar.\n\nAmalda **HTTPS** ikkalasini birga ishlatadi: asimmetrik usul bilan xavfsiz tarzda umumiy kalit kelishiladi, so'ng ma'lumotlar tezkor simmetrik shifrlash bilan uzatiladi.\n\n### Xeshlash\n\n```text\n\"Salom\"   ──SHA-256──►  64 ta hex belgidan iborat doimiy uzunlikdagi qator\n\"Salom!\"  ──SHA-256──►  butunlay boshqa qator (bitta belgi o'zgarsa ham)\n```\n\nYaxshi kriptografik xesh funksiyasining xususiyatlari:\n1. **Deterministik** — bir xil kirish → har doim bir xil xesh.\n2. **Bir tomonlama** — xeshdan asl ma'lumotni topish amalda mumkin emas.\n3. **Ko'chki effekti** — kirishdagi kichik o'zgarish natijani butunlay o'zgartiradi.\n4. **To'qnashuvlarga chidamlilik** — bir xil xeshga ega ikki xil kirishni topish amalda mumkin emas.\n\n## Taqqoslash\n\n| | Shifrlash | Xeshlash |\n| --- | --- | --- |\n| Orqaga qaytarish | Ha, kalit bilan | Yo'q |\n| Kalit | Kerak | Kerak emas |\n| Natija uzunligi | Ma'lumotga bog'liq | Doimiy |\n| Asosiy maqsad | Maxfiylik | Yaxlitlik, parollarni saqlash |\n| Misollar | AES, RSA | SHA-256; parollar uchun Argon2, bcrypt, scrypt |\n\n## Amaliy misollar\n\n### 1. Fayl yaxlitligini tekshirish\n\nDastur yuklab olganingizda sayt fayl xeshini e'lon qiladi. Siz yuklangan faylning xeshini hisoblab solishtirasiz — mos kelsa, fayl o'zgartirilmagan.\n\n```python\nimport hashlib\n\nwith open(\"dastur.zip\", \"rb\") as f:\n    print(hashlib.sha256(f.read()).hexdigest())\n```\n\n### 2. Parollarni saqlash\n\nServer parolni **hech qachon ochiq holda saqlamaydi**. Buning o'rniga:\n\n1. Har bir foydalanuvchi uchun tasodifiy **salt** yaratiladi.\n2. `parol + salt` maxsus **sekin** xesh funksiyasidan o'tkaziladi (OWASP tavsiyasi: Argon2id, scrypt yoki bcrypt).\n3. Bazada faqat salt va xesh saqlanadi.\n4. Kirishda kiritilgan parol shu tarzda xeshlanib, saqlangan xesh bilan solishtiriladi.\n\nNega **sekin** funksiya? Hujumchi bazani o'g'irlasa ham, har bir parolni taxmin qilish juda ko'p vaqt talab qilsin. SHA-256 kabi tez funksiyalar parollar uchun mos emas.\n\n## Keng tarqalgan xatolar\n\n1. **\"Xeshlash — shifrlashning bir turi\" deb o'ylash.** Xeshni ochib bo'lmaydi.\n2. **Parollarni tez xesh funksiyasi (MD5, SHA-1, oddiy SHA-256) bilan saltsiz saqlash.**\n3. **O'zingiz kriptografik algoritm ixtiro qilish.** Doim sinovdan o'tgan kutubxonalardan foydalaning.\n4. **Shifrlash kalitini shifrlangan ma'lumot yonida saqlash.**\n\n## Xulosa\n\nShifrlash — maxfiylik uchun va kalit bilan qaytariladi; xeshlash — yaxlitlik va parollar uchun, qaytarilmaydi. Parollar maxsus sekin xesh funksiyalari va salt bilan saqlanadi. Kriptografiyada har doim tekshirilgan standart va kutubxonalarga tayaning.\n",
  "exercises": "1. Python'da `hashlib.sha256` yordamida \"NeuroVortex\" va \"neurovortex\" so'zlarining xeshlarini hisoblang. Natijalar qanchalik farq qiladi?\n2. Quyidagi vaziyatlarning har biri uchun shifrlash yoki xeshlashdan qaysi biri kerakligini va nima uchunligini yozing: (a) parol saqlash, (b) maxfiy xat yuborish, (c) yuklab olingan faylni tekshirish, (d) noutbuk diskini himoyalash.\n3. OWASP Password Storage Cheat Sheet'ni o'qing va parollarni saqlash bo'yicha 3 ta asosiy tavsiyani o'z so'zlaringiz bilan yozing."
 },
 {
  "status": "draft",
  "id": "propositional-logic",
  "module": "mcs-discrete",
  "title": "Mantiq asoslari: mulohazalar va haqiqat jadvallari",
  "summary": "Har bir `if` sharti, qidiruv filtri va raqamli sxema mantiqqa asoslanadi. Bu darsda mulohaza nima ekanini, AND, OR, NOT va implikatsiya amallarini, haqiqat jadvallarini hamda De Morgan qonunlarini o'rganasiz va ularni dasturlashda qo'llashni ko'rasiz.",
  "objectives": [
   "Mulohaza (proposition) tushunchasini bilish",
   "AND, OR, NOT, XOR va implikatsiya amallarini qo'llash",
   "Haqiqat jadvalini tuzish",
   "De Morgan qonunlari bilan shartlarni soddalashtirish"
  ],
  "tags": [
   "logic",
   "discrete math",
   "boolean",
   "truth table",
   "de morgan"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "MIT OCW 6.042J Mathematics for Computer Science",
    "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/"
   },
   {
    "title": "Khan Academy — Computing",
    "url": "https://www.khanacademy.org/computing"
   }
  ],
  "references": [
   {
    "title": "MIT OCW 6.042J — Mathematics for Computer Science (ma'ruzalar va kitob)",
    "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/"
   },
   {
    "title": "Python Docs — Boolean operations",
    "url": "https://docs.python.org/3/reference/expressions.html#boolean-operations"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "p = rost, q = yolg'on bo'lsa, p AND q nimaga teng?",
     "options": [
      "Rost",
      "Yolg'on"
     ],
     "correctIndex": 1,
     "explanation": "AND faqat ikkala qism ham rost bo'lganda rost."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "p → q (agar p bo'lsa, u holda q) qachon yolg'on?",
     "options": [
      "p rost, q rost",
      "p rost, q yolg'on",
      "p yolg'on, q rost",
      "p yolg'on, q yolg'on"
     ],
     "correctIndex": 1,
     "explanation": "Implikatsiya faqat shart bajarilib (p rost), natija bajarilmaganda (q yolg'on) yolg'on."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "De Morgan qonuniga ko'ra NOT (p OR q) nimaga teng?",
     "options": [
      "NOT p OR NOT q",
      "NOT p AND NOT q",
      "p AND q",
      "p OR q"
     ],
     "correctIndex": 1,
     "explanation": "¬(p ∨ q) ≡ ¬p ∧ ¬q."
    },
    {
     "id": "q4",
     "type": "short_answer",
     "prompt": "3 ta mulohazali ifoda uchun haqiqat jadvalida nechta qator bo'ladi? (son bilan)",
     "acceptedAnswers": [
      "8"
     ],
     "explanation": "Har bir mulohaza 2 qiymat oladi: 2³ = 8."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Mulohaza (proposition)** — rost (**1**, *true*) yoki yolg'on (**0**, *false*) bo'la oladigan darak gap.\n\n- *\"Toshkent — O'zbekiston poytaxti.\"* — mulohaza (rost).\n- *\"5 > 8\"* — mulohaza (yolg'on).\n- *\"Soat necha?\"* — mulohaza emas (savol).\n- *\"x > 3\"* — x noma'lum bo'lsa, mulohaza emas (predikat).\n\n## Mantiqiy amallar\n\n| Amal | Belgisi | Python | C++ | Ma'nosi |\n| --- | --- | --- | --- | --- |\n| Inkor (NOT) | ¬p | `not p` | `!p` | Teskari qiymat |\n| Konyunksiya (AND) | p ∧ q | `p and q` | `p && q` | Ikkalasi ham rost |\n| Dizyunksiya (OR) | p ∨ q | `p or q` | `p \\|\\| q` | Kamida bittasi rost |\n| Istisno qiluvchi YOKI (XOR) | p ⊕ q | `p != q` | `p != q` | Aynan bittasi rost |\n| Implikatsiya | p → q | `(not p) or q` | `!p \\|\\| q` | \"Agar p bo'lsa, q\" |\n\n## Haqiqat jadvali\n\n`n` ta mulohaza uchun $2^n$ ta qator bo'ladi.\n\n| p | q | ¬p | p ∧ q | p ∨ q | p ⊕ q | p → q |\n| --- | --- | --- | --- | --- | --- | --- |\n| 0 | 0 | 1 | 0 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 0 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 0 | 1 |\n\n### Implikatsiyani tushunish\n\n*\"Agar yomg'ir yog'sa (p), men soyabon olaman (q).\"* Bu va'da **faqat** yomg'ir yog'ib, soyabon olmasam buziladi. Yomg'ir yog'masa, soyabon olsam ham, olmasam ham va'da buzilmagan — shuning uchun p = 0 bo'lgan qatorlarda natija 1.\n\n## De Morgan qonunlari\n\n$$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$$\n$$\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$$\n\n**Dasturdagi misol.** \"Foydalanuvchi admin ham, muallif ham **emas**\":\n\n```python\n# Bir xil ma'noli ikki yozuv:\nif not (role == \"admin\" or role == \"contributor\"):\n    print(\"Ruxsat yo'q\")\n\nif role != \"admin\" and role != \"contributor\":\n    print(\"Ruxsat yo'q\")\n```\n\n## Haqiqat jadvalini kod bilan tuzish\n\n```python\nfrom itertools import product\n\nprint(\"p q | p→q  ¬(p∧q)  ¬p∨¬q\")\nfor p, q in product([False, True], repeat=2):\n    imp = (not p) or q\n    a = not (p and q)\n    b = (not p) or (not q)\n    print(int(p), int(q), \"|\", int(imp), \"    \", int(a), \"     \", int(b))\n# oxirgi ikki ustun har doim teng — De Morgan qonuni tasdiqlandi\n```\n\n## Muhim tushunchalar\n\n- **Tavtologiya** — har doim rost ifoda: $p \\lor \\neg p$.\n- **Ziddiyat** — har doim yolg'on ifoda: $p \\land \\neg p$.\n- **Ekvivalentlik** — barcha qatorlarda bir xil natija beruvchi ifodalar.\n\n## Keng tarqalgan xatolar\n\n1. **Kundalik \"yoki\" ni XOR deb tushunish.** Mantiqdagi OR — \"kamida bittasi\", ikkalasi ham bo'lishi mumkin.\n2. **Inkorni noto'g'ri tarqatish:** ¬(p ∧ q) ni ¬p ∧ ¬q deb yozish — xato, to'g'risi ¬p ∨ ¬q.\n3. **p → q ni q → p bilan aralashtirish.** \"Yomg'ir yog'sa, yo'l ho'l\" rost bo'lsa ham, \"yo'l ho'l bo'lsa, yomg'ir yoqqan\" shart emas.\n\n## Xulosa\n\nMantiq — rost/yolg'on qiymatlar bilan ishlash qoidalari. AND, OR, NOT, XOR va implikatsiya haqiqat jadvallari bilan aniq ta'riflanadi. De Morgan qonunlari murakkab shartlarni soddalashtiradi va dasturdagi xatolarni kamaytiradi.\n",
  "exercises": "1. $(p \\lor q) \\land \\neg p$ uchun haqiqat jadvalini tuzing. U qachon rost?\n2. $p \\to q$ va $\\neg q \\to \\neg p$ ekvivalent ekanini haqiqat jadvali bilan isbotlang.\n3. Shartni De Morgan yordamida soddalashtiring: `not (age < 13 or not has_consent)`.\n4. Kod yozing: 3 ta mulohaza uchun $(p \\land q) \\lor \\neg r$ ning to'liq haqiqat jadvalini chiqaring (8 qator)."
 },
 {
  "status": "draft",
  "id": "ai-and-ml-types",
  "module": "ai-intro",
  "title": "Sun'iy intellekt va mashinali o'qitish turlari",
  "summary": "Sun'iy intellekt (SI), mashinali o'qitish, chuqur o'qitish — bu atamalar ko'p ishlatiladi, lekin ko'pincha aralashtiriladi. Bu darsda ularning o'zaro bog'liqligini hamda mashinali o'qitishning uch asosiy turini — supervised, unsupervised va reinforcement learning — oddiy misollar bilan o'rganasiz.",
  "objectives": [
   "SI, mashinali o'qitish va chuqur o'qitish farqini tushuntirish",
   "Supervised, unsupervised va reinforcement learning ni farqlash",
   "Har bir tur uchun real misol keltirish",
   "SI tizimlarining cheklovlari haqida tanqidiy fikrlash"
  ],
  "tags": [
   "artificial intelligence",
   "machine learning",
   "supervised",
   "unsupervised",
   "reinforcement learning"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Google — Machine Learning Crash Course (bepul)",
    "url": "https://developers.google.com/machine-learning/crash-course"
   },
   {
    "title": "Elements of AI (bepul onlayn kurs)",
    "url": "https://www.elementsofai.com/"
   }
  ],
  "references": [
   {
    "title": "Google Developers — Machine Learning Crash Course",
    "url": "https://developers.google.com/machine-learning/crash-course"
   },
   {
    "title": "scikit-learn — User Guide (supervised va unsupervised learning)",
    "url": "https://scikit-learn.org/stable/user_guide.html"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Elektron pochtani \"spam\" yoki \"spam emas\" deb tasniflash uchun yorliqli misollar bilan o'qitilgan model qaysi turga kiradi?",
     "options": [
      "Supervised learning",
      "Unsupervised learning",
      "Reinforcement learning",
      "Hech qaysi"
     ],
     "correctIndex": 0,
     "explanation": "Har bir misolning to'g'ri javobi (yorlig'i) berilgan — bu supervised learning."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Mijozlarni oldindan berilgan toifalarsiz, xarid odatlariga ko'ra guruhlarga ajratish qaysi tur?",
     "options": [
      "Supervised",
      "Unsupervised",
      "Reinforcement",
      "Rule-based"
     ],
     "correctIndex": 1,
     "explanation": "Yorliqlar yo'q, model o'zi o'xshash guruhlarni (klasterlarni) topadi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Reinforcement learning'da agent nimadan o'rganadi?",
     "options": [
      "Yorliqli ma'lumotlardan",
      "Atrof-muhitdan oladigan mukofot va jazodan",
      "Faqat qoidalardan",
      "Tasodifan"
     ],
     "correctIndex": 1,
     "explanation": "Agent harakat qiladi, mukofot yoki jarima oladi va jami mukofotni oshirishga intiladi."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Har qanday mashinali o'qitish chuqur o'qitish (deep learning) hisoblanadi.",
     "correctIndex": 1,
     "explanation": "Aksincha: chuqur o'qitish mashinali o'qitishning bir qismi. Masalan, qaror daraxtlari ham ML, lekin deep learning emas."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **Sun'iy intellekt (Artificial Intelligence, AI)** — odatda inson aqlini talab qiladigan vazifalarni (tushunish, rejalashtirish, qaror qabul qilish, tilni qayta ishlash) bajaruvchi kompyuter tizimlarini yaratish sohasi.\n- **Mashinali o'qitish (Machine Learning, ML)** — SI ning bir yo'nalishi: tizim har bir qoidani dasturchi yozib bermasdan, **ma'lumotlardan qonuniyatlarni o'rganadi**.\n- **Chuqur o'qitish (Deep Learning)** — ML ning ko'p qatlamli **neyron tarmoqlar**dan foydalanadigan qismi.\n\n```text\n┌──────────────── Sun'iy intellekt ────────────────┐\n│   ┌────────── Mashinali o'qitish ──────────┐      │\n│   │      ┌──── Chuqur o'qitish ────┐       │      │\n│   │      │  neyron tarmoqlar, LLM  │       │      │\n│   │      └─────────────────────────┘       │      │\n│   └────────────────────────────────────────┘      │\n└───────────────────────────────────────────────────┘\n```\n\n## Oddiy dasturlash va mashinali o'qitish\n\n| Oddiy dasturlash | Mashinali o'qitish |\n| --- | --- |\n| Qoidalar + ma'lumot → **javob** | Ma'lumot + javoblar → **qoidalar (model)** |\n| \"Agar xatda 'yutuq' so'zi bo'lsa — spam\" | Minglab spam va oddiy xatlardan model o'zi belgilarni topadi |\n\n## Mashinali o'qitishning uch turi\n\n### 1. Supervised learning (o'qituvchili o'qitish)\nHar bir misol bilan **to'g'ri javob (yorliq, label)** beriladi.\n\n- **Klassifikatsiya** — toifani bashorat qilish: spam / spam emas, rasmda mushuk bormi?\n- **Regressiya** — sonni bashorat qilish: uy narxi, ertangi harorat.\n\n### 2. Unsupervised learning (o'qituvchisiz o'qitish)\nYorliqlar **yo'q**. Model ma'lumotdagi tuzilmani o'zi topadi.\n\n- **Klasterlash** — o'xshash mijozlarni guruhlash.\n- **O'lchamni kamaytirish** — ko'p belgili ma'lumotni soddalashtirish.\n\n### 3. Reinforcement learning (mustahkamlovchi o'qitish)\n**Agent** muhitda harakat qiladi, har bir harakat uchun **mukofot** yoki **jarima** oladi va uzoq muddatda jami mukofotni oshirishni o'rganadi.\n\n- O'yin o'ynashni o'rganuvchi dasturlar.\n- Robot harakatini boshqarish.\n\n| | Supervised | Unsupervised | Reinforcement |\n| --- | --- | --- | --- |\n| Ma'lumot | Yorliqli | Yorliqsiz | Muhit bilan o'zaro ta'sir |\n| Maqsad | Javobni bashorat qilish | Tuzilmani topish | Mukofotni oshirish |\n| Misol | Spam filtri | Mijozlar segmentatsiyasi | O'yin agenti |\n\n## Neyron tarmoqlar va LLM — qisqacha\n\n**Neyron tarmoq** — ko'plab oddiy hisoblash birliklaridan (neyronlardan) iborat qatlamlar. Har bir bog'lanishning **og'irligi** bor va o'qitish jarayonida bu og'irliklar xatoni kamaytiradigan qilib sozlanadi.\n\n**Katta til modellari (LLM)** — juda katta matn to'plamlarida o'qitilgan, matndagi keyingi qismni bashorat qilishga asoslangan neyron tarmoqlar. Ular matn yozish, tarjima qilish va savollarga javob berishda ishlatiladi.\n\n## Tanqidiy fikrlash: SI ning cheklovlari\n\n1. **Ma'lumot sifati.** Model o'rgangan ma'lumot qanday bo'lsa, xatolari ham shunday bo'ladi.\n2. **Xolislik (bias).** Ma'lumotdagi noto'g'ri munosabatlar modelga o'tishi mumkin.\n3. **Xatolar.** Til modellari ishonchli ohangda noto'g'ri ma'lumot berishi mumkin — muhim faktlarni tekshiring.\n4. **Maxfiylik.** Shaxsiy ma'lumotlarni SI xizmatlariga kiritishdan oldin o'ylang.\n\n## Keng tarqalgan xatolar (tushunchalarda)\n\n1. SI, ML va deep learning ni bir narsa deb o'ylash.\n2. \"Model o'zi hamma narsani biladi\" deb hisoblash — u faqat o'rgangan ma'lumotdan qonuniyat chiqaradi.\n3. Klasterlashni klassifikatsiya bilan aralashtirish (yorliq bor-yo'qligi farqi).\n\n## Xulosa\n\nSI — keng soha, ML — ma'lumotdan o'rganadigan qismi, deep learning — neyron tarmoqlarga asoslangan qismi. ML ning uch asosiy turi bor: supervised (yorliqli), unsupervised (yorliqsiz) va reinforcement (mukofot orqali). SI natijalariga doimo tanqidiy yondashing.\n",
  "exercises": "1. Har bir vazifani supervised, unsupervised yoki reinforcement turiga ajrating: (a) rasmdagi raqamni tanish, (b) yangiliklarni mavzular bo'yicha avtomatik guruhlash, (c) shaxmat o'ynashni o'rganish, (d) kvartira narxini bashorat qilish.\n2. Kundalik hayotingizda SI ishlatiladigan 5 ta joyni toping va qaysi turga kirishini taxmin qiling.\n3. Spam filtri uchun qanday ma'lumot va qanday yorliqlar kerak bo'lishini yozing. Qanday xolislik muammosi paydo bo'lishi mumkin?"
 },
 {
  "status": "draft",
  "id": "overfitting-underfitting",
  "module": "ml-training",
  "title": "Training, validation va test: overfitting va underfitting",
  "summary": "Imtihon savollarini yodlab olgan o'quvchi yangi savolga javob bera olmaydi. Mashinali o'qitish modellari ham shunday — o'qitish ma'lumotini \"yodlab\" olishi mumkin. Bu darsda ma'lumotni train/validation/test qismlarga bo'lishni, overfitting va underfittingni aniqlash va oldini olishni o'rganasiz.",
  "objectives": [
   "Dataset, features va labels tushunchalarini bilish",
   "Ma'lumotni training, validation va test qismlarga ajratish sababini tushuntirish",
   "Overfitting va underfittingni xatolar orqali aniqlash",
   "Ularning oldini olish usullarini bilish"
  ],
  "tags": [
   "machine learning",
   "overfitting",
   "underfitting",
   "validation",
   "train test split",
   "python"
  ],
  "difficulty": "intermediate",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Google ML Crash Course — Overfitting",
    "url": "https://developers.google.com/machine-learning/crash-course"
   },
   {
    "title": "scikit-learn — Cross-validation",
    "url": "https://scikit-learn.org/stable/modules/cross_validation.html"
   }
  ],
  "references": [
   {
    "title": "scikit-learn — Cross-validation: evaluating estimator performance",
    "url": "https://scikit-learn.org/stable/modules/cross_validation.html"
   },
   {
    "title": "scikit-learn — Underfitting vs. Overfitting (rasmiy misol)",
    "url": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Training xatosi juda past, validation xatosi esa ancha yuqori. Bu nimani bildiradi?",
     "options": [
      "Underfitting",
      "Overfitting",
      "Ideal model",
      "Ma'lumot yo'q"
     ],
     "correctIndex": 1,
     "explanation": "Model o'qitish ma'lumotini yodlab olgan, lekin yangi ma'lumotga umumlashtira olmayapti — overfitting."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Test to'plamidan qachon foydalanish kerak?",
     "options": [
      "Har bir sozlashdan keyin",
      "Faqat oxirida, yakuniy baholash uchun",
      "O'qitish uchun",
      "Hech qachon"
     ],
     "correctIndex": 1,
     "explanation": "Test to'plami model sozlash jarayonida ishlatilmaydi, aks holda baho haddan tashqari optimistik bo'ladi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Training va validation xatolari ikkalasi ham yuqori. Eng ehtimolli sabab?",
     "options": [
      "Overfitting",
      "Underfitting — model juda sodda",
      "Test to'plami kichik",
      "Hammasi joyida"
     ],
     "correctIndex": 1,
     "explanation": "Model hatto o'qitish ma'lumotidagi qonuniyatni ham ushlay olmayapti — underfitting."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Ko'proq va xilma-xil o'qitish ma'lumoti odatda overfittingni kamaytirishga yordam beradi.",
     "correctIndex": 0,
     "explanation": "Ko'proq misollar modelga tasodifiy shovqinni emas, umumiy qonuniyatni o'rganishga yordam beradi."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **Dataset** — misollar to'plami. Masalan, uylar haqidagi jadval.\n- **Features (belgilar)** — har bir misolning kirish xususiyatlari: maydon, xonalar soni, joylashuv.\n- **Label (yorliq)** — bashorat qilinadigan javob: uy narxi.\n- **Model** — belgilardan yorliqni bashorat qiluvchi funksiya.\n- **Overfitting (haddan tashqari moslashish)** — model o'qitish ma'lumotini, hatto undagi tasodifiy shovqinni ham \"yodlab\" oladi va yangi ma'lumotda yomon ishlaydi.\n- **Underfitting (yetarli moslashmaslik)** — model juda sodda va hatto o'qitish ma'lumotidagi asosiy qonuniyatni ham ushlay olmaydi.\n\n## Ma'lumotni uch qismga bo'lish\n\n| Qism | Taxminiy ulush | Vazifasi |\n| --- | --- | --- |\n| **Training** | ~60–80% | Modelni o'qitish |\n| **Validation** | ~10–20% | Model va sozlamalarni tanlash |\n| **Test** | ~10–20% | Faqat oxirida — yakuniy, xolis baho |\n\nImtihon misolida: training — darslik mashqlari, validation — sinov imtihoni, test — haqiqiy imtihon. Agar haqiqiy imtihon savollarini oldindan ko'rsangiz, natijangiz haqiqiy bilimingizni ko'rsatmaydi. Test to'plami ham shunday — u **faqat bir marta, oxirida** ishlatiladi.\n\n## Overfitting va underfittingni aniqlash\n\n| Holat | Training xatosi | Validation xatosi | Ma'nosi |\n| --- | --- | --- | --- |\n| **Underfitting** | Yuqori | Yuqori | Model juda sodda |\n| **Yaxshi model** | Past | Past (trainingga yaqin) | Umumlashtiradi ✅ |\n| **Overfitting** | Juda past | Yuqori | Yodlab olgan |\n\n```text\nxato\n │\\                       ╱ validation\n │ \\                    ╱\n │  \\______        ___╱\n │         \\______/      ← eng yaxshi murakkablik\n │                 \\____\n │                      \\____ training\n └──────────────────────────────► model murakkabligi\n   underfitting   ✓   overfitting\n```\n\n## Kod misoli (scikit-learn)\n\nBir xil ma'lumotda turli darajali polinom modellarni solishtiramiz:\n\n```python\nimport numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.metrics import mean_squared_error\n\nrng = np.random.default_rng(0)\nX = np.sort(rng.uniform(0, 1, 40)).reshape(-1, 1)\ny = np.cos(1.5 * np.pi * X).ravel() + rng.normal(0, 0.1, 40)   # haqiqiy qonuniyat + shovqin\n\nX_tr, X_val, y_tr, y_val = train_test_split(X, y, test_size=0.3, random_state=0)\n\nfor daraja in [1, 4, 15]:\n    model = make_pipeline(PolynomialFeatures(daraja), LinearRegression())\n    model.fit(X_tr, y_tr)\n    tr = mean_squared_error(y_tr, model.predict(X_tr))\n    val = mean_squared_error(y_val, model.predict(X_val))\n    print(f\"daraja={daraja:2d}  train={tr:.3f}  validation={val:.3f}\")\n```\n\nOdatda kutiladigan manzara: **1-daraja** — ikkala xato ham yuqori (underfitting); **4-daraja** — ikkalasi ham past; **15-daraja** — training xatosi juda past, validation xatosi esa ancha yuqori (overfitting). Aniq sonlar tasodifiy ma'lumotga bog'liq.\n\n## Oldini olish usullari\n\n**Overfitting'ga qarshi:**\n1. Ko'proq va xilma-xil ma'lumot to'plash.\n2. Soddaroq model tanlash yoki belgilar sonini kamaytirish.\n3. **Regularizatsiya** — katta og'irliklarni jarimalash.\n4. **Early stopping** — validation xatosi o'sishni boshlaganda o'qitishni to'xtatish.\n5. **Cross-validation** — modelni turli bo'linmalarda tekshirish.\n\n**Underfitting'ga qarshi:**\n1. Murakkabroq model.\n2. Foydaliroq belgilar qo'shish.\n3. Uzoqroq o'qitish yoki regularizatsiyani kamaytirish.\n\n## Keng tarqalgan xatolar\n\n1. **Test to'plamida sozlash** — natija haqiqatdan yaxshiroq ko'rinadi.\n2. **Data leakage** — test ma'lumoti o'qitishga \"sizib\" kirishi (masalan, normalizatsiyani butun ma'lumotda hisoblash).\n3. **Faqat training aniqligiga qarash.**\n4. **Vaqtga bog'liq ma'lumotni tasodifiy aralashtirish** — kelajak ma'lumoti bilan o'tmishni bashorat qilish.\n\n## Xulosa\n\nModel maqsadi — yangi ma'lumotda yaxshi ishlash. Shuning uchun ma'lumot training, validation va test qismlarga bo'linadi. Training va validation xatolarini solishtirib, underfitting (ikkalasi yuqori) va overfittingni (katta farq) aniqlaysiz va mos usul bilan tuzatasiz.\n",
  "exercises": "1. Darsdagi kodni ishga tushiring (`pip install scikit-learn numpy`) va 1–15 darajalar uchun train/validation xatolari grafigini chizing. Eng yaxshi daraja qaysi?\n2. `random_state` ni o'zgartirib, natijalar qanday o'zgarishini kuzating. Nima uchun?\n3. O'z so'zlaringiz bilan tushuntiring: nega test to'plamida modelni sozlash mumkin emas?\n4. Quyidagi holatga tashxis qo'ying va yechim taklif qiling: training aniqligi 99%, validation aniqligi 62%."
 },
 {
  "status": "draft",
  "id": "present-simple-vs-continuous",
  "module": "ge-tenses",
  "title": "Present Simple va Present Continuous",
  "summary": "Ingliz tilida \"hozirgi zamon\" bitta emas. \"I work\" va \"I am working\" o'rtasidagi farqni tushunish — grammatikaning eng muhim poydevorlaridan biri. Bu darsda ikkala zamonning yasalishi, qo'llanishi va eng ko'p uchraydigan xatolarni o'rganasiz.",
  "objectives": [
   "Present Simple va Present Continuous yasalishini bilish",
   "Odat/doimiy holat va hozir davom etayotgan harakatni farqlash",
   "Stative verblar (know, like, want) Continuous'da ishlatilmasligini tushunish",
   "O'zbek tilidagi \"-yapman\" va \"-aman\" bilan solishtirish"
  ],
  "tags": [
   "grammar",
   "tenses",
   "present simple",
   "present continuous",
   "a2"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "British Council LearnEnglish — Grammar",
    "url": "https://learnenglish.britishcouncil.org/grammar"
   },
   {
    "title": "Cambridge Dictionary — Grammar",
    "url": "https://dictionary.cambridge.org/grammar/british-grammar/"
   }
  ],
  "references": [
   {
    "title": "Cambridge Grammar: Present simple",
    "url": "https://dictionary.cambridge.org/grammar/british-grammar/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Water ___ at 100 degrees Celsius.",
     "options": [
      "boil",
      "boils",
      "is boiling",
      "are boiling"
     ],
     "correctIndex": 1,
     "explanation": "Umumiy haqiqat (ilmiy fakt) — Present Simple. Uchinchi shaxs birlikda -s qo'shiladi: boils."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Be quiet! The baby ___.",
     "options": [
      "sleeps",
      "sleep",
      "is sleeping",
      "sleeping"
     ],
     "correctIndex": 2,
     "explanation": "Hozir, gapirilayotgan paytda davom etayotgan harakat — Present Continuous: is sleeping."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Qaysi gap to'g'ri?",
     "options": [
      "I am knowing the answer.",
      "I know the answer.",
      "I knowing the answer.",
      "I am know the answer."
     ],
     "correctIndex": 1,
     "explanation": "know — stative verb (holat fe'li), u odatda Continuous shaklda ishlatilmaydi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "She ___ to school every day.",
     "options": [
      "go",
      "goes",
      "is going",
      "going"
     ],
     "correctIndex": 1,
     "explanation": "every day — odat/takroriy harakat belgisi → Present Simple, she + goes."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Gapni inkor shaklga o'tkazing: He plays football. (to'liq gap yozing)",
     "acceptedAnswers": [
      "He doesn't play football.",
      "He does not play football.",
      "He doesn't play football",
      "He does not play football"
     ],
     "explanation": "Present Simple inkori: does not (doesn't) + fe'lning asosiy shakli. -s fe'ldan olib tashlanadi: play."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Present Simple** — doimiy holatlar, odatlar, takrorlanuvchi harakatlar va umumiy haqiqatlar uchun ishlatiladigan hozirgi zamon.\n\n**Present Continuous** — aynan hozir (yoki shu davrda) davom etayotgan, vaqtinchalik harakatlar uchun ishlatiladigan hozirgi zamon.\n\n## Batafsil tushuntirish\n\nO'zbek tilida ham shunga o'xshash farq bor:\n\n- *\"Men har kuni kitob **o'qiyman**.\"* → **I read** books every day. (odat)\n- *\"Men hozir kitob **o'qiyapman**.\"* → **I am reading** a book now. (hozir davom etmoqda)\n\n### Yasalishi\n\n| | Present Simple | Present Continuous |\n| --- | --- | --- |\n| Tasdiq | I/You/We/They **work**; He/She/It **works** | I **am working**; He/She/It **is working**; You/We/They **are working** |\n| Inkor | I **don't work**; She **doesn't work** | I**'m not working**; She **isn't working** |\n| So'roq | **Do** you **work**? **Does** she **work**? | **Are** you **working**? **Is** she **working**? |\n\n### Uchinchi shaxs birlikda -s / -es\n\n- Ko'pchilik fe'llarga **-s**: work → works, play → plays\n- -s, -sh, -ch, -x, -o bilan tugasa **-es**: watch → watches, go → goes\n- Undosh + y bo'lsa **-ies**: study → studies\n- Istisno: have → **has**\n\n## Asosiy tushunchalar\n\n**Present Simple qo'llanadi:**\n- Odatlar: *I drink tea every morning.*\n- Doimiy holatlar: *She lives in Tashkent.*\n- Umumiy haqiqatlar: *The sun rises in the east.*\n- Jadval bo'yicha voqealar: *The train leaves at 7:00.*\n\n**Signal so'zlar:** always, usually, often, sometimes, rarely, never, every day/week.\n\n**Present Continuous qo'llanadi:**\n- Hozir sodir bo'layotgan harakat: *I'm writing an email right now.*\n- Vaqtinchalik holat: *I'm staying with my aunt this week.*\n- O'zgarib borayotgan jarayon: *The city is growing fast.*\n- Rejalashtirilgan kelajak: *We're meeting tomorrow.*\n\n**Signal so'zlar:** now, right now, at the moment, currently, Look!, Listen!\n\n### Stative verbs (holat fe'llari)\n\nBa'zi fe'llar harakatni emas, **holatni** bildiradi va odatda Continuous shaklida ishlatilmaydi:\n\n| Guruh | Misollar |\n| --- | --- |\n| Fikr | know, believe, understand, remember |\n| His-tuyg'u | like, love, hate, want, need, prefer |\n| Egalik | have (ega bo'lmoq), own, belong |\n| Sezgi | see, hear, smell, taste (beixtiyor) |\n\n✅ *I **want** a coffee.* ❌ *I am wanting a coffee.*\n\n## Amaliy misollar\n\n> *My brother **works** in a bank, but this month he **is working** from home.*\n> Akam bankda ishlaydi (doimiy), lekin bu oy uydan ishlayapti (vaqtinchalik).\n\n> *Look! It **is raining**. It **rains** a lot in autumn here.*\n> Qarang, yomg'ir yog'yapti (hozir). Bu yerda kuzda ko'p yomg'ir yog'adi (umumiy holat).\n\n## Keng tarqalgan xatolar\n\n1. **-s ni unutish:** ❌ *She work here.* → ✅ *She works here.*\n2. **Inkorda -s ni saqlab qolish:** ❌ *He doesn't plays.* → ✅ *He doesn't play.*\n3. **am/is/are ni tushirib qoldirish:** ❌ *I reading now.* → ✅ *I am reading now.*\n4. **Stative verbni Continuous'da ishlatish:** ❌ *I'm understanding.* → ✅ *I understand.*\n5. **Odat uchun Continuous:** ❌ *I am going to the gym every day.* → ✅ *I go to the gym every day.*\n\n## Xulosa\n\nPresent Simple — \"odatda, doim, har doim\" (odat, haqiqat, doimiy holat). Present Continuous — \"hozir, shu kunlarda\" (davom etayotgan, vaqtinchalik harakat). Holat fe'llari (know, like, want) esa odatda faqat Simple shaklda qo'llanadi.\n",
  "exercises": "Qavs ichidagi fe'lni to'g'ri shaklga qo'ying:\n\n1. I usually ___ (walk) to school, but today I ___ (take) a taxi.\n2. Listen! Somebody ___ (sing) in the next room.\n3. My sister ___ (not / like) coffee.\n4. ___ you ___ (understand) this rule?\n5. The Earth ___ (go) round the Sun.\n\n**Yozma topshiriq:** O'zingizning odatdagi kuningiz (Present Simple, 5 gap) va hozir, shu haftada qilayotgan ishlaringiz (Present Continuous, 5 gap) haqida yozing.\n\n*Javoblar: 1) walk, am taking; 2) is singing; 3) doesn't like; 4) Do … understand; 5) goes.*"
 },
 {
  "status": "draft",
  "id": "articles-a-an-the",
  "module": "ge-foundations",
  "title": "Articles: a, an, the va artiklsiz holat",
  "summary": "O'zbek tilida artikl yo'q, shuning uchun a, an va the ko'pchilik o'quvchilar uchun eng qiyin mavzulardan biri. Bu darsda noaniq va aniq artikl qachon ishlatilishini, qachon umuman artikl kerak emasligini oddiy qoidalar va misollar bilan o'rganasiz.",
  "objectives": [
   "a va an ni talaffuzga qarab tanlash",
   "Noaniq (a/an) va aniq (the) artikl farqini tushunish",
   "Artikl qo'yilmaydigan (zero article) holatlarni bilish"
  ],
  "tags": [
   "grammar",
   "articles",
   "a1",
   "a2"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "British Council: Articles",
    "url": "https://learnenglish.britishcouncil.org/grammar"
   }
  ],
  "references": [
   {
    "title": "Cambridge Grammar: Articles",
    "url": "https://dictionary.cambridge.org/grammar/british-grammar/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "She is ___ honest person.",
     "options": [
      "a",
      "an",
      "the",
      "— (artiklsiz)"
     ],
     "correctIndex": 1,
     "explanation": "honest so'zida h talaffuz qilinmaydi va so'z unli tovush bilan boshlanadi: an honest."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "He studies at ___ university in London.",
     "options": [
      "a",
      "an",
      "the",
      "— (artiklsiz)"
     ],
     "correctIndex": 0,
     "explanation": "university \"yu\" (undosh /j/) tovushi bilan boshlanadi, shuning uchun a university."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "I saw a cat. ___ cat was black.",
     "options": [
      "A",
      "An",
      "The",
      "— (artiklsiz)"
     ],
     "correctIndex": 2,
     "explanation": "Mushuk ikkinchi marta tilga olinmoqda — u endi ma'lum, shuning uchun the."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "\"I like music.\" gapida music oldiga the qo'yish shart.",
     "correctIndex": 1,
     "explanation": "Umuman (umumiy ma'noda) gapirilayotgan sanalmaydigan ot oldida artikl qo'yilmaydi: I like music."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Artikl** — ot oldidan keladigan va uning **aniq** yoki **noaniq** ekanini bildiradigan kichik so'z.\n\n- **a / an** — noaniq artikl: \"qandaydir bitta\", \"biror\".\n- **the** — aniq artikl: \"o'sha\", \"ma'lum bo'lgan\".\n- **Zero article (Ø)** — artikl qo'yilmaydigan holat.\n\n## Batafsil tushuntirish\n\n### a yoki an?\n\nTanlov **harfga emas, talaffuzga** bog'liq:\n\n| Undosh tovush → **a** | Unli tovush → **an** |\n| --- | --- |\n| a book, a car | an apple, an egg |\n| a **u**niversity (/juː/) | an **h**our (h o'qilmaydi) |\n| a **E**uropean country (/jʊə/) | an **M**BA (/em/) |\n\n### a/an qachon ishlatiladi?\n\n1. Birinchi marta tilga olinayotgan sanaladigan **birlik** ot: *I bought **a** phone.*\n2. Kasb yoki toifa: *She is **a** doctor.*\n3. \"Bitta\" ma'nosida: *I need **a** pen.*\n\n### the qachon ishlatiladi?\n\n1. Avval tilga olingan narsa: *I bought a phone. **The** phone is great.*\n2. Suhbatdoshlarga qaysi narsa ekani aniq bo'lsa: *Close **the** door, please.*\n3. Yagona narsalar: ***the** sun, **the** moon, **the** internet*.\n4. Orttirma daraja: ***the** best student, **the** tallest building*.\n5. Daryolar, okeanlar, ba'zi davlat nomlari: ***the** Amu Darya, **the** USA, **the** UK*.\n\n### Artikl qo'yilmaydi (Ø)\n\n1. Umumiy ma'nodagi ko'plik va sanalmaydigan otlar: *Dogs are loyal. I love music.*\n2. Ko'pchilik shahar, davlat va ism nomlari: *Tashkent, Uzbekistan, Aziz.*\n3. Ovqat, til, fan nomlari: *I have breakfast at 7. She speaks English. I study math.*\n\n## Amaliy misollar\n\n> *There is **a** new student in our class. **The** student is from Samarkand.*\n\n> ***The** Amu Darya is **the** longest river in Uzbekistan.*\n\n> *Ø Teachers work hard. **The** teachers at our school are very kind.*\n> (umuman o'qituvchilar ↔ aynan bizning maktab o'qituvchilari)\n\n## Keng tarqalgan xatolar\n\n1. **Birlik sanaladigan otni artiklsiz qoldirish:** ❌ *I have car.* → ✅ *I have **a** car.*\n2. **Harfga qarab tanlash:** ❌ *an university* → ✅ *a university*.\n3. **Umumiy ma'noda the qo'yish:** ❌ *The life is beautiful.* → ✅ *Life is beautiful.*\n4. **Ko'plikka a qo'yish:** ❌ *a books* → ✅ *books / some books*.\n\n## Xulosa\n\nAvval so'rang: ot sanaladimi va birlikdami? Tinglovchi qaysi narsa haqida gap ketayotganini biladimi? Agar bilmasa — **a/an**, bilsa — **the**, umumiy ma'noda ko'plik yoki sanalmaydigan ot bo'lsa — artiklsiz.\n",
  "exercises": "Bo'sh joylarni a, an, the yoki — (artiklsiz) bilan to'ldiring:\n\n1. I'm reading ___ interesting book. ___ book is about space.\n2. ___ Moon goes around ___ Earth.\n3. She wants to be ___ engineer.\n4. I usually drink ___ tea in ___ morning.\n5. It takes ___ hour to get to ___ airport.\n\n*Javoblar: 1) an, The; 2) The, the; 3) an; 4) —, the; 5) an, the.*"
 },
 {
  "status": "draft",
  "id": "ielts-format-and-scoring",
  "module": "ielts-overview",
  "title": "IELTS: imtihon tuzilishi va qanday baholanadi",
  "summary": "IELTS — xalqaro miqyosda keng tan olingan ingliz tili imtihoni. Tayyorgarlikni boshlashdan oldin uning tuzilishi, Academic va General Training farqi hamda har bir ko'nikma qanday baholanishini aniq bilish kerak. Eslatma: hech bir kurs aniq ballni kafolatlay olmaydi — natija muntazam mashq va to'g'ri strategiyaga bog'liq.",
  "objectives": [
   "IELTS ning to'rt bo'limi, vaqti va savollar sonini bilish",
   "Academic va General Training farqini tushunish",
   "Writing va Speaking baholash mezonlarini bilish",
   "Umumiy ball (Overall Band) qanday hisoblanishini tushunish"
  ],
  "tags": [
   "ielts",
   "exam",
   "band score",
   "writing",
   "speaking"
  ],
  "difficulty": "intermediate",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "IELTS rasmiy sayti",
    "url": "https://ielts.org/"
   },
   {
    "title": "British Council: IELTS test format",
    "url": "https://takeielts.britishcouncil.org/"
   },
   {
    "title": "IDP IELTS: tayyorgarlik materiallari",
    "url": "https://ielts.idp.com/"
   }
  ],
  "references": [
   {
    "title": "British Council — Understand the test format",
    "url": "https://takeielts.britishcouncil.org/"
   },
   {
    "title": "Cambridge English — IELTS test format",
    "url": "https://www.cambridgeenglish.org/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "IELTS ning qaysi ikki bo'limi Academic va General Training uchun bir xil?",
     "options": [
      "Reading va Writing",
      "Listening va Speaking",
      "Listening va Reading",
      "Writing va Speaking"
     ],
     "correctIndex": 1,
     "explanation": "Listening va Speaking ikkala test turida bir xil, Reading va Writing esa farq qiladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "IELTS Listening va Reading bo'limlarida nechtadan savol bor?",
     "options": [
      "30 va 30",
      "40 va 40",
      "40 va 60",
      "50 va 40"
     ],
     "correctIndex": 1,
     "explanation": "Har ikkala bo'limda 40 tadan savol bor; to'g'ri javoblar soni 9 ballik shkalaga o'tkaziladi."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Writing bo'limida Task 2 Task 1 dan ikki baravar ko'p ball beradi.",
     "correctIndex": 0,
     "explanation": "Rasmiy ma'lumotga ko'ra Task 2 Task 1 ga nisbatan ikki baravar og'irlikka ega."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Qaysi biri Speaking baholash mezoni EMAS?",
     "options": [
      "Fluency and Coherence",
      "Pronunciation",
      "Task Achievement",
      "Lexical Resource"
     ],
     "correctIndex": 2,
     "explanation": "Task Achievement — Writing Task 1 mezoni. Speaking: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation."
    },
    {
     "id": "q5",
     "type": "multiple_choice",
     "prompt": "Listening 6.5, Reading 6.5, Writing 5.0, Speaking 7.0. O'rtacha 6.25. Overall Band qancha?",
     "options": [
      "6.0",
      "6.5",
      "6.25",
      "7.0"
     ],
     "correctIndex": 1,
     "explanation": "O'rtacha .25 bilan tugasa, keyingi yarim ballga yaxlitlanadi: 6.25 → 6.5."
    }
   ]
  },
  "content": "## Ta'rif\n\n**IELTS (International English Language Testing System)** — ingliz tilini bilish darajasini to'rt ko'nikma bo'yicha baholaydigan xalqaro imtihon: **Listening, Reading, Writing, Speaking**. Natija **0 dan 9 gacha** bo'lgan band shkalasida, butun va yarim ballarda beriladi.\n\n## Ikki turi\n\n| | IELTS Academic | IELTS General Training |\n| --- | --- | --- |\n| Kim uchun | Universitetga (bakalavr, magistr) kiruvchilar | Ish, migratsiya, ba'zi o'rta ta'lim dasturlari |\n| Listening, Speaking | Bir xil | Bir xil |\n| Reading | Akademik matnlar | Kundalik hayot va ish bilan bog'liq matnlar |\n| Writing Task 1 | Grafik, jadval, diagramma tavsifi | Xat yozish |\n\n> Qaysi turni topshirish kerakligini **har doim o'zingiz hujjat topshiradigan universitet yoki tashkilot talablaridan** tekshiring.\n\n## Imtihon tuzilishi\n\n| Bo'lim | Vaqt | Tarkibi |\n| --- | --- | --- |\n| Listening | ~30 daqiqa (+ qog'ozda javob ko'chirish uchun 10 daqiqa) | 4 qism, 40 savol |\n| Reading | 60 daqiqa | 3 matn, 40 savol |\n| Writing | 60 daqiqa | 2 topshiriq (Task 1, Task 2) |\n| Speaking | 11–14 daqiqa | 3 qism, imtihonchi bilan jonli suhbat |\n\nListening, Reading va Writing bir kunda tanaffussiz topshiriladi. Speaking shu kuni yoki mahalliy tartibga ko'ra bir necha kun oldin/keyin bo'lishi mumkin. Umumiy vaqt — taxminan **2 soat 45 daqiqa**.\n\n## To'rt ko'nikma qanday baholanadi\n\n### Listening va Reading\nHar bir to'g'ri javob — 1 ball. 40 balldan olingan \"xom ball\" 9 ballik band shkalasiga o'tkaziladi. Imlo xatosi bo'lgan javob noto'g'ri hisoblanadi, shuning uchun so'zlarni to'g'ri yozish muhim.\n\n### Writing\nSertifikatlangan imtihonchi to'rt mezon bo'yicha baholaydi:\n\n1. **Task Achievement** (Task 1) / **Task Response** (Task 2) — topshiriq to'liq va to'g'ri bajarilganmi.\n2. **Coherence and Cohesion** — fikrlar mantiqiy tartibda va bog'langanmi.\n3. **Lexical Resource** — so'z boyligi va uning aniq qo'llanishi.\n4. **Grammatical Range and Accuracy** — grammatik tuzilmalar xilma-xilligi va to'g'riligi.\n\n**Task 2 ning og'irligi Task 1 dan ikki baravar ko'p.** Shuning uchun vaqtni taxminan Task 1 ga 20, Task 2 ga 40 daqiqa taqsimlash tavsiya etiladi.\n\n### Speaking\nImtihonchi to'rt mezon bo'yicha baholaydi:\n\n1. **Fluency and Coherence** — ravon va izchil gapirish.\n2. **Lexical Resource** — so'z boyligi.\n3. **Grammatical Range and Accuracy** — grammatika.\n4. **Pronunciation** — talaffuz (aksent emas, tushunarlilik muhim).\n\n| Qism | Davomiyligi | Mazmuni |\n| --- | --- | --- |\n| Part 1 | 4–5 daqiqa | O'zingiz, uy, o'qish, qiziqishlar haqida savollar |\n| Part 2 | 3–4 daqiqa | Kartochkadagi mavzu: 1 daqiqa tayyorlanish, 1–2 daqiqa gapirish |\n| Part 3 | 4–5 daqiqa | Part 2 mavzusi bo'yicha chuqurroq, mavhum muhokama |\n\n## Overall Band qanday hisoblanadi\n\nTo'rt bo'lim ballari o'rtachasi olinadi va eng yaqin butun yoki yarim ballga yaxlitlanadi. Rasmiy qoida bo'yicha o'rtacha **.25** bilan tugasa — keyingi **yarim** ballga, **.75** bilan tugasa — keyingi **butun** ballga yaxlitlanadi.\n\n| L | R | W | S | O'rtacha | Overall |\n| --- | --- | --- | --- | --- | --- |\n| 6.5 | 6.5 | 5.0 | 7.0 | 6.25 | **6.5** |\n| 4.0 | 3.5 | 4.0 | 4.0 | 3.875 | **4.0** |\n| 6.5 | 6.5 | 6.0 | 6.0 | 6.25 | **6.5** |\n| 7.0 | 7.5 | 6.5 | 7.0 | 7.0 | **7.0** |\n\n## Tayyorgarlik strategiyasi\n\n1. **Darajangizni aniqlang** — rasmiy saytlardagi bepul namunaviy test bilan boshlang.\n2. **Maqsadli ballni bilib oling** — universitetlar ko'pincha umumiy ball bilan birga har bir bo'lim uchun minimal ball talab qiladi.\n3. **Eng zaif ko'nikmaga ko'proq vaqt ajrating.**\n4. **Vaqt bilan mashq qiling** — imtihon sharoitini takrorlang.\n5. **Writing va Speaking uchun fikr-mulohaza oling** — o'qituvchi yoki tajribali hamkasbdan.\n\n## Keng tarqalgan xatolar\n\n1. Faqat test yechish, til bilimini rivojlantirmaslik.\n2. Writing Task 2 ga kam vaqt qoldirish.\n3. Speaking'da yodlangan javoblar aytish — imtihonchilar buni sezadi va bu ravonlik bahosiga salbiy ta'sir qiladi.\n4. Listening/Reading'da so'z sonini chegaralovchi ko'rsatmalarga (masalan, \"NO MORE THAN TWO WORDS\") e'tibor bermaslik.\n\n## Xulosa\n\nIELTS to'rt ko'nikmani alohida baholaydi; Listening va Reading to'g'ri javoblar soniga, Writing va Speaking esa to'rtta aniq mezonga asoslanadi. Format o'zgarishi mumkinligi sababli imtihondan oldin rasmiy saytlardagi eng so'nggi ma'lumotni tekshiring.\n",
  "exercises": "1. Rasmiy saytlardan birida bepul **Listening** namunaviy testini vaqt bilan yeching va to'g'ri javoblaringizni sanang.\n2. O'zingiz qiziqqan 2 ta universitetning IELTS talablarini (umumiy va bo'limlar bo'yicha minimal ball) toping va jadvalga yozing. Manba havolasini ham qo'shing.\n3. Quyidagi ballar uchun Overall Band ni hisoblang: L 7.0, R 6.5, W 6.0, S 6.0.\n4. Speaking Part 1 savoli: *\"Do you work or are you a student?\"* — 3–4 gapdan iborat javobni ovoz chiqarib yozib oling va to'rt mezon bo'yicha o'zingizni baholang.\n\n*3-savol javobi: o'rtacha 6.375 → eng yaqin yarim ball 6.5.*"
 },
 {
  "status": "draft",
  "id": "cefr-levels-a1-c2",
  "module": "cefr-levels",
  "title": "CEFR darajalari: A1 dan C2 gacha",
  "summary": "\"Ingliz tilini bilaman\" degan gap juda noaniq. CEFR — Yevropa Kengashi ishlab chiqqan, til bilish darajasini A1 dan C2 gacha oltita bosqichda tasvirlaydigan xalqaro tizim. Bu dars sizga o'z darajangizni tushunish va keyingi bosqichga aniq reja tuzishga yordam beradi.",
  "objectives": [
   "Oltita CEFR darajasini va uchta guruhni (A, B, C) bilish",
   "Har bir daraja \"can-do\" tavsiflarini tushunish",
   "O'z darajangizni taxminan aniqlash va keyingi qadamni rejalash"
  ],
  "tags": [
   "cefr",
   "levels",
   "assessment",
   "english"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Council of Europe — CEFR rasmiy sahifasi",
    "url": "https://www.coe.int/en/web/common-european-framework-reference-languages"
   }
  ],
  "references": [
   {
    "title": "Council of Europe — Global scale (CEFR darajalari tavsifi)",
    "url": "https://www.coe.int/en/web/common-european-framework-reference-languages"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "CEFR da nechta asosiy daraja bor?",
     "options": [
      "3",
      "5",
      "6",
      "9"
     ],
     "correctIndex": 2,
     "explanation": "A1, A2, B1, B2, C1, C2 — oltita daraja, uchta guruhga bo'lingan."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "\"Mustaqil foydalanuvchi\" (Independent User) qaysi darajalar?",
     "options": [
      "A1–A2",
      "B1–B2",
      "C1–C2",
      "A2–B1"
     ],
     "correctIndex": 1,
     "explanation": "A — Basic User, B — Independent User, C — Proficient User."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "CEFR ni Yevropa Kengashi (Council of Europe) ishlab chiqqan.",
     "correctIndex": 0,
     "explanation": "Ha, CEFR — Council of Europe tomonidan ishlab chiqilgan va ko'plab tillar uchun qo'llanadi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Murakkab mavzularda tayyorgarliksiz ravon va spontan gapira oladigan, uzun matnlardagi yashirin ma'noni tushunadigan o'quvchi qaysi darajada?",
     "options": [
      "A2",
      "B1",
      "C1",
      "A1"
     ],
     "correctIndex": 2,
     "explanation": "Bu tavsiflar C1 (Effective Operational Proficiency) darajasiga mos."
    }
   ]
  },
  "content": "## Ta'rif\n\n**CEFR (Common European Framework of Reference for Languages)** — Yevropa Kengashi (Council of Europe) tomonidan ishlab chiqilgan, til bilish darajasini tavsiflovchi xalqaro tizim. U ingliz tili uchungina emas, ko'plab tillar uchun qo'llanadi.\n\nCEFR bilimni \"nechta so'z yoki qoida bilasiz\" bilan emas, **\"tilda nima qila olasiz\"** (can-do statements) bilan o'lchaydi.\n\n## Oltita daraja\n\n| Guruh | Daraja | Qisqa tavsif |\n| --- | --- | --- |\n| **A — Basic User** (boshlang'ich foydalanuvchi) | **A1** Breakthrough | Oddiy, tanish iboralarni tushunadi; o'zini tanishtira oladi |\n| | **A2** Waystage | Kundalik mavzularda (xarid, oila, ish) oddiy muloqot qila oladi |\n| **B — Independent User** (mustaqil foydalanuvchi) | **B1** Threshold | Tanish mavzulardagi asosiy fikrlarni tushunadi; sayohatda ko'p vaziyatlarni hal qiladi; tajriba va rejalar haqida oddiy matn yoza oladi |\n| | **B2** Vantage | Murakkab matnlarning asosiy g'oyasini tushunadi; ona tili sohibi bilan ancha erkin suhbatlasha oladi; turli mavzularda aniq, batafsil matn yoza oladi |\n| **C — Proficient User** (malakali foydalanuvchi) | **C1** Effective Operational Proficiency | Uzun, murakkab matnlardagi yashirin ma'noni tushunadi; ravon va spontan gapiradi; o'qish va ish uchun tildan moslashuvchan foydalanadi |\n| | **C2** Mastery | Deyarli hamma narsani oson tushunadi; murakkab vaziyatlarda ham ma'noning nozik farqlarini aniq ifodalaydi |\n\n## Batafsil tushuntirish\n\n### Darajalar teng uzunlikda emas\nA1 dan A2 ga o'tish B2 dan C1 ga o'tishdan ancha tezroq. Yuqori darajalarda har bir qadam ko'proq vaqt, o'qish va amaliyot talab qiladi.\n\n### Ko'nikmalar bo'yicha profil\nBir o'quvchi Reading'da B2, Speaking'da B1 bo'lishi mumkin — bu normal holat. Shuning uchun o'z darajangizni har bir ko'nikma bo'yicha alohida baholash foydali.\n\n### CEFR va imtihonlar\nKo'plab xalqaro imtihonlar natijalarini CEFR bilan taqqoslaydi. Biroq har bir imtihon tashkiloti o'z jadvalini e'lon qiladi va ular yangilanishi mumkin. Aniq moslikni har doim **imtihonning rasmiy saytidan** tekshiring.\n\n## Amaliy misollar\n\n> **A2:** *\"I live in Namangan with my parents. I like football and I play it on Sundays.\"*\n\n> **B1:** *\"Last summer I visited Bukhara. I really enjoyed the old city, although it was extremely hot, so we went sightseeing early in the morning.\"*\n\n> **B2:** *\"While online learning offers flexibility, I'd argue that it requires a level of self-discipline that many students haven't yet developed.\"*\n\n## O'z darajangizni aniqlash\n\n1. Yuqoridagi jadvaldan har bir ko'nikma bo'yicha o'zingizga mos tavsifni toping.\n2. Ishonchli onlayn daraja testini yeching (natija taxminiy ekanini yodda tuting).\n3. Eng aniq natija — rasmiy, tan olingan imtihon.\n\n## Keng tarqalgan xatolar\n\n1. **Faqat grammatika bilan darajani o'lchash.** CEFR — kommunikativ qobiliyat haqida.\n2. **\"Bir oyda B1 dan C1 ga\" kabi va'dalarga ishonish.** Yuqori darajalar ko'p vaqt talab qiladi.\n3. **Zaif ko'nikmani e'tiborsiz qoldirish.** Ko'pchilikda Speaking va Writing orqada qoladi.\n\n## Xulosa\n\nCEFR — oltita daraja (A1–C2) va uchta guruhdan iborat xalqaro \"til o'lchagichi\". U siz tilda nima qila olishingizni tavsiflaydi. Darajangizni har bir ko'nikma bo'yicha alohida baholang va keyingi darajaning \"can-do\" tavsiflarini maqsad qilib oling.\n",
  "exercises": "1. Har bir ko'nikma (Listening, Reading, Writing, Speaking) uchun o'z darajangizni jadvaldan aniqlang va yozib qo'ying.\n2. Keyingi darajadagi tavsiflardan 3 tasini tanlang va ularga erishish uchun 4 haftalik reja tuzing (har hafta nima qilasiz?).\n3. O'zingiz haqingizda A2, B1 va B2 darajalarida bittadan qisqa paragraf yozib ko'ring. Farqlar nimada?"
 },
 {
  "status": "draft",
  "id": "collocations-basics",
  "module": "vd-word-relations",
  "title": "Collocations: so'zlarni tabiiy birlashtirish",
  "summary": "Nega inglizlar \"make a mistake\" deydi-yu, \"do a mistake\" demaydi? Chunki ba'zi so'zlar odatda birga ishlatiladi — bular collocation deyiladi. Kollokatsiyalarni bilish nutqingizni tabiiyroq qiladi va IELTS kabi imtihonlarda Lexical Resource bahosiga bevosita ta'sir qiladi.",
  "objectives": [
   "Collocation tushunchasini tushuntirish",
   "Asosiy kollokatsiya turlarini farqlash",
   "make va do bilan keng tarqalgan birikmalarni to'g'ri ishlatish",
   "Yangi kollokatsiyalarni samarali o'rganish usulini qo'llash"
  ],
  "tags": [
   "vocabulary",
   "collocations",
   "make do",
   "ielts",
   "b1"
  ],
  "difficulty": "intermediate",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Cambridge Dictionary",
    "url": "https://dictionary.cambridge.org/"
   },
   {
    "title": "British Council LearnEnglish — Vocabulary",
    "url": "https://learnenglish.britishcouncil.org/vocabulary"
   }
  ],
  "references": [
   {
    "title": "Cambridge Dictionary — collocation ta'rifi",
    "url": "https://dictionary.cambridge.org/dictionary/english/collocation"
   },
   {
    "title": "British Council — Vocabulary resources",
    "url": "https://learnenglish.britishcouncil.org/vocabulary"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Qaysi birikma to'g'ri?",
     "options": [
      "do a mistake",
      "make a mistake",
      "take a mistake",
      "have a mistake"
     ],
     "correctIndex": 1,
     "explanation": "make a mistake — standart kollokatsiya."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "I need to ___ my homework before dinner.",
     "options": [
      "make",
      "do",
      "take",
      "give"
     ],
     "correctIndex": 1,
     "explanation": "do homework — vazifa yoki ishni bajarish ma'nosida do ishlatiladi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Kuchli yomg'ir inglizcha qanday aytiladi?",
     "options": [
      "strong rain",
      "heavy rain",
      "big rain",
      "hard rain"
     ],
     "correctIndex": 1,
     "explanation": "heavy rain — tabiiy kollokatsiya. \"strong rain\" grammatik jihatdan tushunarli, lekin tabiiy emas."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Qaysi birikma \"adjective + noun\" kollokatsiyasiga misol?",
     "options": [
      "make a decision",
      "deeply sorry",
      "fast food",
      "pay attention"
     ],
     "correctIndex": 2,
     "explanation": "fast food — sifat + ot. make a decision va pay attention — fe'l + ot, deeply sorry — ravish + sifat."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Collocation (kollokatsiya)** — ma'lum bir so'zlarning odatda **birga** ishlatiladigan va ona tili sohiblariga **tabiiy** eshitiladigan birikmasi.\n\n| Tabiiy ✅ | G'alati ❌ |\n| --- | --- |\n| make a mistake | do a mistake |\n| heavy rain | strong rain |\n| fast food | quick food |\n| take a photo | make a photo |\n\nG'alati birikmalarni ham tushunish mumkin, lekin ular nutqni \"tarjima qilingan\"dek ko'rsatadi.\n\n## Nima uchun muhim?\n\n1. **Tabiiy nutq.** So'zni bilish — uning qaysi so'zlar bilan ishlatilishini ham bilish demak.\n2. **Imtihonlar.** IELTS Writing va Speaking'dagi Lexical Resource mezoni so'z boyligining aniq va tabiiy qo'llanishini ham baholaydi.\n3. **Tezroq gapirish.** Tayyor birikmalar xotirada \"bo'lak\" sifatida saqlanadi.\n\n## Asosiy turlari\n\n| Tur | Misollar |\n| --- | --- |\n| Verb + noun | make a decision, take a break, pay attention, catch a cold |\n| Adjective + noun | heavy traffic, strong coffee, high price, close friend |\n| Adverb + adjective | deeply sorry, highly recommended, fully aware |\n| Verb + adverb | apologise sincerely, work hard |\n| Noun + noun | a sense of humour, a round of applause |\n| Verb + preposition | depend on, listen to, apply for |\n\n## MAKE yoki DO?\n\nUmumiy yo'nalish (har doim emas, shuning uchun birikmalarni yodlash kerak):\n- **make** — biror narsa yaratish, hosil qilish: *make a cake, make a plan, make noise*\n- **do** — ish, vazifa, faoliyatni bajarish: *do homework, do the dishes, do business*\n\n| MAKE | DO |\n| --- | --- |\n| a mistake | homework |\n| a decision | the shopping |\n| an effort | your best |\n| progress | research |\n| money | exercise |\n| friends | a favour |\n| a phone call | business |\n\n## Amaliy misollar\n\n> *I **made a lot of mistakes** in my first essay, but my teacher said I'd **made good progress**.*\n\n> *Could you **do me a favour** and **pay attention** to the time?*\n\n> *There was **heavy traffic**, so I **took a taxi** and **caught the train** just in time.*\n\n## Kollokatsiyalarni qanday o'rganish kerak\n\n1. **So'zni yolg'iz emas, birikma bilan yozing:** \"decision\" emas, \"**make** a decision\".\n2. **Kollokatsiyali lug'atdan foydalaning:** Cambridge Dictionary'dagi misol gaplarga qarang.\n3. **Mavzu bo'yicha guruhlang:** ob-havo (heavy rain, strong wind), ish (meet a deadline, run a business).\n4. **Ko'p o'qing va eshiting**, uchragan birikmalarni belgilab boring.\n5. **O'z gaplaringizda ishlating** — passiv bilim faol bo'lishi uchun.\n\n## Keng tarqalgan xatolar (o'zbek tilidan tarjima)\n\n| ❌ | ✅ | Sabab |\n| --- | --- | --- |\n| do a photo | take a photo | \"rasm qilmoq\" dan tarjima |\n| open the light | turn on the light | \"chiroqni ochmoq\" |\n| say a joke | tell a joke | |\n| make sport | do sport / play sport | |\n| strong rain | heavy rain | |\n\n## Xulosa\n\nKollokatsiya — so'zlarning tabiiy \"juftligi\". Ularni yakka so'zlar emas, birikmalar sifatida o'rganing, ayniqsa make/do, take va ob-havo bilan bog'liq ifodalarni. Bu sizning nutq va yozuvingizni tabiiyroq qiladi.\n",
  "exercises": "Bo'sh joylarni **make**, **do**, **take** yoki **pay** bilan to'ldiring:\n\n1. Please ___ attention to the instructions.\n2. I always ___ my best in exams.\n3. Let's ___ a short break.\n4. She ___ a very important decision yesterday.\n5. Can you ___ me a favour?\n6. We need to ___ some research before writing.\n\n**Yozma topshiriq:** \"My weekend\" mavzusida 6 gaplik matn yozing va kamida 5 ta kollokatsiyani ishlating. Ularning tagiga chizing.\n\n*Javoblar: 1) pay; 2) do; 3) take; 4) made; 5) do; 6) do.*"
 },
 {
  "status": "draft",
  "id": "paraphrasing-basics",
  "module": "ae-writing",
  "title": "Paraphrasing: fikrni o'z so'zlaringiz bilan ifodalash",
  "summary": "Akademik yozuvda boshqa muallif fikrini so'zma-so'z ko'chirish (va manbani ko'rsatmaslik) plagiat hisoblanadi. Parafraz — asl ma'noni saqlagan holda fikrni butunlay o'z so'zlaringiz va tuzilmangiz bilan qayta yozish. Bu dars parafrazning asosiy usullari va eng ko'p uchraydigan xatolarni o'rgatadi.",
  "objectives": [
   "Parafraz, iqtibos va xulosani farqlash",
   "Sinonim, so'z turkumi va gap tuzilmasini o'zgartirish usullarini qo'llash",
   "Ma'noni o'zgartirmasdan qayta yozish",
   "Parafrazdan keyin ham manbani ko'rsatish zarurligini tushunish"
  ],
  "tags": [
   "academic writing",
   "paraphrasing",
   "plagiarism",
   "ielts writing",
   "b2"
  ],
  "difficulty": "advanced",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Purdue OWL — Paraphrasing",
    "url": "https://owl.purdue.edu/"
   }
  ],
  "references": [
   {
    "title": "Purdue OWL — Quoting, Paraphrasing, and Summarizing",
    "url": "https://owl.purdue.edu/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "true_false",
     "prompt": "Agar matnni parafraz qilsangiz, manbani ko'rsatish shart emas.",
     "correctIndex": 1,
     "explanation": "G'oya boshqa muallifniki bo'lgani uchun parafrazdan keyin ham manba ko'rsatiladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Asl gap: \"Regular exercise significantly improves mental health.\" Eng yaxshi parafraz qaysi?",
     "options": [
      "Regular exercise greatly improves mental health.",
      "People who are physically active on a regular basis tend to experience considerable psychological benefits.",
      "Exercise is good.",
      "Mental health improves exercise significantly."
     ],
     "correctIndex": 1,
     "explanation": "Ikkinchi variant ma'noni saqlab, so'zlar va tuzilmani to'liq o'zgartirgan. Birinchisi faqat bitta so'zni almashtirgan, uchinchisi ma'noni kambag'allashtirgan, to'rtinchisi ma'noni buzgan."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Parafraz va xulosa (summary) farqi nimada?",
     "options": [
      "Farqi yo'q",
      "Parafraz uzunligi asl matnga yaqin, xulosa esa faqat asosiy g'oyani qisqa beradi",
      "Xulosa so'zma-so'z ko'chirish",
      "Parafraz har doim qisqaroq"
     ],
     "correctIndex": 1,
     "explanation": "Parafraz barcha muhim tafsilotlarni o'z so'zlaringizda beradi; xulosa asosiy g'oyani qisqartirib beradi."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Paraphrasing (parafraz)** — boshqa muallif fikrini **asl ma'nosini saqlagan holda**, butunlay **o'z so'zlaringiz va o'z gap tuzilmangiz** bilan qayta ifodalash.\n\n| Usul | Nima qilinadi | Uzunlik |\n| --- | --- | --- |\n| **Quotation (iqtibos)** | So'zma-so'z, qo'shtirnoq ichida | Asl matn bilan bir xil |\n| **Paraphrase (parafraz)** | O'z so'zlaringizda, barcha muhim tafsilotlar bilan | Asl matnga yaqin |\n| **Summary (xulosa)** | Faqat asosiy g'oya | Ancha qisqa |\n\n> **Muhim:** parafraz qilsangiz ham g'oya boshqa muallifniki — shuning uchun **manbani albatta ko'rsating**.\n\n## Nima uchun kerak?\n\n- **Akademik halollik:** so'zma-so'z ko'chirish va manbasiz ishlatish plagiat hisoblanadi.\n- **Tushunishni ko'rsatish:** matnni qayta yoza olsangiz, uni haqiqatan tushungansiz.\n- **IELTS:** Writing Task 1 kirish qismida savol shartini o'z so'zlaringiz bilan qayta yozish odatiy usul. Topshiriq so'zlarini ko'chirish so'z boyligi bahosiga yaxshi ta'sir qilmaydi.\n\n## Parafraz usullari\n\n### 1. Sinonimlar\n*significant* → *considerable*, *show* → *demonstrate*, *increase* → *rise*.\n⚠️ Sinonim har doim kontekstga to'g'ri kelavermaydi — lug'atdagi misollarni tekshiring.\n\n### 2. So'z turkumini o'zgartirish\n*The economy **grew** rapidly.* → *There was rapid economic **growth**.*\n\n### 3. Gap tuzilmasini o'zgartirish\n- Faol ↔ majhul nisbat: *Researchers conducted the study.* → *The study was conducted by researchers.*\n- Gaplarni birlashtirish yoki bo'lish.\n- Ergash gap tartibini o'zgartirish: *Because it rained, the match was cancelled.* → *The match was cancelled due to the rain.*\n\n### 4. Umumlashtirish yoki aniqlashtirish\n*cars, buses and trains* → *various forms of transport*\n\n**Eng yaxshi natija — bir nechta usulni birga qo'llash.**\n\n## Qadamma-qadam usul\n\n1. Asl matnni **ikki marta** o'qing va ma'nosini tushuning.\n2. Matnni **yoping** (yoki chetga suring).\n3. Fikrni o'z so'zlaringiz bilan **xotiradan** yozing.\n4. Asl matn bilan **solishtiring**: ma'no to'g'rimi? Ko'chirilgan iboralar qolmadimi?\n5. Saqlanib qolgan maxsus atamalarni (masalan, *photosynthesis*) o'zgartirish shart emas.\n6. **Manbani ko'rsating.**\n\n## Misol\n\n**Asl matn:**\n> *\"Students who sleep fewer than seven hours a night tend to perform worse in exams than their well-rested peers.\"*\n\n❌ **Yomon (faqat sinonim almashtirish):**\n> *Students who sleep less than seven hours per night usually do worse in tests than their well-rested classmates.*\n\n✅ **Yaxshi:**\n> *Insufficient sleep — under seven hours nightly — appears to be linked to lower examination results compared with students who get enough rest.*\n\n## IELTS Task 1 misoli\n\n> **Topshiriq:** *The graph below shows the number of tourists visiting a country between 2010 and 2020.*\n\n> **Parafraz:** *The line graph illustrates how many people travelled to the country as tourists over a ten-year period starting in 2010.*\n\n## Keng tarqalgan xatolar\n\n1. **\"Patchwriting\"** — asl gap tuzilmasini saqlab, faqat ayrim so'zlarni almashtirish.\n2. **Ma'noni o'zgartirib yuborish** — masalan, \"tend to\" (moyil) ni \"always\" (har doim) ga aylantirish.\n3. **Noto'g'ri sinonim** — *\"big rain\"* kabi tabiiy bo'lmagan birikmalar.\n4. **Manbani ko'rsatmaslik.**\n\n## Xulosa\n\nYaxshi parafraz ma'noni saqlaydi, lekin so'zlar ham, tuzilma ham o'zgacha bo'ladi. Sinonim, so'z turkumi va gap tuzilmasini birga o'zgartiring, natijani asl matn bilan solishtiring va doim manbani ko'rsating.\n",
  "exercises": "Quyidagi gaplarni parafraz qiling (kamida ikki usulni birga qo'llang):\n\n1. *Online learning has become increasingly popular among university students.*\n2. *The government should invest more money in public transport.*\n3. *Many species are at risk of extinction because of habitat loss.*\n4. IELTS Task 1 topshirig'ini parafraz qiling: *The table below shows the percentage of households with internet access in five countries in 2015 and 2025.*\n\n**O'z-o'zini tekshirish:** asl gap va sizning variantingizda ketma-ket kelgan 3 tadan ortiq bir xil so'z bormi? Bo'lsa, qayta yozing."
 },
 {
  "status": "draft",
  "id": "digital-sat-structure",
  "module": "sat-intro",
  "title": "Digital SAT: tuzilishi, adaptiv modullar va ballar",
  "summary": "SAT — AQSh va boshqa davlatlardagi ko'plab universitetlar qabulda inobatga oladigan standart test. Hozir u to'liq raqamli shaklda o'tkaziladi. Bu darsda testning tuzilishi, adaptiv modullar qanday ishlashi va ballar tizimini o'rganasiz.",
  "objectives": [
   "Digital SAT bo'limlari, vaqti va savollar sonini bilish",
   "Bo'lim darajasidagi adaptiv testlash qanday ishlashini tushunish",
   "400–1600 ballik tizimni tushunish",
   "Tayyorgarlikni rasmiy bepul resurslardan boshlash"
  ],
  "tags": [
   "sat",
   "digital sat",
   "college board",
   "test",
   "admissions"
  ],
  "difficulty": "intermediate",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "College Board — SAT Suite rasmiy sayti",
    "url": "https://satsuite.collegeboard.org/sat"
   },
   {
    "title": "Bluebook — rasmiy test ilovasi va amaliy testlar",
    "url": "https://bluebook.collegeboard.org/"
   },
   {
    "title": "Khan Academy — Official Digital SAT Prep (bepul)",
    "url": "https://www.khanacademy.org/digital-sat"
   }
  ],
  "references": [
   {
    "title": "College Board — How the SAT is structured",
    "url": "https://satsuite.collegeboard.org/sat"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Digital SAT ning umumiy ball diapazoni qanday?",
     "options": [
      "0–100",
      "200–800",
      "400–1600",
      "1–36"
     ],
     "correctIndex": 2,
     "explanation": "Har bir bo'lim 200–800, jami 400–1600. (1–36 — ACT shkalasi.)"
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Reading and Writing bo'limida jami nechta savol va qancha vaqt?",
     "options": [
      "44 savol, 70 daqiqa",
      "54 savol, 64 daqiqa",
      "52 savol, 65 daqiqa",
      "58 savol, 80 daqiqa"
     ],
     "correctIndex": 1,
     "explanation": "Reading and Writing: ikkita 32 daqiqalik modul, jami 54 savol, 64 daqiqa."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Digital SAT'da ikkinchi modul qiyinligi birinchi moduldagi natijangizga bog'liq.",
     "correctIndex": 0,
     "explanation": "Bu bo'lim darajasidagi adaptiv testlash: birinchi modul natijasiga ko'ra ikkinchi modul qiyinroq yoki osonroq bo'ladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Har bir modulda baholanmaydigan nechta \"pretest\" savoli bor?",
     "options": [
      "0",
      "2",
      "5",
      "10"
     ],
     "correctIndex": 1,
     "explanation": "Har bir modulda 2 ta pretest savoli bor; ular ballga ta'sir qilmaydi, lekin qaysi ekanini bilib bo'lmaydi."
    }
   ]
  },
  "content": "## Ta'rif\n\n**SAT** — College Board tashkiloti o'tkazadigan standart test. U o'quvchining o'qish, yozish va matematika bo'yicha kollejga tayyorgarligini baholaydi. Test **Bluebook** nomli maxsus ilova orqali kompyuter yoki planshetda topshiriladi.\n\n> SAT talab qilinishi universitetga bog'liq: ba'zilari majburiy, ba'zilari ixtiyoriy (test-optional), ba'zilari umuman inobatga olmaydi. Siz hujjat topshiradigan universitet siyosatini **uning rasmiy saytidan** tekshiring.\n\n## Tuzilishi\n\n| Bo'lim | Modullar | Vaqt | Savollar |\n| --- | --- | --- | --- |\n| **Reading and Writing** | 2 × 32 daqiqa | 64 daqiqa | 54 (har modulda 27) |\n| *Tanaffus* | | 10 daqiqa | |\n| **Math** | 2 × 35 daqiqa | 70 daqiqa | 44 (har modulda 22) |\n| **Jami** | | **2 soat 14 daqiqa** (+ tanaffus) | **98** |\n\nHar bir modulda 2 ta **pretest** savoli bor — ular ballga ta'sir qilmaydi, College Board ularni kelajakdagi testlar uchun sinaydi. Qaysi savol pretest ekanini bilib bo'lmaydi, shuning uchun barchasiga jiddiy yondashing.\n\n## Adaptiv testlash qanday ishlaydi\n\nDigital SAT **bo'lim darajasida adaptiv**:\n\n```text\nReading and Writing:\n  1-modul (aralash qiyinlik)\n        │\n        ├─ yaxshi natija  → 2-modul: qiyinroq savollar\n        └─ pastroq natija → 2-modul: osonroq savollar\n```\n\nMath bo'limi ham xuddi shunday. Bu yondashuv testni qisqaroq qiladi, lekin baribir aniq natija beradi. Muhim xulosa: **birinchi modul juda muhim** — unda imkon qadar ko'p to'g'ri javob berishga harakat qiling.\n\n## Bo'limlar mazmuni\n\n### Reading and Writing\nHar bir savol qisqa matn (yoki matnlar jufti) bilan birga keladi. To'rt yo'nalish:\n- **Craft and Structure** — so'zning kontekstdagi ma'nosi, matn tuzilishi va maqsadi.\n- **Information and Ideas** — asosiy g'oya, dalillar, grafik/jadvaldan xulosa.\n- **Standard English Conventions** — grammatika va tinish belgilari.\n- **Expression of Ideas** — matnni yaxshilash, o'tish so'zlari.\n\n### Math\n- **Algebra** — chiziqli tenglamalar va tengsizliklar.\n- **Advanced Math** — kvadrat, eksponensial va boshqa nochiziqli funksiyalar.\n- **Problem Solving and Data Analysis** — foiz, nisbat, statistika, ehtimollik.\n- **Geometry and Trigonometry** — yuza, hajm, burchaklar, uchburchaklar, aylanalar.\n\nSavollarning bir qismi variantli, bir qismi javobni o'zingiz kiritadigan (student-produced response) turda. Math bo'limi davomida ilovaga o'rnatilgan **Desmos** grafik kalkulyatoridan foydalanish mumkin, formulalar ro'yxati ham beriladi.\n\n## Ballar\n\n- Reading and Writing: **200–800**\n- Math: **200–800**\n- Jami: **400–1600**\n\nBall faqat to'g'ri javoblar soniga va savollar qiyinligiga asoslanadi — **noto'g'ri javob uchun ball ayirilmaydi**. Demak, biror savolni javobsiz qoldirmang.\n\n## Tayyorgarlik bo'yicha maslahatlar\n\n1. **Bluebook'dagi rasmiy amaliy testlardan boshlang** — ular haqiqiy test interfeysiga eng yaqin.\n2. **Khan Academy'dagi bepul rasmiy tayyorgarlik** bilan zaif mavzularni mustahkamlang.\n3. **Desmos bilan ishlashni mashq qiling** — u ko'p masalalarni tezlashtiradi.\n4. **Vaqtni nazorat qiling:** RW da bir savolga o'rtacha ~71 soniya, Math da ~95 soniya to'g'ri keladi.\n5. **Xatolar daftari yuriting** — har bir xato sababini yozing.\n\n## Keng tarqalgan xatolar\n\n1. Eski (qog'ozdagi) SAT materiallaridan tayyorlanish — format butunlay o'zgargan.\n2. Savollarni javobsiz qoldirish — xato uchun jarima yo'q.\n3. Birinchi modulga yengil qarash.\n4. Universitet talablarini tekshirmasdan \"SAT hamma joyda shart\" deb o'ylash.\n\n## Xulosa\n\nDigital SAT ikki bo'limdan (Reading and Writing, Math) iborat, har biri ikkita adaptiv moduldan tashkil topgan va jami 2 soat 14 daqiqa davom etadi. Natija 400–1600 shkalada. Rasmiy bepul resurslar — Bluebook va Khan Academy — tayyorgarlikning eng ishonchli boshlang'ich nuqtasi.\n",
  "exercises": "1. Bluebook ilovasini o'rnating va bitta to'liq amaliy testni vaqt bilan yeching. Har bir bo'lim balli qancha chiqdi?\n2. Xatolaringizni to'rt yo'nalish bo'yicha (RW) yoki to'rt sohaga (Math) ajrating. Qaysi biri eng zaif?\n3. O'zingiz qiziqqan 3 ta universitetning SAT siyosatini toping: majburiymi, ixtiyoriymi? Manba havolasini yozing.\n4. 8 haftalik tayyorgarlik jadvalini tuzing: har hafta qaysi mavzu va nechta amaliy test."
 },
 {
  "status": "draft",
  "id": "tuition-vs-cost-of-attendance",
  "module": "sfa-basics",
  "title": "Grant turlari: o'qish to'lovi va umumiy xarajat farqi",
  "summary": "\"To'liq grant yutdim\" degan gap har doim ham \"hamma xarajatlarim qoplanadi\" degani emas. Bu darsda merit va need-based grantlar, full tuition va full-ride farqi hamda eng muhimi — tuition va Cost of Attendance o'rtasidagi farqni o'rganasiz.",
  "objectives": [
   "Merit-based va need-based yordamni farqlash",
   "Full tuition va full-ride grant farqini tushunish",
   "Cost of Attendance tarkibini bilish",
   "Moliyaviy yordam taklifini tahlil qilib, \"qo'shimcha kerak bo'ladigan summa\"ni hisoblash"
  ],
  "tags": [
   "scholarships",
   "financial aid",
   "tuition",
   "cost of attendance",
   "study abroad"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "EducationUSA — moliyalashtirish bo'yicha rasmiy ma'lumot",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "Study in the UK — British Council",
    "url": "https://study-uk.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "U.S. Department of Education — Cost of Attendance tushunchasi",
    "url": "https://studentaid.gov/"
   },
   {
    "title": "EducationUSA — Finance your studies",
    "url": "https://educationusa.state.gov/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Full-ride grant odatda nimani qoplaydi?",
     "options": [
      "Faqat o'qish to'lovini",
      "O'qish to'lovi va asosiy yashash xarajatlarini (turar joy, ovqat va h.k.)",
      "Faqat yotoqxonani",
      "Faqat aviachiptani"
     ],
     "correctIndex": 1,
     "explanation": "Full-ride odatda tuition bilan birga asosiy yashash xarajatlarini ham qoplaydi. Aniq tarkib har bir grant shartida yoziladi."
    },
    {
     "id": "q2",
     "type": "true_false",
     "prompt": "Full tuition grant olgan talaba boshqa hech qanday xarajat qilmaydi.",
     "correctIndex": 1,
     "explanation": "Full tuition faqat o'qish to'lovini qoplaydi. Turar joy, ovqat, sug'urta, kitoblar, viza va sayohat xarajatlari qoladi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Need-based yordam nimaga asoslanadi?",
     "options": [
      "Faqat akademik natijalarga",
      "Oilaning moliyaviy ehtiyojiga",
      "Sport yutuqlariga",
      "Tasodifiy tanlovga"
     ],
     "correctIndex": 1,
     "explanation": "Need-based yordam oilaning to'lov qobiliyati va moliyaviy ehtiyojiga qarab beriladi."
    },
    {
     "id": "q4",
     "type": "short_answer",
     "prompt": "COA = 70 000 $, grant 45 000 $, oila hissasi 5 000 $. Qancha pul yetishmaydi? (faqat son, $ belgisisiz)",
     "acceptedAnswers": [
      "20000",
      "20 000",
      "20,000"
     ],
     "explanation": "70 000 − 45 000 − 5 000 = 20 000 $ — bu \"gap\" (bo'shliq), uni boshqa manbalardan topish kerak."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **Tuition (o'qish to'lovi)** — universitet faqat ta'lim uchun oladigan to'lov.\n- **Cost of Attendance (COA)** — bir o'quv yili uchun talabaning **umumiy taxminiy xarajati**: o'qish to'lovi + yashash va boshqa barcha zarur xarajatlar.\n- **Scholarship / Grant** — qaytarilmaydigan moliyaviy yordam.\n- **Financial Aid Package** — universitet taklif qiladigan barcha yordam turlarining to'plami (grant, ba'zan ish yoki qarz).\n\n## Batafsil tushuntirish\n\n### Cost of Attendance tarkibi\n\n| Xarajat | Izoh |\n| --- | --- |\n| Tuition and fees | O'qish to'lovi va majburiy yig'imlar |\n| Housing | Yotoqxona yoki ijara |\n| Food | Ovqatlanish (meal plan) |\n| Books and supplies | Kitoblar, noutbuk, o'quv qurollari |\n| Health insurance | Tibbiy sug'urta (ko'p davlatlarda majburiy) |\n| Personal expenses | Shaxsiy xarajatlar, transport |\n| Travel | Uyga borib-kelish aviachiptalari |\n| Visa and fees | Viza, hujjatlar va ariza to'lovlari |\n\nUniversitetlar o'z saytlarida odatda COA ni e'lon qiladi. Ko'p hollarda tuition COA ning faqat bir qismini tashkil etadi.\n\n### Grant turlari\n\n| Tur | Nimaga asoslanadi | Izoh |\n| --- | --- | --- |\n| **Merit-based** | Akademik natija, iqtidor, yutuqlar | Oila daromadiga bog'liq emas |\n| **Need-based** | Oilaning moliyaviy ehtiyoji | Oila daromadi va aktivlari hujjatlar bilan tekshiriladi |\n| **Full tuition** | — | Faqat o'qish to'lovini 100% qoplaydi |\n| **Full-ride** | — | O'qish to'lovi + asosiy yashash xarajatlari |\n| **Partial** | — | Xarajatning bir qismi |\n\n### Grant manbalari\n- **Universitet grantlari** — universitetning o'zi beradi.\n- **Davlat grantlari** — o'z davlatingiz (masalan, El-yurt umidi jamg'armasi) yoki qabul qiluvchi davlat hukumati beradi.\n- **Tashqi (external) grantlar** — fondlar, kompaniyalar, xalqaro tashkilotlar.\n\n## Amaliy misol: taklifni tahlil qilish\n\nAytaylik, universitet quyidagilarni e'lon qilgan:\n\n| | Yillik |\n| --- | --- |\n| Tuition | 50 000 $ |\n| Housing + Food | 15 000 $ |\n| Insurance, books, personal | 5 000 $ |\n| **COA** | **70 000 $** |\n\nSizga **\"45 000 $ merit scholarship\"** taklif qilindi. Bu tuitionning katta qismi, lekin:\n\n$$\\text{Yetishmovchilik} = \\text{COA} - \\text{Grant} - \\text{Oila hissasi}$$\n\nAgar oila yiliga 5 000 $ to'lay olsa: 70 000 − 45 000 − 5 000 = **20 000 $** yetishmaydi. To'rt yillik dasturda bu summa to'rt baravar ko'payadi.\n\nBundan tashqari, viza olish uchun ko'p davlatlar **moliyaviy imkoniyatingizni tasdiqlovchi hujjat** talab qiladi — shuning uchun bu hisobni oldindan qilish juda muhim.\n\n## Grant shartlarida nimaga e'tibor berish kerak\n\n1. **Qaysi xarajatlar qoplanadi?** (faqat tuitionmi yoki COA)\n2. **Necha yilga beriladi?** Har yili yangilanadimi?\n3. **Saqlab qolish shartlari** — masalan, minimal GPA.\n4. **Majburiyatlar** — ba'zi davlat grantlari o'qishdan keyin vatanda ma'lum muddat ishlashni talab qiladi.\n5. **Boshqa grantlar bilan birlashtirish mumkinmi?**\n\n## Keng tarqalgan xatolar\n\n1. \"Full scholarship\" so'zini \"hamma narsa bepul\" deb tushunish.\n2. Faqat bir yillik xarajatni hisoblab, butun dastur davomini unutish.\n3. Viza va moliyaviy kafolat talablarini oxirgi daqiqaga qoldirish.\n4. Grant shartlaridagi majburiyatlarni o'qimaslik.\n\n## Xulosa\n\nGrantni baholashda doim **Cost of Attendance** bilan solishtiring, tuition bilan emas. Full tuition — faqat o'qish to'lovi, full-ride — o'qish va asosiy yashash xarajatlari. Har bir taklif uchun yetishmovchilikni hisoblang va uni qanday yopishni oldindan rejalang.\n",
  "exercises": "1. O'zingiz qiziqqan bitta universitetning rasmiy saytidan COA ni toping va uni jadvalga ajrating. Manba havolasini yozing.\n2. Shu universitet uchun 50% tuition grant olsangiz, to'rt yillik yetishmovchilik qancha bo'ladi?\n3. Merit-based va need-based yordamning har biri uchun bittadan real dastur toping (rasmiy havolasi bilan).\n4. O'zingiz uchun \"Grant shartlarini tekshirish\" ro'yxatini tuzing (kamida 6 band)."
 },
 {
  "status": "draft",
  "id": "11-vs-12-year-education",
  "module": "ies-systems",
  "title": "11 yillik va 12 yillik ta'lim: xorijga o'qishga kirish yo'llari",
  "summary": "O'zbekistonda umumiy o'rta ta'lim 11 yil davom etadi, ko'plab davlatlarda esa 12 yil. Bu farq ba'zi xorijiy universitetlarga to'g'ridan-to'g'ri qabul qilinishga ta'sir qilishi mumkin — lekin har doim ham emas. Bu darsda qabul nimalarga bog'liqligini va 11 yillik attestat bilan qanday yo'llar borligini o'rganasiz.",
  "objectives": [
   "11 va 12 yillik ta'lim tizimlari farqini tushunish",
   "Qabul imkoniyati nimalarga bog'liqligini bilish",
   "11 yillik attestat egalari uchun asosiy yo'llarni bilish",
   "Universitet talablarini rasmiy manbadan to'g'ri tekshirish"
  ],
  "tags": [
   "education systems",
   "foundation",
   "admissions",
   "uzbekistan",
   "equivalency"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "UCAS — xalqaro talabalar uchun qo'llanma",
    "url": "https://www.ucas.com/international"
   },
   {
    "title": "EducationUSA",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "ENIC-NARIC tarmog'i (malakalarni tan olish)",
    "url": "https://www.enic-naric.net/"
   }
  ],
  "references": [
   {
    "title": "ENIC-NARIC — Recognition of qualifications",
    "url": "https://www.enic-naric.net/"
   },
   {
    "title": "UCAS — International and EU students",
    "url": "https://www.ucas.com/international"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "true_false",
     "prompt": "Barcha xorijiy universitetlar 12 yillik o'rta ta'limni talab qiladi.",
     "correctIndex": 1,
     "explanation": "Yo'q. Talablar davlat, universitet va dasturga qarab farq qiladi; ba'zilari 11 yillik attestatni to'g'ridan-to'g'ri qabul qiladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Foundation Year nima?",
     "options": [
      "Magistraturadan keyingi dastur",
      "Bakalavriatga tayyorlovchi bir yillik dastur",
      "Til kursi bilan bir xil narsa",
      "Ishga joylashish dasturi"
     ],
     "correctIndex": 1,
     "explanation": "Foundation — akademik va til tayyorgarligini beruvchi, bakalavriatga o'tish uchun mo'ljallangan (odatda bir yillik) dastur."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Universitetning 11 yillik attestat bo'yicha siyosatini eng ishonchli qayerdan bilish mumkin?",
     "options": [
      "Ijtimoiy tarmoqdagi postlardan",
      "Universitetning rasmiy qabul sahifasi yoki qabul bo'limidan",
      "Do'stlar tajribasidan",
      "Reyting saytlaridan"
     ],
     "correctIndex": 1,
     "explanation": "Faqat rasmiy manba — universitetning qabul sahifasi yoki qabul bo'limi bilan yozishma — ishonchli."
    }
   ]
  },
  "content": "## Ta'rif\n\n- **Secondary education (o'rta ta'lim)** — boshlang'ich maktabdan keyingi, oliy ta'limgacha bo'lgan bosqich.\n- **11 yillik tizim** — umumiy o'rta ta'lim 11 yilda yakunlanadi (O'zbekistondagi umumta'lim maktablari).\n- **12 yillik tizim** — o'rta ta'lim 12 yil (masalan, ko'plab G'arbiy davlatlarda yoki A-Level, IB kabi dasturlar bilan).\n- **Educational equivalency (ekvivalentlik)** — bir davlatdagi malaka boshqa davlatda qaysi darajaga teng deb tan olinishi.\n\n## Batafsil tushuntirish\n\nKo'p universitetlar abituriyentdan \"o'z davlatida universitetga kirish huquqini beruvchi malaka\"ni so'raydi va uni o'z tizimi bilan solishtiradi. Ba'zi universitetlar uchun 11 yillik attestat yetarli, boshqalari esa qo'shimcha tayyorgarlik yilini talab qiladi.\n\n> **Muhim:** \"Xorijga faqat 12 yil o'qiganlar kira oladi\" degan fikr **noto'g'ri umumlashtirish**. Javob har bir holatda alohida.\n\n### Qabul imkoniyati nimalarga bog'liq\n\n1. **Davlat** — ba'zi davlatlarning milliy siyosati bor.\n2. **Universitet** — bir davlat ichida ham universitetlar talablari farq qiladi.\n3. **Dastur** — bir universitetning turli fakultetlari turli talab qo'yishi mumkin.\n4. **Malakangiz qanday tan olinishi** — attestat, ballaringiz, qo'shimcha sertifikatlar.\n5. **Universitetning ekvivalentlik siyosati** — ular sizning ta'limingizni qanday baholashi.\n\n## 11 yillik attestat egalari uchun asosiy yo'llar\n\n| Yo'l | Qisqacha | Qachon mos |\n| --- | --- | --- |\n| **1. To'g'ridan-to'g'ri qabul** | Ba'zi universitetlar 11 yillik attestatni (ko'pincha yuqori baholar va til sertifikati bilan) qabul qiladi | Universitet siyosati rasman ruxsat bersa |\n| **2. Foundation Year** | Universitet yoki hamkor kolleji taklif qiladigan bir yillik tayyorlov dasturi | To'g'ridan-to'g'ri qabul talab qilinmagan universitetlarda |\n| **3. International Foundation Programme (IFP)** | Xalqaro talabalar uchun maxsus foundation; ko'pincha akademik ingliz tilini ham o'z ichiga oladi | Bir nechta universitetga yo'l ochmoqchi bo'lsangiz |\n| **4. Qo'shimcha tan olingan malaka** | Masalan, xalqaro dasturlar yoki imtihonlar (A-Level, IB, AP — qabul qilinishi universitetga bog'liq) | Universitet aynan shuni talab qilsa |\n| **5. Universitetda ma'lum muddat o'qish** | O'z davlatingizda universitetning 1-kursini tugatib, so'ng ariza topshirish yoki o'qishni ko'chirish (transfer) | Universitet shunday yo'lni tan olsa |\n\n### Foundation haqida bilish kerak bo'lgan narsalar\n- U odatda **bir o'quv yili** davom etadi va qo'shimcha xarajat talab qiladi.\n- Foundation'ni tugatish **avtomatik qabul kafolati emas** — ko'pincha ma'lum ball olish shart.\n- Bir universitetning foundation'i boshqa universitetda tan olinmasligi mumkin.\n- O'zbekistondagi ba'zi xalqaro universitetlar ham foundation dasturlarini taklif qiladi — aniq shartlarni ularning rasmiy saytidan tekshiring.\n\n## Universitet talablarini qanday tekshirish kerak\n\n1. Universitetning **rasmiy qabul sahifasini** oching.\n2. **\"International students\"** yoki **\"Entry requirements by country\"** bo'limini toping — ko'p universitetlarda har bir davlat uchun alohida talablar yozilgan.\n3. O'zbekiston bo'yicha nima yozilganini o'qing: attestat yetarlimi? Qanday ball kerak? Foundation shartmi?\n4. Tushunarsiz bo'lsa — **qabul bo'limiga email yozing** va javobni saqlab qo'ying.\n5. Ma'lumot sanasini yozib qo'ying — talablar har yili o'zgarishi mumkin.\n\n## Keng tarqalgan xatolar\n\n1. Bitta universitet talabini hamma universitetlarga umumlashtirish.\n2. Do'stlar yoki ijtimoiy tarmoqdagi ma'lumotga tayanib, rasmiy manbani tekshirmaslik.\n3. Foundation narxi va davomiyligini umumiy rejaga qo'shmaslik.\n4. Eski yil ma'lumotlaridan foydalanish.\n\n## Xulosa\n\n11 va 12 yillik tizimlar farqi ba'zi universitetlarga qabulga ta'sir qiladi, lekin hamma joyda emas. Qabul imkoniyati davlat, universitet, dastur va ekvivalentlik siyosatiga bog'liq. 11 yillik attestat bilan to'g'ridan-to'g'ri qabul, foundation, xalqaro foundation, qo'shimcha malaka yoki universitetda o'qishni boshlash kabi yo'llar mavjud. Har doim rasmiy manbani tekshiring va sanasini yozib qo'ying.\n",
  "exercises": "1. Uchta turli davlatdagi bittadan universitetni tanlang va ularning O'zbekistondan kelgan abituriyentlar uchun talablarini rasmiy saytdan toping. Jadval tuzing: universitet, dastur, talab, muqobil yo'l, manba havolasi, tekshirilgan sana.\n2. Foundation dasturining narxi va davomiyligini toping va bakalavriat xarajatiga qo'shib, umumiy xarajatni hisoblang.\n3. Qabul bo'limiga yuborish uchun inglizcha qisqa email yozing: O'zbekistonning 11 yillik attestati bilan to'g'ridan-to'g'ri qabul mumkinmi?"
 },
 {
  "status": "draft",
  "id": "el-yurt-umidi-overview",
  "module": "eyuf-about",
  "title": "El-yurt umidi jamg'armasi: nima va qanday ishlaydi",
  "summary": "El-yurt umidi — iqtidorli yoshlar va mutaxassislarni xorijning nufuzli oliy ta'lim muassasalarida o'qitishni qo'llab-quvvatlovchi davlat jamg'armasi. Bu darsda jamg'arma haqida umumiy tushuncha va eng muhimi — tanlov talablarini rasmiy manbalardan to'g'ri o'qish ko'nikmasini olasiz.",
  "objectives": [
   "El-yurt umidi jamg'armasining maqsadini tushunish",
   "Stipendiya tanlovlari umumiy tartibini bilish",
   "Rasmiy e'lon va nizomlarni qayerdan va qanday o'qishni bilish",
   "Eski talablarni joriy talab deb qabul qilmaslik"
  ],
  "tags": [
   "el-yurt umidi",
   "scholarship",
   "uzbekistan",
   "eyuf",
   "grant"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "El-yurt umidi jamg'armasi — rasmiy sayt",
    "url": "https://eyuf.uz/"
   }
  ],
  "references": [
   {
    "title": "eyuf.uz — rasmiy sayt",
    "url": "https://eyuf.uz/"
   },
   {
    "title": "UzA — jamg'arma 2018-yildan faoliyat yuritishi va 2025-yil 5-maydagi farmon bilan qayta tashkil etilgani haqida",
    "url": "https://uza.uz/ar/posts/el-yurtning-umidiga-aylaning_917238"
   },
   {
    "title": "Spot.uz — jamg'arma Prezident huzurida qayta tashkil etildi (2025-yil may)",
    "url": "https://www.spot.uz/oz/2025/05/13/el-yurt-umidi/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "El-yurt umidi tanlovining joriy talablarini qayerdan tekshirish kerak?",
     "options": [
      "O'tgan yilgi e'londan",
      "Jamg'armaning rasmiy sayti va joriy tanlov e'lonidan",
      "Telegramdagi norasmiy kanallardan",
      "Do'stlar tajribasidan"
     ],
     "correctIndex": 1,
     "explanation": "Talablar har bir tanlovda o'zgarishi mumkin, shuning uchun faqat rasmiy sayt va joriy e'lon ishonchli."
    },
    {
     "id": "q2",
     "type": "true_false",
     "prompt": "Bir yilgi tanlovdagi yosh chegarasi yoki til talablari keyingi tanlovda ham albatta bir xil bo'ladi.",
     "correctIndex": 1,
     "explanation": "Yo'q, talablar tanlovdan tanlovga o'zgarishi mumkin. Eski talablarni joriy deb qabul qilmang."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Rasmiy e'londan ma'lumot yozib olayotganda nimani albatta qayd etish kerak?",
     "options": [
      "Faqat muddatni",
      "Manba, e'lon sanasi, siz tekshirgan sana va rasmiy havola",
      "Faqat havolani",
      "Hech narsani — esda qoladi"
     ],
     "correctIndex": 1,
     "explanation": "Manba, sana va havola bo'lsa, ma'lumot eskirganini yoki o'zgarganini tez aniqlaysiz."
    }
   ]
  },
  "content": "> **Muhim ogohlantirish.** Yosh chegarasi, ta'lim darajalari, til sertifikatlari, moliyalashtirish shartlari, tanlov bosqichlari va muddatlar **har bir tanlovda o'zgarishi mumkin**. Ushbu dars umumiy tushuncha beradi. Hujjat topshirishdan oldin har doim **[eyuf.uz](https://eyuf.uz/)** saytidagi **joriy tanlov e'loni va nizomini** o'qing.\n>\n> Ma'lumot oxirgi marta tekshirilgan sana: **2026-12-11**.\n\n## Ta'rif\n\n**El-yurt umidi jamg'armasi** — O'zbekiston yoshlari va mutaxassislarining xorijdagi nufuzli oliy ta'lim va ilmiy muassasalarda o'qishi hamda malaka oshirishini qo'llab-quvvatlovchi davlat jamg'armasi. Rasmiy sayti — [eyuf.uz](https://eyuf.uz/).\n\n## Qisqacha tarix (manbalar asosida)\n\n| Fakt | Manba |\n| --- | --- |\n| Jamg'arma **2018-yildan** faoliyat yuritadi | UzA, jamg'arma ijrochi direktori so'zlari |\n| **2025-yil 5-maydagi** Prezident farmoni bilan jamg'arma **\"O'zbekiston Respublikasi Prezidenti huzuridagi Istiqbolli kadrlarni tayyorlash bo'yicha El-yurt umidi jamg'armasi\"** etib qayta tashkil etilgan | Spot.uz, UzA |\n| Ochiq stipendiya tanlovlariga hujjatlar jamg'arma ishga tushirgan **el-yurt.uz** onlayn platformasi orqali qabul qilingan (2025-yil tanlovi misolida) | Spot.uz |\n\nManbalar havolalari dars oxiridagi \"Manbalar\" bo'limida keltirilgan.\n\n## Jamg'armaning maqsadi\n\nJamg'armaning asosiy g'oyasi — iqtidorli yoshlarni dunyoning yetakchi universitetlarida o'qitib, O'zbekistonning rivojlanishi uchun malakali mutaxassislar tayyorlash. Shuning uchun stipendiyalar ko'pincha mamlakat uchun ustuvor deb belgilangan yo'nalishlarga yo'naltiriladi.\n\n## Tanlovlar qanday tashkil etiladi (umumiy tartib)\n\nAniq tartib har bir tanlov e'lonida yoziladi. Umumiy holda e'londa quyidagilar ko'rsatiladi:\n\n1. **Ta'lim darajalari** — masalan, bakalavriat, magistratura, doktorantura, stajirovka.\n2. **Kvotalar va ustuvor yo'nalishlar.**\n3. **Nomzodlarga qo'yiladigan talablar** — yosh, ta'lim, til sertifikati va boshqalar.\n4. **Hujjatlar ro'yxati** va topshirish usuli.\n5. **Tanlov bosqichlari** — masalan, hujjatlar ko'rigi, test yoki imtihon, suhbat.\n6. **Moliyalashtiriladigan xarajatlar** va **stipendiatning majburiyatlari** (masalan, o'qishdan keyin O'zbekistonda ishlash).\n7. **Muddatlar.**\n\n## Rasmiy e'lonni qanday o'qish kerak\n\n1. **E'lon sanasini toping** — bu qaysi yilning qaysi tanlovi?\n2. **Nizom yoki qarorga havola bormi?** Bo'lsa, uni ham o'qing.\n3. **Har bir talabni ro'yxatga oling** va o'zingizga mosligini belgilang.\n4. **Muddatlarni kalendarga yozing** va oldindan eslatma qo'ying.\n5. **Tushunarsiz joylar bo'lsa** — jamg'armaning rasmiy aloqa kanallari orqali so'rang.\n6. Har bir ma'lumot yonida **manba, e'lon sanasi va siz tekshirgan sanani** yozing.\n\n## Keng tarqalgan xatolar\n\n1. **O'tgan yilgi talablarga tayanish.** Ijtimoiy tarmoqlardagi eski postlar sizni chalg'itishi mumkin.\n2. **Majburiyatlarni o'qimaslik.** Stipendiya bilan birga qanday majburiyatlar kelishini oldindan bilish shart.\n3. **Til sertifikatini oxirgi daqiqaga qoldirish.** Imtihon natijasi bir necha hafta ichida keladi.\n4. **Norasmiy \"vositachilar\"ga ishonish.** Rasmiy jarayon jamg'arma sayti va platformasi orqali amalga oshiriladi.\n\n## Xulosa\n\nEl-yurt umidi — xorijda o'qish uchun O'zbekistondagi muhim imkoniyatlardan biri. Talablar o'zgarib turadi, shuning uchun ishonchli yagona manba — jamg'armaning rasmiy sayti va joriy tanlov e'loni. Har bir ma'lumotni manba va sana bilan qayd etish odatini shakllantiring.\n",
  "exercises": "1. [eyuf.uz](https://eyuf.uz/) saytini oching va eng so'nggi tanlov e'lonini toping. Quyidagi jadvalni to'ldiring: ta'lim darajasi, asosiy talablar, hujjatlar, muddat, e'lon sanasi, siz tekshirgan sana, havola.\n2. E'londagi talablarni o'zingizga solishtiring: qaysilari bajarilgan, qaysilari uchun tayyorgarlik kerak?\n3. Stipendiatning majburiyatlari haqida e'lon yoki nizomda nima yozilganini toping va o'z so'zlaringiz bilan qisqacha yozing."
 },
 {
  "status": "draft",
  "id": "how-to-prepare-for-el-yurt-umidi",
  "module": "eyuf-prepare",
  "title": "How to Prepare for El-yurt Umidi: tayyorgarlik rejasi",
  "summary": "Stipendiya tanloviga tayyorgarlik bir haftada emas, oylar davomida quriladi. Bu dars akademik tayyorgarlik, ingliz tilini rivojlantirish, universitet tanlash, motivatsiya va suhbatga tayyorlanish bo'yicha amaliy reja beradi. Aniq talablar uchun har doim joriy tanlov e'lonini tekshiring.",
  "objectives": [
   "Tanlovga tayyorgarlikning asosiy yo'nalishlarini bilish",
   "Realistik 6–12 oylik reja tuzish",
   "Motivatsiya va suhbatda bilimingiz O'zbekistonga qanday foyda berishini aniq tushuntirish"
  ],
  "tags": [
   "el-yurt umidi",
   "scholarship",
   "interview",
   "motivation letter",
   "study plan"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "El-yurt umidi jamg'armasi — rasmiy sayt",
    "url": "https://eyuf.uz/"
   },
   {
    "title": "IELTS rasmiy sayti",
    "url": "https://ielts.org/"
   }
  ],
  "references": [
   {
    "title": "eyuf.uz — joriy tanlov e'lonlari",
    "url": "https://eyuf.uz/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Motivatsion xat yoki suhbatda eng kuchli javob qaysi?",
     "options": [
      "\"Men xorijda o'qishni orzu qilaman.\"",
      "Aniq soha muammosi, uni hal qilish uchun nima o'rganmoqchiligingiz va qaytib kelib qanday qo'llashingiz",
      "Universitet reytingini sanab o'tish",
      "Umumiy, har qanday nomzodga mos jumlalar"
     ],
     "correctIndex": 1,
     "explanation": "Aniq muammo → aniq dastur → aniq natija. Bu sizning maqsadingiz va mamlakat uchun foydangizni ko'rsatadi."
    },
    {
     "id": "q2",
     "type": "true_false",
     "prompt": "Til sertifikatini tanlov muddatiga bir hafta qolganda topshirish yaxshi reja.",
     "correctIndex": 1,
     "explanation": "Natijalar kelishi vaqt oladi, kerakli ball birinchi urinishda chiqmasligi ham mumkin. Oldindan rejalang."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Suhbatga tayyorlanishning eng samarali usuli qaysi?",
     "options": [
      "Javoblarni so'zma-so'z yodlash",
      "Asosiy savollar bo'yicha fikrlarni tayyorlab, ovoz chiqarib va boshqalar bilan mashq qilish",
      "Umuman tayyorlanmaslik",
      "Faqat universitet haqida o'qish"
     ],
     "correctIndex": 1,
     "explanation": "Yodlangan javob tabiiy chiqmaydi. Fikrlarni tayyorlang va real sharoitda mashq qiling."
    }
   ]
  },
  "content": "> Bu dars tayyorgarlik **strategiyasi** haqida. Hujjatlar, ballar, yosh chegarasi va muddatlar kabi **aniq talablar** har bir tanlovda o'zgarishi mumkin — ularni faqat [eyuf.uz](https://eyuf.uz/) dagi **joriy e'londan** oling.\n\n## 1. Akademik tayyorgarlik\n\n- **Baholaringizni mustahkamlang.** Attestat/diplom ballari ko'pincha hujjatlar ko'rigida muhim.\n- **Soha bo'yicha chuqur bilim** — tanlagan yo'nalishingiz bo'yicha asosiy kitob va kurslarni o'qing.\n- **Amaliy tajriba** — loyiha, tadqiqot, olimpiada, ko'ngillilik yoki stajirovka. Ular sizning qiziqishingiz haqiqiy ekanini isbotlaydi.\n- **Natijalarni hujjatlashtiring** — sertifikat va tavsiyanomalarni bir papkada saqlang.\n\n## 2. Ingliz tilini rivojlantirish\n\n- Joriy e'londa qaysi **til sertifikati va qanday minimal ball** talab qilinishini aniqlang.\n- Hozirgi darajangizni bepul namunaviy test bilan o'lchang.\n- Har bir ko'nikmaga haftalik vaqt ajrating, eng zaifiga ko'proq.\n- Imtihonni muddatdan **kamida 2–3 oy oldin** topshirishni rejalang — qayta topshirishga vaqt qolsin.\n\n## 3. Universitet va dastur tanlash\n\n- Jamg'arma odatda **nufuzli** universitetlarni ko'rib chiqadi — e'londa qaysi reyting yoki ro'yxat asos qilinishini tekshiring.\n- Har bir universitet uchun yozing: dastur nomi, davomiyligi, kirish talablari, muddatlar, narx, rasmiy havola.\n- Dastur sizning **kasbiy maqsadingiz** va mamlakatning **ustuvor yo'nalishlari** bilan qanday bog'liqligini aniqlang.\n\n## 4. Motivatsiya: \"Nega aynan siz?\"\n\nKuchli motivatsiya uch qismdan iborat:\n\n1. **Muammo** — O'zbekistondagi aniq bir muammo yoki imkoniyat (masalan, sohangizdagi muayyan bo'shliq).\n2. **Yechim yo'li** — aynan qaysi bilim va ko'nikmani qaysi dasturda olasiz.\n3. **Natija** — qaytib kelgach, bu bilimni qayerda va qanday qo'llaysiz.\n\n| Zaif | Kuchli |\n| --- | --- |\n| \"Men xorijda o'qishni orzu qilaman.\" | \"Viloyatimizdagi kichik fermer xo'jaliklarida suv isrofi katta. Men suv resurslarini boshqarish bo'yicha magistraturada sug'orishni optimallashtirish usullarini o'rganib, qaytgach mahalliy loyihalarda qo'llamoqchiman.\" |\n\n## 5. O'zbekistonning rivojlanish ustuvorliklarini tushunish\n\n- Davlat dasturlari va strategiyalarini rasmiy manbalardan o'qing.\n- O'z sohangizdagi so'nggi islohotlar va ehtiyojlarni o'rganing.\n- Bu bilim motivatsion xat va suhbatda **asosli** gapirishga yordam beradi.\n\n## 6. Suhbatga tayyorgarlik\n\nKo'p uchraydigan savol turlari:\n- O'zingiz va tajribangiz haqida gapirib bering.\n- Nega aynan shu dastur va universitet?\n- Bilimingiz O'zbekistonga qanday foyda keltiradi?\n- Qiyinchilikka duch kelganingizda nima qildingiz?\n- 5–10 yildan keyin o'zingizni qayerda ko'rasiz?\n\n**Mashq usuli:** har bir savol bo'yicha 3–4 asosiy fikrni yozing (yodlamang), ovoz chiqarib gapiring, o'zingizni videoga yozib oling va do'stingiz bilan \"sinov suhbati\" o'tkazing.\n\n## 7. Realistik o'quv rejasi (misol: 9 oy)\n\n| Davr | Asosiy vazifa |\n| --- | --- |\n| 1–2-oy | Joriy talablarni o'rganish, daraja testi, universitetlar ro'yxati |\n| 3–5-oy | Ingliz tili intensiv, soha bo'yicha o'qish, hujjatlarni yig'ish |\n| 6-oy | Til imtihonini topshirish |\n| 7-oy | Motivatsion xat qoralamalari, tavsiyanomalar so'rash |\n| 8-oy | Hujjatlarni yakunlash va topshirish (muddatdan oldin!) |\n| 9-oy | Test/suhbatga tayyorgarlik va sinov suhbatlari |\n\nRejani o'zingizning boshlang'ich darajangiz va joriy e'londagi muddatlarga moslang.\n\n## Keng tarqalgan xatolar\n\n1. Umumiy, shablon motivatsion xat yozish.\n2. Hujjatlarni oxirgi kunga qoldirish.\n3. Sohangiz va mamlakat ehtiyojlari o'rtasidagi bog'liqlikni tushuntira olmaslik.\n4. Eski e'londagi talablarga tayanish.\n\n## Xulosa\n\nMuvaffaqiyatli tayyorgarlik — akademik poydevor, ingliz tili, puxta tanlangan dastur, aniq motivatsiya va mashq qilingan suhbat uyg'unligi. Rejani joriy rasmiy e'longa moslab tuzing va har bir bosqichni muddatdan oldin yakunlang.\n",
  "exercises": "1. Joriy e'londagi talablarga asoslanib, o'zingiz uchun 6–12 oylik shaxsiy reja tuzing.\n2. \"Muammo → Yechim yo'li → Natija\" tuzilmasida 200 so'zlik motivatsiya qoralamasini yozing.\n3. Yuqoridagi 5 ta suhbat savolining har biriga 3 tadan asosiy fikr yozing va ovoz chiqarib mashq qiling.\n4. Sohangizga oid bitta rasmiy davlat dasturi yoki strategiyani toping va undan 3 ta asosiy fikrni yozib oling (havolasi bilan)."
 },
 {
  "id": "foundation-pathways-tashkent-universities",
  "module": "ies-uz-examples",
  "title": "Toshkentdagi xalqaro universitetlar: Foundation va qabul yo'llari (QORALAMA — tekshirish kerak)",
  "summary": "Bu dars University of Westminster in Tashkent (WIUT) va Tashkent International University of Education misolida 11 yillik attestat egalari uchun qabul va Foundation yo'llarini ko'rsatadi. QORALAMA: universitetga oid har bir da'vo nashrdan oldin rasmiy qabul siyosatidan tekshirilishi va manba hamda sana bilan to'ldirilishi kerak.",
  "objectives": [
   "Toshkentdagi xalqaro universitetlarning Foundation yo'llarini bilish",
   "Universitetga oid ma'lumotni manba va sana bilan tekshirish"
  ],
  "tags": [
   "foundation",
   "wiut",
   "westminster",
   "admissions",
   "uzbekistan"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "status": "draft",
  "lastReviewedAt": "2026-12-11",
  "resources": [],
  "references": [],
  "content": "> ⚠️ **ASOSCHILAR UCHUN: bu dars qoralama.** Promptdagi talabga ko'ra universitetga oid hech bir qabul talabi o'ylab topilmaydi. Har bir universitet uchun quyidagi jadvalni **rasmiy qabul sahifasi** asosida to'ldiring, so'ng darsni nashr qiling.\n\n## Ma'lumot jadvali (to'ldiriladi)\n\n| Maydon | University of Westminster in Tashkent | Tashkent International University of Education |\n| --- | --- | --- |\n| Tegishli dastur | … | … |\n| Ta'lim talabi (11 yillik attestat yetarlimi?) | … | … |\n| Foundation / muqobil yo'llar | … | … |\n| Til talabi | … | … |\n| Rasmiy manba havolasi | … | … |\n| Oxirgi tekshirilgan sana | … | … |\n\n## Tekshirish tartibi\n\n1. Universitetning rasmiy saytidagi qabul (Admissions) bo'limini oching.\n2. \"Entry requirements\" va \"Foundation\" sahifalarini toping.\n3. Har bir talabni so'zma-so'z emas, o'z so'zlaringiz bilan qisqa yozing va havolasini qo'shing.\n4. Tushunarsiz joyni qabul bo'limidan yozma ravishda so'rang.\n5. Tekshirilgan sanani yozing va darsdagi \"Oxirgi tekshirilgan sana\" maydonini yangilang.\n\n## Umumiy kontekst\n\nUmumiy tushunchalar (11 va 12 yillik tizimlar, Foundation, ekvivalentlik) **\"11 yillik va 12 yillik ta'lim: xorijga o'qishga kirish yo'llari\"** darsida batafsil yoritilgan.\n",
  "exercises": ""
 },
 {
  "status": "draft",
  "id": "duolingo-english-test-format",
  "module": "det-format",
  "title": "Duolingo English Test: tuzilishi, adaptiv format va ballar",
  "summary": "Duolingo English Test (DET) — onlayn, uyda kompyuterda topshiriladigan, taxminan bir soat davom etadigan adaptiv ingliz tili imtihoni. Ko'plab universitetlar uni qabul qiladi, lekin hammasi emas. Bu darsda testning tuzilishi, adaptiv format, ballar va subballar tizimini o'rganasiz.",
  "objectives": [
   "DET ning umumiy tuzilishi va davomiyligini bilish",
   "Adaptiv testlash qanday ishlashini tushunish",
   "10–160 ball shkalasi va to'rtta subballni tushunish",
   "Universitet talablarini rasmiy manbadan tekshirish odatini shakllantirish"
  ],
  "tags": [
   "duolingo english test",
   "det",
   "english test",
   "admissions",
   "adaptive"
  ],
  "difficulty": "intermediate",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Duolingo English Test — rasmiy sayt",
    "url": "https://englishtest.duolingo.com/"
   },
   {
    "title": "DET rasmiy blog — test qanday baholanadi",
    "url": "https://blog.englishtest.duolingo.com/how-is-the-duolingo-english-test-scored/"
   }
  ],
  "references": [
   {
    "title": "DET Official Blog — How is the Duolingo English Test scored?",
    "url": "https://blog.englishtest.duolingo.com/how-is-the-duolingo-english-test-scored/"
   },
   {
    "title": "DET Official Blog — subscores (Literacy, Comprehension, Conversation, Production)",
    "url": "https://blog.englishtest.duolingo.com/how-is-the-duoling-english-test-scored-2"
   },
   {
    "title": "DET Scoring Guide for Teachers (2026, PDF)",
    "url": "https://englishtest-static.duolingo.com/media/resources/DET_Scoring%20Guide%20for%20Teachers%20%282026%29.pdf"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "DET umumiy balli qaysi shkalada beriladi?",
     "options": [
      "0–9",
      "0–120",
      "10–160",
      "400–1600"
     ],
     "correctIndex": 2,
     "explanation": "DET natijasi 10 dan 160 gacha, 5 ballik qadamlar bilan beriladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "DET subballaridan biri \"Conversation\" qaysi ko'nikmalarni birlashtiradi?",
     "options": [
      "Reading + Writing",
      "Reading + Listening",
      "Speaking + Listening",
      "Speaking + Writing"
     ],
     "correctIndex": 2,
     "explanation": "Literacy = Reading + Writing, Comprehension = Reading + Listening, Conversation = Speaking + Listening, Production = Speaking + Writing."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Barcha universitetlar DET'ni qabul qiladi va bir xil minimal ball talab qiladi.",
     "correctIndex": 1,
     "explanation": "Har bir muassasa DET'ni qabul qilish-qilmasligi va minimal ballni o'zi belgilaydi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Adaptiv test nimani anglatadi?",
     "options": [
      "Savollar qiyinligi javoblaringizga qarab o'zgaradi",
      "Barcha uchun bir xil savollar",
      "Faqat yozma savollar",
      "Vaqt chegarasi yo'q"
     ],
     "correctIndex": 0,
     "explanation": "To'g'ri javob berganda savollar qiyinlashadi, qiynalganda osonlashadi."
    }
   ]
  },
  "content": "> Format, narx va qoidalar vaqti-vaqti bilan yangilanadi (masalan, ayrim savol turlari olib tashlangan). Imtihondan oldin **[englishtest.duolingo.com](https://englishtest.duolingo.com/)** dagi eng so'nggi ma'lumotni tekshiring. Ma'lumot tekshirilgan sana: **2026-12-11**.\n\n## Ta'rif\n\n**Duolingo English Test (DET)** — ingliz tilini bilish darajasini o'lchaydigan, **onlayn**, kompyuterda va odatda **uyda** topshiriladigan imtihon. Imtihon kamera orqali nazorat qilinadi va yozib olinadi.\n\n## Tuzilishi\n\nTaxminiy tuzilma (rasmiy sayt va manbalar asosida):\n\n| Qism | Taxminiy vaqt | Mazmuni |\n| --- | --- | --- |\n| Kirish va sozlash | ~5 daqiqa | Qoidalar, kamera, mikrofon va hujjat tekshiruvi |\n| Adaptiv qism (baholanadi) | ~45 daqiqa | Reading, Listening, Writing, Speaking bo'yicha aralash topshiriqlar |\n| Writing va Speaking namunasi | ~10 daqiqa | Erkin yozma va og'zaki javob; universitetlarga yuboriladi |\n\n**Jami:** taxminan **1 soat**.\n\n## Adaptiv testlash\n\nDET **kompyuter-adaptiv**: har bir javobingizga qarab keyingi savol qiyinligi tanlanadi. To'g'ri javob bersangiz, savollar qiyinlashadi; qiynalsangiz, osonlashadi. Shuning uchun:\n- Testni boshqalardan farqli savollar bilan topshirasiz.\n- Savollar qiyinlashayotganini his qilsangiz — bu yaxshi belgi.\n\n## Ballar tizimi\n\n- **Umumiy ball:** **10–160**, **5 ballik** qadamlar bilan.\n- **To'rtta integratsiyalashgan subball** (har biri ham 10–160):\n\n| Subball | Qaysi ko'nikmalar |\n| --- | --- |\n| **Literacy** | Reading + Writing |\n| **Comprehension** | Reading + Listening |\n| **Conversation** | Speaking + Listening |\n| **Production** | Speaking + Writing |\n\nNatijalar odatda **taxminan 48 soat** ichida chiqadi. Natijaga writing va speaking namunalari ham biriktiriladi — universitet ularni ko'rishi mumkin.\n\n## Universitetlar va DET\n\n- Ko'plab universitetlar DET'ni qabul qiladi, lekin **hammasi emas**.\n- Har bir muassasa **o'z minimal ballini** va ba'zan subballar bo'yicha talabini belgilaydi.\n- DET ballarini IELTS yoki CEFR bilan taqqoslash jadvallari mavjud, lekin universitet aynan qaysi ballni talab qilishini **uning rasmiy qabul sahifasidan** tekshiring.\n\n## Tayyorgarlik bo'yicha maslahatlar\n\n1. **Rasmiy bepul amaliy testni** bir necha marta ishlang — interfeys va vaqtga ko'nikasiz.\n2. **Texnik talablarni oldindan tekshiring:** kamera, mikrofon, internet, ruxsat etilgan brauzer.\n3. **Imtihon qoidalarini diqqat bilan o'qing:** tinch xona, quloqchinsiz, ekrandan ko'z uzmaslik kabi talablar buzilsa, natija bekor qilinishi mumkin.\n4. **Tez javob berishni mashq qiling** — har bir savolga vaqt cheklangan.\n5. **Writing/Speaking namunasini jiddiy qabul qiling** — universitetlar uni o'qishi va tinglashi mumkin.\n\n## Keng tarqalgan xatolar\n\n1. Universitet talabini tekshirmay DET topshirish.\n2. Texnik muammolarni imtihon kuniga qoldirish.\n3. Qoidalarni bilmaslik tufayli natijaning bekor qilinishi.\n4. Eski formatdagi tayyorgarlik materiallaridan foydalanish.\n\n## Xulosa\n\nDET — taxminan bir soatlik, onlayn, adaptiv imtihon. Natija 10–160 shkalada, to'rtta integratsiyalashgan subball bilan beriladi. Universitet talablari va imtihon qoidalarini har doim rasmiy manbalardan tekshiring.\n",
  "exercises": "1. [englishtest.duolingo.com](https://englishtest.duolingo.com/) da rasmiy amaliy testni ishlang va taxminiy ballingizni yozib oling.\n2. O'zingiz qiziqqan 3 ta universitet DET'ni qabul qiladimi? Qabul qilsa, minimal ball qancha? Jadval tuzing: universitet, dastur, DET talabi, manba havolasi, tekshirilgan sana.\n3. DET va IELTS ni 5 ta jihat bo'yicha solishtiring: format, davomiyligi, joyi, ballar shkalasi, natija chiqish vaqti."
 },
 {
  "status": "draft",
  "id": "choosing-country-and-university",
  "module": "sa-choosing",
  "title": "Davlat va universitet tanlash: tizimli yondashuv",
  "summary": "\"Eng yaxshi universitet\" degan narsa yo'q — siz uchun eng mos universitet bor. Bu darsda xorijda o'qish uchun davlat va universitetni maqsad, dastur, xarajat, talablar va hayot sharoitlari bo'yicha qanday tizimli solishtirishni hamda reytinglardan to'g'ri foydalanishni o'rganasiz.",
  "objectives": [
   "Davlat va universitet tanlash mezonlarini bilish",
   "Reytinglarning foydasi va cheklovlarini tushunish",
   "Universitetlarni solishtirish jadvalini tuzish",
   "Ma'lumotni rasmiy manbalardan tekshirish"
  ],
  "tags": [
   "study abroad",
   "university research",
   "rankings",
   "admissions"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "EducationUSA — AQShda o'qish bo'yicha rasmiy maslahat",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "Study in the UK — British Council",
    "url": "https://study-uk.britishcouncil.org/"
   },
   {
    "title": "DAAD — Germaniyada o'qish",
    "url": "https://www.daad.de/en/"
   }
  ],
  "references": [
   {
    "title": "EducationUSA — Research your options",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "QS World University Rankings — metodologiya",
    "url": "https://www.topuniversities.com/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "true_false",
     "prompt": "Umumiy reytingda yuqori bo'lgan universitet har qanday dastur bo'yicha eng yaxshi tanlov hisoblanadi.",
     "correctIndex": 1,
     "explanation": "Umumiy reyting butun universitetni o'lchaydi. Aniq dastur sifati, narxi va sizning maqsadingizga mosligi alohida tekshiriladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Universitet talablari bo'yicha eng ishonchli manba qaysi?",
     "options": [
      "Ijtimoiy tarmoqlardagi postlar",
      "Universitetning rasmiy qabul sahifasi",
      "Agentlik reklamasi",
      "Forumlar"
     ],
     "correctIndex": 1,
     "explanation": "Rasmiy qabul sahifasi va qabul bo'limi bilan yozishma eng ishonchli manba."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Ro'yxat tuzishda \"reach\", \"match\", \"safety\" toifalari nimani anglatadi?",
     "options": [
      "Narx darajalari",
      "Qabul qilinish ehtimoliga ko'ra universitetlar guruhi",
      "Davlatlar",
      "Dastur davomiyligi"
     ],
     "correctIndex": 1,
     "explanation": "Reach — kirish qiyin, match — profilingizga mos, safety — kirish ehtimoli yuqori universitetlar."
    }
   ]
  },
  "content": "## Ta'rif\n\n**Universitet tadqiqoti (university research)** — o'zingizning maqsad va imkoniyatlaringizga mos davlat, universitet va dasturni rasmiy ma'lumotlar asosida tanlash jarayoni.\n\n## 1-qadam: o'zingizdan boshlang\n\nUniversitetlarni ko'rishdan oldin quyidagilarga javob bering:\n\n1. **Qaysi soha va nima uchun?** Kelajakdagi kasbingiz qanday?\n2. **Qaysi daraja?** Bakalavr, foundation, magistr?\n3. **Byudjet:** oila yiliga qancha sarflay oladi? Grant kerakmi?\n4. **Akademik profilingiz:** baholar, til sertifikati, test natijalari.\n5. **Shaxsiy omillar:** iqlim, uzoqlik, til, madaniyat, xavfsizlik.\n\n## 2-qadam: davlat tanlash mezonlari\n\n| Mezon | Nimaga qarash kerak |\n| --- | --- |\n| **O'qish tili** | Dastur ingliz tilidami yoki mahalliy tilda? |\n| **Xarajatlar** | O'qish to'lovi va yashash narxi (Cost of Attendance) |\n| **Grant imkoniyatlari** | Xalqaro talabalar uchun stipendiyalar bormi? |\n| **Ta'lim tizimi** | Dastur davomiyligi, 11 yillik attestat tan olinishi, foundation talabi |\n| **Viza va ish** | Viza talablari, o'qish paytida va keyin ishlash qoidalari |\n| **Hayot sharoiti** | Iqlim, madaniyat, xavfsizlik, O'zbekistondan uzoqlik |\n\n> Viza va ish qoidalari tez-tez o'zgaradi — ularni faqat davlatning rasmiy immigratsiya saytidan tekshiring.\n\n## 3-qadam: universitet va dasturni solishtirish\n\n| Mezon | Savollar |\n| --- | --- |\n| **Dastur** | Fanlar ro'yxati qanday? Amaliyot, stajirovka bormi? |\n| **Kirish talablari** | Attestat, baholar, IELTS/DET/SAT, esse, tavsiyanoma |\n| **Xarajat va yordam** | Tuition, COA, grantlar |\n| **Natijalar** | Bitiruvchilar qayerda ishlaydi? |\n| **Joylashuv** | Shahar, kampus, yotoqxona |\n| **Muddatlar** | Ariza topshirish muddati |\n\n## Reytinglar: foydali, lekin yetarli emas\n\nMashhur reytinglar (masalan, QS, Times Higher Education) universitetlarni turli ko'rsatkichlar — ilmiy faoliyat, obro', xalqarolik va boshqalar bo'yicha baholaydi. Ular:\n\n✅ Universitet haqida umumiy tasavvur beradi.\n✅ Soha bo'yicha reytinglar (subject rankings) aniqroq ma'lumot beradi.\n❌ Siz uchun dastur mosligini, narx va grant imkoniyatini, o'qitish sifatini to'liq ko'rsatmaydi.\n❌ Turli reytinglar turli metodologiyadan foydalanadi, shuning uchun natijalari farq qiladi.\n\n**Qoida:** reytingdan ro'yxatni boshlash uchun foydalaning, yakuniy qarorni esa aniq dastur ma'lumotlari asosida qiling.\n\n## 4-qadam: muvozanatli ro'yxat\n\nOdatda 6–10 universitetdan iborat ro'yxat tuziladi:\n\n| Toifa | Ma'nosi | Taxminiy soni |\n| --- | --- | --- |\n| **Reach** | Kirish qiyin, profilingizdan yuqori | 2–3 |\n| **Match** | Profilingizga mos | 3–4 |\n| **Safety** | Kirish ehtimoli yuqori va byudjetga mos | 2–3 |\n\n## Solishtirish jadvali namunasi\n\n| Universitet | Dastur | Talablar | Tuition / COA | Grant | Muddat | Manba | Tekshirilgan sana |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| … | … | … | … | … | … | havola | YYYY-MM-DD |\n\n## Keng tarqalgan xatolar\n\n1. Faqat reyting yoki mashhurlikka qarab tanlash.\n2. Umumiy xarajat (COA) o'rniga faqat o'qish to'lovini hisoblash.\n3. Ro'yxatda faqat \"reach\" universitetlar bo'lishi.\n4. Talablarni norasmiy manbalardan olish.\n5. Muddatlarni kech bilish.\n\n## Xulosa\n\nAvval o'z maqsad va imkoniyatlaringizni aniqlang, so'ng davlat va dasturlarni aniq mezonlar bo'yicha solishtiring. Reytinglar — boshlang'ich nuqta, yakuniy qaror esa rasmiy ma'lumot, xarajatlar va sizga moslik asosida qabul qilinadi.\n",
  "exercises": "1. \"1-qadam\"dagi beshta savolga yozma javob bering.\n2. 3 ta davlatni darsdagi 6 ta mezon bo'yicha solishtiring.\n3. 6 ta universitetdan iborat (2 reach, 2 match, 2 safety) solishtirish jadvalini to'ldiring — har bir ma'lumot uchun rasmiy havola va tekshirilgan sanani yozing."
 },
 {
  "status": "draft",
  "id": "personal-statement-common-app",
  "module": "ua-essays",
  "title": "Personal statement: Common App essesini yozish",
  "summary": "Baholar va test natijalari sizning raqamlaringiz, personal statement esa sizning ovozingiz. AQShdagi ko'plab universitetlar Common App orqali yagona asosiy esseni so'raydi. Bu darsda essening talablari, mavzu tanlash, tuzilma va eng ko'p uchraydigan xatolarni o'rganasiz.",
  "objectives": [
   "Common App personal statement talablarini bilish",
   "O'zingizga mos mavzu va hikoyani tanlash",
   "\"Show, don't tell\" tamoyilini qo'llash",
   "Esseni tahrirlash va tekshirish rejasini tuzish"
  ],
  "tags": [
   "common app",
   "personal statement",
   "college essay",
   "admissions",
   "usa"
  ],
  "difficulty": "intermediate",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
   {
    "title": "Common App — rasmiy sayt",
    "url": "https://www.commonapp.org/"
   }
  ],
  "references": [
   {
    "title": "Common App — rasmiy sayt va ariza yo'riqnomalari",
    "url": "https://www.commonapp.org/"
   },
   {
    "title": "College Transitions — 2026-27 Common App prompts (o'zgarishsiz qolgani haqida)",
    "url": "https://www.collegetransitions.com/blog/common-app-essay-prompts/"
   }
  ],
  "quiz": {
   "passingScore": 70,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Common App personal statement uchun so'z chegarasi qanday?",
     "options": [
      "100–300",
      "250–650",
      "500–1000",
      "Chegara yo'q"
     ],
     "correctIndex": 1,
     "explanation": "Essening hajmi 250 dan 650 so'zgacha bo'lishi kerak."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "\"Show, don't tell\" tamoyili nimani anglatadi?",
     "options": [
      "Sifatlarni sanab o'tish",
      "Xususiyatlaringizni aniq voqea va harakatlar orqali ko'rsatish",
      "Rasm qo'shish",
      "Faqat yutuqlarni ro'yxatlash"
     ],
     "correctIndex": 1,
     "explanation": "\"Men qat'iyatliman\" demasdan, qat'iyatingizni ko'rsatadigan aniq vaziyatni hikoya qiling."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Personal statement — bu CV dagi yutuqlarni batafsil qayta sanab chiqish uchun joy.",
     "correctIndex": 1,
     "explanation": "Yutuqlar faoliyatlar bo'limida yoziladi. Esse sizning shaxsiyatingiz, qadriyatlaringiz va fikrlashingizni ko'rsatishi kerak."
    }
   ]
  },
  "content": "> Talablar har yili ko'rib chiqiladi. Ariza topshirishdan oldin **[commonapp.org](https://www.commonapp.org/)** dagi joriy yo'riqnomani va har bir universitetning qo'shimcha talablarini tekshiring. Ma'lumot tekshirilgan sana: **2026-12-11**.\n\n## Ta'rif\n\n**Common App** — AQSh va boshqa ba'zi davlatlardagi ko'plab universitetlarga **bitta onlayn ariza** orqali hujjat topshirish platformasi.\n\n**Personal statement (asosiy esse)** — siz tanlagan mavzu bo'yicha yoziladigan va Common App orqali ariza topshirgan **barcha universitetlarga yuboriladigan** esse.\n\n## Asosiy talablar (2026–27 ariza mavsumi)\n\n| Talab | Qiymati |\n| --- | --- |\n| Hajmi | **250–650 so'z** |\n| Mavzular | **7 ta** mavzudan bittasini tanlaysiz (oxirgisi — erkin mavzu) |\n| 2026–27 mavsumidagi o'zgarish | Mavzular oldingi yil bilan deyarli bir xil qoldi |\n\n650 so'z — maqsad emas, chegara. Ko'pchilik kuchli esselar 500–650 so'z atrofida bo'ladi.\n\n> Ko'p universitetlar bundan tashqari **qo'shimcha esselar (supplemental essays)** ham so'raydi — ularni har bir universitet sahifasida tekshiring.\n\n## Esse nima uchun kerak?\n\nQabul komissiyasi sizni hali ko'rmagan. Baholar va testlar nima qila olishingizni ko'rsatadi, esse esa **kim ekaningizni** ko'rsatadi: qadriyatlaringiz, fikrlashingiz, qiyinchiliklarga munosabatingiz va o'sishingiz.\n\n## Mavzu tanlash\n\nYaxshi mavzu — **katta voqea** bo'lishi shart emas. Ko'pincha kichik, aniq va shaxsiy vaziyat kuchliroq chiqadi.\n\n**Miya hujumi uchun savollar:**\n- Sizni nima o'zgartirdi?\n- Qachon fikringizni o'zgartirgansiz?\n- Qaysi muammo haqida soatlab o'ylay olasiz?\n- Oilangiz, mahallangiz yoki madaniyatingizdan nima olib kelasiz?\n- Qaysi kichik odatingiz sizni yaxshi tasvirlaydi?\n\n**Ehtiyot bo'ling:**\n- Faqat yutuqlar ro'yxati.\n- Boshqa odam haqida — o'zingizdan ko'ra ko'proq.\n- Juda umumiy mavzular (\"sport menga jamoaviy ishlashni o'rgatdi\"), agar uni noyob, shaxsiy tafsilot bilan bermasangiz.\n\n## Tuzilma\n\n1. **Kirish (hook):** aniq lahza yoki tasvir bilan boshlang.\n2. **Kontekst:** vaziyat nima edi?\n3. **Rivojlanish:** nima qildingiz, nimani his qildingiz, nimani tushundingiz?\n4. **Mulohaza (reflection):** bu tajriba sizni qanday o'zgartirdi?\n5. **Yakun:** kelajak bilan bog'lang, lekin \"shuning uchun universitetingizga kirmoqchiman\" kabi umumiy jumlalarsiz.\n\n**Mulohaza (reflection)** — eng muhim qism. Voqeaning o'zi emas, undan **nima o'rganganingiz** sizni ajratib turadi.\n\n## \"Show, don't tell\"\n\n❌ *I am a very hardworking and curious person.*\n\n✅ *At 2 a.m., with the third version of my code still crashing, I printed every variable onto paper and spread the pages across my bedroom floor.*\n\nIkkinchi gap mehnatsevarlik va qiziquvchanlikni **ko'rsatadi**, shunchaki aytmaydi.\n\n## Yozish va tahrirlash jarayoni\n\n| Bosqich | Vazifa |\n| --- | --- |\n| 1 | 3–5 ta mavzu bo'yicha qisqa qoralamalar |\n| 2 | Eng kuchlisini tanlab, birinchi to'liq variant |\n| 3 | Bir necha kun kutib, qayta o'qish va mazmunni tahrirlash |\n| 4 | Ishonchli 1–2 kishidan fikr so'rash (o'qituvchi, maslahatchi) |\n| 5 | Grammatika va so'z sonini tekshirish |\n| 6 | Ovoz chiqarib o'qish — bu sizning ovozingizmi? |\n\n> **Halollik:** esse **sizning** so'zlaringiz va tajribangiz bo'lishi kerak. Boshqa odam yozib bergan yoki sun'iy intellekt yaratgan esse qabul jarayonining qoidalariga zid bo'lishi mumkin va sizni haqiqiy ko'rsatmaydi. Har bir universitetning bu boradagi siyosatini o'qing.\n\n## Keng tarqalgan xatolar\n\n1. CV ni qayta yozish.\n2. Mulohaza yo'q — faqat voqea tasviri.\n3. Juda ko'p mavzuni bitta essega sig'dirish.\n4. Klishelar: \"Since I was a child, I have always dreamed of…\"\n5. Universitet nomini noto'g'ri yozish (agar qo'shimcha essede ishlatilsa).\n6. Oxirgi kunga qoldirish.\n\n## Xulosa\n\nPersonal statement — 250–650 so'zlik, siz tanlagan mavzudagi shaxsiy esse. Kichik, aniq hikoya tanlang, voqeani ko'rsating va undan nima o'rganganingizni chuqur mulohaza qiling. Bir necha marta qayta yozish — normal jarayon.\n",
  "exercises": "1. \"Mavzu tanlash\" bo'limidagi 5 ta savolning har biriga 3–4 gapdan javob yozing.\n2. Eng qiziq javobingizni tanlab, 150 so'zlik \"lahza\" yozing: aniq joy, vaqt va harakat bilan.\n3. \"I am a responsible person\" gapini \"show, don't tell\" tamoyili bo'yicha 2–3 gaplik sahnaga aylantiring.\n4. Ishonchli bir kishidan qoralamangiz haqida fikr so'rang: \"Esseni o'qib, men haqimda nimani bilib oldingiz?\""
 },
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
  "tags": [
   "boshlang'ich",
   "python",
   "hello world"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=2zTa270x4b8",
  "resources": [
   {
    "title": "OnlineGDB — brauzerda Python kodini ishga tushirish",
    "url": "https://www.onlinegdb.com/"
   },
   {
    "title": "Python rasmiy qo'llanmasi",
    "url": "https://docs.python.org/3/tutorial/"
   }
  ],
  "references": [
   {
    "title": "Python Docs — print()",
    "url": "https://docs.python.org/3/library/functions.html#print"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Dastur (programma) nima?",
     "options": [
      "Kompyuterning ekrani",
      "Kompyuter bajaradigan buyruqlar ketma-ketligi",
      "Internet sayti nomi",
      "Kompyuterning xotirasi"
     ],
     "correctIndex": 1,
     "explanation": "Dastur — kompyuterga nima qilishni bosqichma-bosqich aytib beradigan buyruqlar ro'yxati."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Python'da ekranga matn chiqarish uchun qaysi buyruq ishlatiladi?",
     "options": [
      "echo",
      "print",
      "write",
      "show"
     ],
     "correctIndex": 1,
     "explanation": "Python'da `print(\"...\")` ekranga matn chiqaradi."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Python'da `Print(\"Salom\")` (katta P harfi bilan) ham to'g'ri ishlaydi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Python katta va kichik harflarni farqlaydi: to'g'ri yozuv — `print`."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "`print(\"2 + 3\")` dasturi ekranga nima chiqaradi?",
     "options": [
      "5",
      "2 + 3",
      "\"2 + 3\"",
      "Xato beradi"
     ],
     "correctIndex": 1,
     "explanation": "Qo'shtirnoq ichidagi narsa — oddiy matn. Kompyuter uni hisoblamaydi, xuddi o'zini chiqaradi: `2 + 3`."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Python'da izoh (komentariy) qaysi belgi bilan boshlanadi?",
     "acceptedAnswers": [
      "#"
     ],
     "explanation": "`#` belgisidan keyingi yozuvni kompyuter o'qimaydi — u odamlar uchun yoziladi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(\"Salom!\")\nprint(\"Dunyo!\")",
     "options": [
      "Salom!Dunyo! bitta qatorda",
      "Faqat Dunyo!",
      "Salom! va Dunyo! ikki alohida qatorda",
      "Faqat Salom!"
     ],
     "correctIndex": 2,
     "explanation": "Har bir `print` natijani yangi qatordan boshlaydi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(10 * 5)",
     "options": [
      "\"50\"",
      "50",
      "105",
      "10 * 5"
     ],
     "correctIndex": 1,
     "explanation": "Qo'shtirnoq yo'q, shuning uchun kompyuter ifodani hisoblaydi: 10 * 5 = 50."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Qaysi qatorda xato bor?",
     "options": [
      "`print(2 + 3)`",
      "`print(\"Salom)`",
      "`print(\"2 + 3\")`",
      "`print(\"Salom\")`"
     ],
     "correctIndex": 1,
     "explanation": "Ochilgan qo'shtirnoq yopilmagan. To'g'risi: `print(\"Salom\")`."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "Kompyuter dasturdagi buyruqlarni aynan yozilgan tartibda bajaradi.",
     "correctIndex": 0,
     "explanation": "Kompyuter o'zi o'ylamaydi: u buyruqlarni birin-ketin, yozilgan tartibda bajaradi."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(\"Bir\")  # print(\"Ikki\")",
     "options": [
      "Bir",
      "Xato beradi",
      "Ikki",
      "Bir va Ikki"
     ],
     "correctIndex": 0,
     "explanation": "`#` dan keyingi hamma narsa izoh, kompyuter uni o'qimaydi. Shuning uchun faqat `Bir` chiqadi."
    }
   ]
  },
  "content": "## Dasturlash nima?\n\nTasavvur qiling, siz do'stingizga choy damlashni o'rgatyapsiz:\n\n1. Choynakka suv quy.\n2. Suvni qaynat.\n3. Choynakka choy sol.\n4. Ustidan qaynoq suv quy.\n5. 5 daqiqa kut.\n\nBu — **ko'rsatmalar ketma-ketligi**. Har bir qadam aniq va tartib muhim: suvni qaynatmasdan choy damlab bo'lmaydi.\n\n**Dastur (programma)** ham xuddi shunday: kompyuterga nima qilishni qadam-baqadam aytib beradigan buyruqlar ro'yxati. **Dasturlash** esa shu buyruqlarni yozish jarayoni.\n\nKompyuter juda tez, lekin o'zi o'ylamaydi. U faqat aytilganini, aynan aytilgan tartibda bajaradi. Shuning uchun buyruqlar aniq bo'lishi kerak.\n\n## Dasturlash tili nima?\n\nKompyuter o'zbek yoki ingliz tilini tushunmaydi. Biz u bilan maxsus tillarda \"gaplashamiz\" — ular **dasturlash tillari** deyiladi. Dunyoda ular juda ko'p: Python, Java, JavaScript va boshqalar.\n\nBu kursda biz **Python** tilini o'rganamiz, chunki:\n\n- uning yozuvi oddiy va ingliz tiliga yaqin, o'qish oson;\n- birinchi dasturni bitta qatorda yozish mumkin;\n- ko'plab olimpiada platformalarida (masalan, Codeforces) Python'da yechim yuborish mumkin.\n\nBir tilni yaxshi o'rgansangiz, keyinchalik boshqa tillarni o'rganish ancha oson bo'ladi.\n\n## Kodni qayerda yozamiz?\n\nHech narsa o'rnatish shart emas, kod shu sahifaning o'zida ishlaydi:\n\n1. Darsdagi kod misoli ostidagi **Ishga tushirish** tugmasini bosing.\n2. Natija kodning pastida chiqadi.\n3. Kodni o'zgartirib, tugmani yana bosing va natija qanday o'zgarganini ko'ring.\n4. O'zingizning dasturingizni esa pastdagi **Amaliy mashqlar** bo'limidagi bo'sh muharrirda yozing.\n\n## Birinchi dastur: \"Hello, World!\"\n\nDasturchilar an'anasi bor: yangi tilni o'rganganda birinchi dastur ekranga **\"Hello, World!\"** (\"Salom, Dunyo!\") yozadi.\n\n```python\nprint(\"Hello, World!\")\n```\n\nBor-yo'g'i bitta qator:\n\n- `print` — \"chiqar\" degani. Qavs ichidagi narsani ekranga chiqaradi.\n- `\"Hello, World!\"` — qo'shtirnoq ichidagi matn. Kompyuter uni xuddi o'zidek chiqaradi.\n\n## Bir nechta qator chiqarish\n\n```python\nprint(\"Salom!\")\nprint(\"Men dasturlashni o'rganyapman.\")\n```\n\nHar bir `print` natijani yangi qatordan boshlaydi.\n\n**Natija:**\n\n```text\nSalom!\nMen dasturlashni o'rganyapman.\n```\n\n## Matn va son farqi\n\n```python\nprint(\"2 + 3\")   # ekranda: 2 + 3\nprint(2 + 3)     # ekranda: 5\n```\n\nQo'shtirnoq ichida bo'lsa — **matn**, kompyuter uni hisoblamaydi. Qo'shtirnoqsiz yozilsa — kompyuter **hisoblaydi**.\n\n`#` belgisidan keyingi yozuv **izoh** (komentariy) deyiladi. Kompyuter uni o'qimaydi, u odamlar uchun yoziladi.\n\n## Boshlovchilarning keng tarqalgan xatolari\n\n1. **Qo'shtirnoqni yopishni unutish:** `print(\"Salom)` — xato. Ochilgan qo'shtirnoq yopilishi kerak.\n2. **Qavsni unutish:** `print \"Salom\"` — xato. To'g'risi: `print(\"Salom\")`.\n3. **Katta-kichik harf:** `Print(\"Salom\")` ishlamaydi, to'g'risi `print`. Dasturlash tillari harflarning katta-kichikligini farqlaydi.\n4. **Xato xabaridan qo'rqish.** Xato chiqishi — normal holat. Xabarni o'qing: odatda u qaysi qatorda nima noto'g'ri ekanini aytadi.\n\n## Xulosa\n\n- Dastur — kompyuter bajaradigan buyruqlar ketma-ketligi.\n- Python — o'rganish uchun oson va qulay til, kursni u bilan boshlaymiz.\n- Ekranga matn chiqarish: `print(\"...\")`.\n- Qo'shtirnoq ichidagi narsa — matn, qo'shtirnoqsiz `2 + 3` esa hisoblanadi.\n",
  "exercises": "1. Pastdagi muharrirda \"Hello, World!\" dasturini o'zingiz yozib, ishga tushiring.\n2. Ekranga ismingizni, yoshingizni va sevimli faningizni **uchta alohida qatorda** chiqaring.\n3. `print(10 * 5)` va `print(\"10 * 5\")` dasturlarini ishga tushiring. Natijalar nega har xil?\n4. Ataylab xato qiling: qo'shtirnoqni yopmang yoki qavsni olib tashlang. Xato xabarini o'qing va tuzating.\n5. Ekranga quyidagi uch qatorni aynan shu ko'rinishda chiqaring: `Bir`, `Ikki`, `Uch`.\n6. Kompyuter yordamida hisoblang: `25 + 17`, `100 - 64`, `12 * 12`. Har birini alohida `print` bilan chiqaring (javoblar: 42, 36, 144).\n7. Bitta dasturda avval `7 + 8` yozuvining o'zini, keyingi qatorda esa uning natijasini chiqaring.\n8. Yozgan dasturingizning har bir qatoriga `#` bilan qisqa izoh qo'shing. Izohlar natijaga ta'sir qilmasligini tekshiring.\n9. Xatoni toping va tuzating: `Print(\"Salom\")`, `print \"Salom\"`, `print(\"Salom)`.\n10. Yulduzchalar yordamida kichik uchburchak chizing: birinchi qatorda `*`, ikkinchisida `**`, uchinchisida `***`."
 },
 {
  "id": "cp-variables-arithmetic",
  "module": "pf-basics",
  "title": "O'zgaruvchilar va arifmetik amallar",
  "summary": "Kompyuter qiymatlarni qanday eslab qoladi? O'zgaruvchi nima ekanini, unga qanday qiymat berishni va qo'shish, ayirish, ko'paytirish, bo'lish hamda qoldiqni topishni o'rganasiz.",
  "objectives": [
   "O'zgaruvchi yaratish va unga qiymat berish",
   "Butun son (int) va kasr son (float/double) farqini bilish",
   "+, -, *, /, // va % amallaridan foydalanish",
   "Natijani ekranga chiqarish"
  ],
  "tags": [
   "boshlang'ich",
   "o'zgaruvchi",
   "arifmetika",
   "python"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=EfhEdVMCapo",
  "resources": [
   {
    "title": "OnlineGDB — onlayn muharrir",
    "url": "https://www.onlinegdb.com/"
   }
  ],
  "references": [
   {
    "title": "Python Tutorial — Numbers",
    "url": "https://docs.python.org/3/tutorial/introduction.html#numbers"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Python'da `x = 5` dan keyin `x = x + 3` bajarilsa, x nimaga teng bo'ladi?",
     "options": [
      "5",
      "3",
      "8",
      "53"
     ],
     "correctIndex": 2,
     "explanation": "Avval o'ng tomon hisoblanadi: 5 + 3 = 8. Keyin bu natija x ga yoziladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`17 % 5` ning natijasi nima?",
     "options": [
      "3",
      "2",
      "3.4",
      "12"
     ],
     "correctIndex": 1,
     "explanation": "`%` — bo'lishdagi qoldiq. 17 = 5 · 3 + 2, demak qoldiq 2."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Python'da `print(7 / 2)` nima chiqaradi?",
     "options": [
      "3",
      "3.5",
      "4",
      "1"
     ],
     "correctIndex": 1,
     "explanation": "Oddiy bo'lish `/` kasr natija beradi: 3.5. Butun qismi kerak bo'lsa — `7 // 2`, ya'ni 3."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Dasturlashda `=` belgisi \"chap tomondagi o'zgaruvchiga qiymat yoz\" degan ma'noni bildiradi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. `=` — tayinlash. Tenglikni tekshirish uchun esa `==` ishlatiladi, uni keyingi darslarda ko'ramiz."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Python'da `7 // 2` ning natijasini yozing.",
     "acceptedAnswers": [
      "3"
     ],
     "explanation": "`//` — butun bo'lish: 7 ni 2 ga bo'lsak 3.5 chiqadi, kasr qismi tashlanadi va 3 qoladi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "`1234 % 10` ning natijasi nima?",
     "options": [
      "123",
      "1",
      "4",
      "234"
     ],
     "correctIndex": 2,
     "explanation": "`% 10` sonning oxirgi raqamini beradi: 1234 % 10 = 4."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "`1234 // 10` ning natijasi nima?",
     "options": [
      "1234",
      "123",
      "4",
      "123.4"
     ],
     "correctIndex": 1,
     "explanation": "`// 10` oxirgi raqamni olib tashlaydi: 1234 // 10 = 123."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(2 + 3 * 4)",
     "options": [
      "24",
      "14",
      "20",
      "9"
     ],
     "correctIndex": 1,
     "explanation": "Avval ko'paytirish bajariladi: 3 * 4 = 12, keyin 2 + 12 = 14."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(6 / 2)",
     "options": [
      "3",
      "2.0",
      "6/2",
      "3.0"
     ],
     "correctIndex": 3,
     "explanation": "`/` har doim kasr son beradi, hatto bo'linma butun chiqsa ham: 3.0."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "O'zgaruvchi uchun qaysi nom to'g'ri?",
     "options": [
      "`mening-yoshim`",
      "`mening yoshim`",
      "`mening_yoshim`",
      "`1son`"
     ],
     "correctIndex": 2,
     "explanation": "Nomda bo'sh joy va chiziqcha bo'lmaydi, nom raqam bilan boshlanmaydi. Pastki chiziq `_` mumkin."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na, b = 3, 7\na, b = b, a\nprint(a, b)",
     "options": [
      "7 7",
      "7 3",
      "3 7",
      "3 3"
     ],
     "correctIndex": 1,
     "explanation": "Ikkinchi qator qiymatlarni almashtiradi: a = 7, b = 3."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nball = 10\nball += 5\nball -= 3\nprint(ball)",
     "options": [
      "15",
      "12",
      "10",
      "18"
     ],
     "correctIndex": 1,
     "explanation": "10 + 5 = 15, keyin 15 - 3 = 12."
    },
    {
     "id": "q13",
     "type": "true_false",
     "prompt": "`type(\"5\")` natijasi bu qiymat butun son (`int`) ekanini ko'rsatadi.",
     "correctIndex": 1,
     "explanation": "Qo'shtirnoq ichidagi 5 son emas, matn: turi `str`."
    },
    {
     "id": "q14",
     "type": "short_answer",
     "prompt": "`2 ** 5` ning natijasini yozing.",
     "acceptedAnswers": [
      "32"
     ],
     "explanation": "`**` darajaga ko'taradi: 2 · 2 · 2 · 2 · 2 = 32."
    }
   ]
  },
  "content": "## O'zgaruvchi nima?\n\nO'zgaruvchini **ustiga yorliq yopishtirilgan quti** deb tasavvur qiling:\n\n- yorliq — o'zgaruvchining **nomi** (masalan, `yosh`);\n- quti ichidagi narsa — uning **qiymati** (masalan, `15`).\n\nKompyuter qiymatni xotirasida saqlaydi, biz esa unga nom orqali murojaat qilamiz.\n\n```python\nyosh = 15\nism = \"Ali\"\nprint(ism)\nprint(yosh)\n```\n\n## Qiymatni o'zgartirish\n\nO'zgaruvchi shuning uchun ham \"o'zgaruvchi\" deyiladi: uning qiymatini keyin almashtirish mumkin.\n\n```python\nball = 10\nball = 25        # endi ball 25 ga teng, eski 10 o'chib ketdi\nball = ball + 5  # endi 30\nprint(ball)      # 30\n```\n\n**Muhim:** `ball = ball + 5` matematik tenglama emas. U \"ball ning hozirgi qiymatiga 5 ni qo'sh va natijani yana ball ga yoz\" degani. Kompyuter avval **o'ng tomonni** hisoblaydi, keyin natijani **chap tomondagi** o'zgaruvchiga yozadi.\n\n### Qisqa yozuv: +=, -= va boshqalar\n\nO'zgaruvchining o'zini o'zgartirish uchun qisqa yozuv bor:\n\n```python\nball = 10\nball += 5    # ball = ball + 5  → 15\nball -= 3    # ball = ball - 3  → 12\nball *= 2    # ball = ball * 2  → 24\nball //= 5   # ball = ball // 5 → 4\nball %= 3    # ball = ball % 3  → 1\n```\n\n### Bir qatorda bir nechta qiymat\n\nPython'da bir qatorda bir nechta o'zgaruvchiga qiymat berish mumkin:\n\n```python\na, b = 3, 7\na, b = b, a      # qiymatlarni almashtirish\nprint(a, b)      # 7 3\n```\n\n## Ikki xil son\n\n| Turi | Misol | Python'dagi nomi |\n| --- | --- | --- |\n| Butun son | 5, -12, 0, 2026 | `int` |\n| Kasr son | 3.14, -0.5, 2.0 | `float` |\n\nPython qiymatga qarab turini o'zi aniqlaydi: `x = 5` — butun son, `x = 2.5` — kasr son.\n\nKasr sonlarda **nuqta** ishlatiladi: `3.14` (vergul emas!).\n\n## Matn va mantiqiy qiymat\n\nSonlardan tashqari yana ikki muhim tur bor:\n\n| Turi | Misol | Python'dagi nomi |\n| --- | --- | --- |\n| Matn (satr) | `\"salom\"`, `\"5\"` | `str` |\n| Mantiqiy qiymat | `True`, `False` | `bool` |\n\nMatn doim qo'shtirnoq ichida yoziladi. Qiymatning turini `type()` funksiyasi aytadi:\n\n```python\nprint(type(42))       # <class 'int'>\nprint(type(3.14))     # <class 'float'>\nprint(type(\"salom\"))  # <class 'str'>\nprint(type(True))     # <class 'bool'>\n```\n\n## Arifmetik amallar\n\n| Amal | Belgi | Misol | Natija |\n| --- | --- | --- | --- |\n| Qo'shish | `+` | `7 + 2` | 9 |\n| Ayirish | `-` | `7 - 2` | 5 |\n| Ko'paytirish | `*` | `7 * 2` | 14 |\n| Bo'lish | `/` | `7 / 2` | 3.5 |\n| Butun bo'lish | `//` | `7 // 2` | 3 |\n| Qoldiq | `%` | `7 % 2` | 1 |\n| Darajaga ko'tarish | `**` | `2 ** 10` | 1024 |\n\n### Bo'lishga alohida e'tibor\n\n```python\nprint(7 / 2)    # 3.5 — oddiy bo'lish\nprint(7 // 2)   # 3   — butun qismi\nprint(7 % 2)    # 1   — qoldiq\n```\n\nDiqqat: `/` har doim kasr natija beradi, hatto bo'linma butun chiqsa ham: `print(6 / 2)` → `3.0`. Butun natija kerak bo'lsa, `//` ishlating.\n\n### Qoldiq (%) nimaga kerak?\n\nQoldiq juda foydali amal. Masalan:\n\n- `son % 2` — son juft bo'lsa 0, toq bo'lsa 1 chiqadi;\n- `son % 10` — sonning **oxirgi raqami**: `1234 % 10` → `4`;\n- `son // 10` — oxirgi raqamni olib tashlaydi: `1234 // 10` → `123`.\n\n## Amallar tartibi\n\nXuddi matematikadagidek, amallar shu tartibda bajariladi:\n\n1. Qavs ichidagisi `( )`.\n2. Darajaga ko'tarish `**`.\n3. Ko'paytirish va bo'lishning hamma turlari: `*`, `/`, `//`, `%`.\n4. Qo'shish va ayirish: `+`, `-`.\n\n```python\nprint(2 + 3 * 4)     # 14\nprint((2 + 3) * 4)   # 20\n```\n\n## To'liq misol: to'g'ri to'rtburchak\n\n```python\na = 5\nb = 3\nyuza = a * b\nperimetr = 2 * (a + b)\nprint(yuza)       # 15\nprint(perimetr)   # 16\n```\n\n## O'zgaruvchiga nom berish qoidalari\n\n- Nom harf yoki `_` bilan boshlanadi: `yosh`, `son1`, `_x` — to'g'ri; `1son` — xato.\n- Bo'sh joy va chiziqcha bo'lmaydi: `mening yoshim` va `mening-yoshim` — xato, `mening_yoshim` — to'g'ri.\n- `if`, `for`, `while` kabi kalit so'zlarni nom qilib bo'lmaydi.\n- Katta-kichik harf farqlanadi: `Yosh` va `yosh` — ikki xil o'zgaruvchi.\n- Ma'noli nom tanlang: `x` dan ko'ra `narx` tushunarliroq.\n\n## input() har doim matn qaytaradi\n\nFoydalanuvchi `5` ni kiritsa, `input()` bizga son emas, `\"5\"` degan **matn** beradi. Matnlarni `+` bilan qo'shsak, ular shunchaki yopishadi:\n\n```python\nprint(\"5\" + \"3\")              # 53\nprint(int(\"5\") + int(\"3\"))    # 8\n```\n\nTurni almashtiruvchi funksiyalar:\n\n- `int()` — butun songa aylantiradi: `int(\"5\")` → `5`;\n- `float()` — kasr songa: `float(\"2.5\")` → `2.5`;\n- `str()` — matnga: `str(42)` → `\"42\"`.\n\n### To'liq misol: do'kondagi xarid\n\n> Bitta daftarning narxi va olinadigan daftarlar soni berilgan. Jami narxni chiqaring.\n\n```python\nnarx = int(input())   # 1200\nsoni = int(input())   # 3\njami = narx * soni\nprint(jami)           # 3600\n```\n\n## Olimpiada uchun uchta maslahat\n\n1. **Python'da butun sonlar chegarasiz.** `print(2 ** 100)` to'liq javobni chiqaradi: `1267650600228229401496703205376`. Boshqa tillardagidek \"to'lib ketish\" bo'lmaydi.\n2. **Butun javob kerak bo'lsa, `//` yozing.** `6 / 2` → `3.0`, tekshiruvchi tizim esa `3` ni kutishi mumkin.\n3. **Manfiy sonda `//` pastga yaxlitlaydi:** `-7 // 2` → `-4` (`-3` emas).\n\n## Keng tarqalgan xatolar\n\n1. **Kasrda vergul:** `3,5` emas, `3.5` yozing.\n2. **`/` va `//` ni adashtirish:** `7 / 2` → `3.5`, `7 // 2` → `3`. Butun javob kerak bo'lsa, `//` yozing.\n3. **O'zgaruvchini yaratmasdan ishlatish:** `print(narx)` — agar `narx` oldin yaratilmagan bo'lsa, xato chiqadi.\n4. **O'zgaruvchi nomini qo'shtirnoqqa olish:** `print(\"yosh\")` ekranga `yosh` so'zini chiqaradi, qiymatni emas.\n\n## Xulosa\n\n- O'zgaruvchi — nomlangan quti, unda qiymat saqlanadi.\n- `=` — \"qiymat yoz\" degani, matematik tenglik emas.\n- Asosiy amallar: `+ - * /`, butun bo'lish `//` va qoldiq `%`.\n- `% 2` juft-toqni, `% 10` oxirgi raqamni topishga yordam beradi.\n- `input()` matn qaytaradi: songa `int()` yoki `float()` bilan aylantiring.\n",
  "exercises": "1. `a = 20` va `b = 6` uchun yig'indi, ayirma, ko'paytma, bo'linma, butun bo'linma va qoldiqni ekranga chiqaring.\n2. Kvadratning tomoni 7 ga teng. Uning yuzasi va perimetrini hisoblang.\n3. `n = 4729` sonining oxirgi raqamini va oxirgi raqamsiz qismini chiqaring (javob: 9 va 472).\n4. 125 daqiqa necha soat va necha daqiqa bo'ladi? `//` va `%` yordamida hisoblang (javob: 2 soat 5 daqiqa).\n5. `x = 8` va `y = 3` qiymatlarini uchinchi o'zgaruvchisiz, bitta qatorda almashtiring va natijani chiqaring (javob: `3 8`).\n6. `ball = 50` dan boshlang. `+=`, `-=`, `*=` yordamida unga 30 qo'shing, 20 ayiring va 2 ga ko'paytiring (javob: 120).\n7. To'g'ri to'rtburchakning tomonlari 12 va 9. Yuzasi va perimetrini chiqaring (javob: 108 va 42).\n8. `type()` yordamida `7`, `7.0`, `\"7\"` va `True` qiymatlarining turini aniqlang.\n9. 3672 soniya necha soat, necha daqiqa va necha soniya? `//` va `%` dan foydalaning (javob: 1 soat 1 daqiqa 12 soniya).\n10. Uch xonali `n = 582` sonining raqamlari yig'indisini toping (javob: 15).\n11. 50 ta konfet 8 ta bolaga teng bo'lindi. Har biriga nechtadan tegadi va nechta ortadi (javob: 6 tadan, 2 ta ortadi)?\n12. Avval javobni o'zingiz ayting, keyin tekshiring: `10 - 2 * 3`, `(10 - 2) * 3`, `2 ** 3 + 1`, `17 // 5 * 5`."
 },
 {
  "id": "cp-input-output",
  "module": "pf-basics",
  "title": "Kiritish va chiqarish (Input / Output)",
  "summary": "Dastur foydalanuvchidan ma'lumot olishni o'rganadi. Python'da input() va print() bilan sonlar va matnlarni o'qish, bir qatorda bir nechta son kiritish va natijani chiroyli chiqarishni o'rganasiz.",
  "objectives": [
   "Klaviaturadan son va matn o'qish",
   "Bir qatorda berilgan bir nechta sonni o'qish",
   "Python'da input() matn qaytarishini tushunish va int() bilan songa aylantirish",
   "Natijani bo'sh joy yoki yangi qator bilan chiqarish"
  ],
  "tags": [
   "boshlang'ich",
   "input",
   "output",
   "python"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 2,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=KhqWLa-m-hY",
  "resources": [
   {
    "title": "OnlineGDB — onlayn muharrir (pastdagi oynaga kirish ma'lumotini yozish mumkin)",
    "url": "https://www.onlinegdb.com/"
   }
  ],
  "references": [
   {
    "title": "Python Docs — input()",
    "url": "https://docs.python.org/3/library/functions.html#input"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Python'da `x = input()` dan keyin foydalanuvchi `5` kiritsa, x ning turi qanday bo'ladi?",
     "options": [
      "int (son)",
      "str (matn)",
      "float (kasr)",
      "bool"
     ],
     "correctIndex": 1,
     "explanation": "`input()` har doim matn qaytaradi. Son kerak bo'lsa, `int(input())` deb yozish kerak."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Python'da bir qatorda berilgan ikki sonni (`3 4`) o'qishning to'g'ri usuli qaysi?",
     "options": [
      "a, b = input()",
      "a, b = int(input())",
      "a, b = map(int, input().split())",
      "a = b = input()"
     ],
     "correctIndex": 2,
     "explanation": "`input().split()` qatorni bo'sh joy bo'yicha bo'laklarga ajratadi, `map(int, ...)` esa har bir bo'lakni songa aylantiradi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "`a, b = 3, 4` bo'lsa, `print(a, b)` nima chiqaradi?",
     "options": [
      "34",
      "3 4",
      "3, 4",
      "7"
     ],
     "correctIndex": 1,
     "explanation": "`print` vergul bilan ajratilgan qiymatlar orasiga avtomatik bo'sh joy qo'yadi: `3 4`."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Ikki son ikki alohida qatorda berilgan bo'lsa, ularni `a = int(input())` va `b = int(input())` bilan o'qish mumkin.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Har bir `input()` bitta qatorni o'qiydi. Sonlar bitta qatorda bo'lsa esa `split()` kerak bo'ladi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Python'da `print(\"2\" + \"3\")` nima chiqaradi?",
     "acceptedAnswers": [
      "23"
     ],
     "explanation": "Ikkala qiymat ham matn. Matnlarni `+` bilan qo'shish ularni yonma-yon yopishtiradi: \"23\"."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Foydalanuvchi avval 2, keyingi qatorda 3 kiritdi. Kod nima chiqaradi?\n\na = input()\nb = input()\nprint(a + b)",
     "options": [
      "5",
      "23",
      "2 3",
      "Xato beradi"
     ],
     "correctIndex": 1,
     "explanation": "`input()` matn qaytaradi. `\"2\" + \"3\"` matnlarni yopishtiradi: 23."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bitta qatorda `6 7` kiritildi. Kod nima chiqaradi?\n\na, b = map(int, input().split())\nprint(a * b)",
     "options": [
      "67",
      "42",
      "6 7",
      "13"
     ],
     "correctIndex": 1,
     "explanation": "`map(int, ...)` ikkala bo'lakni songa aylantiradi, keyin 6 · 7 = 42."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Kasr son o'qish uchun qaysi yozuv to'g'ri?",
     "options": [
      "`float(input())`",
      "`str(input())`",
      "`int(input())`",
      "`input()`"
     ],
     "correctIndex": 0,
     "explanation": "Kasr son uchun matn `float()` bilan aylantiriladi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nprint(3, 4, sep=\"\")",
     "options": [
      "3, 4",
      "3 4",
      "34",
      "7"
     ],
     "correctIndex": 2,
     "explanation": "`sep=\"\"` qiymatlar orasidagi bo'sh joyni olib tashlaydi."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Bitta qatorda uchta son berilgan. Qaysi yozuv ularni to'g'ri o'qiydi?",
     "options": [
      "`a, b, c = map(int, input().split())`",
      "`a, b = map(int, input().split())`",
      "`a = int(input())`",
      "`a, b, c = int(input())`"
     ],
     "correctIndex": 0,
     "explanation": "Uchta son uchun chap tomonda uchta o'zgaruvchi kerak, qator esa `split()` bilan bo'linadi."
    },
    {
     "id": "q11",
     "type": "true_false",
     "prompt": "Bitta `input()` bir nechta qatorni birdaniga o'qiydi.",
     "correctIndex": 1,
     "explanation": "Har bir `input()` faqat bitta qatorni o'qiydi."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "`n = 5` bo'lsa, `print(n, n * n)` nima chiqaradi? (bo'sh joy bilan yozing)",
     "acceptedAnswers": [
      "5 25"
     ],
     "explanation": "Vergul qiymatlar orasiga bo'sh joy qo'yadi: 5 25."
    }
   ]
  },
  "content": "## Nega kiritish kerak?\n\nOldingi darsda qiymatlarni kodning ichiga o'zimiz yozdik: `a = 5`. Lekin haqiqiy dasturlar ma'lumotni **tashqaridan** oladi. Kalkulyator siz kiritgan sonlarni qo'shadi, o'yin siz bosgan tugmaga javob beradi.\n\n- **Kiritish (input)** — dasturga ma'lumot berish.\n- **Chiqarish (output)** — dastur natijasini ko'rsatish.\n\nOlimpiada masalalarining hammasi shu sxema bo'yicha ishlaydi: **ma'lumotni o'qi → hisobla → javobni chiqar.**\n\n## Kiritish: input()\n\n```python\nism = input()\nprint(\"Salom,\", ism)\n```\n\nDastur ishga tushganda kutib turadi. Siz `Aziz` deb yozib Enter bossangiz, ekranda `Salom, Aziz` chiqadi.\n\n`print` ichida vergul bilan ajratilgan qiymatlar orasiga avtomatik bo'sh joy qo'yiladi.\n\n### Diqqat: input() har doim matn qaytaradi!\n\n```python\na = input()      # foydalanuvchi 2 kiritdi\nb = input()      # foydalanuvchi 3 kiritdi\nprint(a + b)     # 23 — 5 emas!\n```\n\nNega 23? Chunki `a` va `b` — sonlar emas, `\"2\"` va `\"3\"` degan **matnlar**. Matnlarni `+` bilan qo'shish ularni yopishtiradi.\n\nTo'g'risi — `int()` bilan songa aylantirish:\n\n```python\na = int(input())\nb = int(input())\nprint(a + b)     # 5\n```\n\nKasr son kerak bo'lsa — `float(input())`.\n\n### Bir qatorda bir nechta son\n\nKo'pincha sonlar bitta qatorda, bo'sh joy bilan beriladi: `3 4`. Buning uchun:\n\n```python\na, b = map(int, input().split())\nprint(a + b)\n```\n\nBu qatorni bo'laklab tushunamiz:\n\n1. `input()` — butun qatorni o'qiydi: `\"3 4\"`.\n2. `.split()` — bo'sh joy bo'yicha ajratadi: `[\"3\", \"4\"]`.\n3. `map(int, ...)` — har bir bo'lakni songa aylantiradi: `3` va `4`.\n4. `a, b = ...` — birinchisini `a` ga, ikkinchisini `b` ga yozadi.\n\nUchta son bo'lsa: `a, b, c = map(int, input().split())`.\n\n### Bitta qatormi yoki alohida qatorlarmi?\n\nHar bir `input()` **bitta qatorni** o'qiydi. Shuning uchun kirish ma'lumoti qanday joylashganiga qarang:\n\n```python\n# Sonlar bitta qatorda: 3 4\na, b = map(int, input().split())\n\n# Sonlar alohida qatorlarda:\n# 3\n# 4\na = int(input())\nb = int(input())\n```\n\n## Chiroyli chiqarish\n\nKo'pincha javoblarni bo'sh joy bilan yoki alohida qatorlarda chiqarish kerak.\n\n```python\na, b = 3, 4\nprint(a, b)          # 3 4\nprint(a + b, a * b)  # 7 12\nprint(a)\nprint(b)             # har biri alohida qatorda\n```\n\nAgar sonlar orasiga bo'sh joy kerak bo'lmasa, `sep` parametridan foydalanish mumkin: `print(3, 4, sep=\"\")` → `34`. Lekin olimpiada masalalarida odatda sonlar bo'sh joy bilan chiqariladi.\n\n## Ikki to'liq misol\n\n> Bitta qatorda ikki son berilgan. Ularning ko'paytmasini chiqaring.\n\n```python\na, b = map(int, input().split())   # kirish: 6 7\nprint(a * b)                       # 42\n```\n\n> Bitta son `n` berilgan. Bitta qatorda `n`, uning ikki baravari va kvadratini chiqaring.\n\n```python\nn = int(input())          # kirish: 5\nprint(n, 2 * n, n * n)    # 5 10 25\n```\n\nHar bir masala uch qadam: **o'qi → hisobla → chiqar**.\n\n## Kirishni qanday sinash kerak?\n\nKod ostidagi **Ishga tushirish** tugmasini bosing. Dastur `input()` ga yetganda pastda maydon ochiladi: kirish ma'lumotini yozib, **Kiritish** tugmasini bosing. Dastur bir necha marta `input()` chaqirsa, maydon har safar yana ochiladi.\n\n## Keng tarqalgan xatolar\n\n1. **Python'da `int()` ni unutish** — sonlar matn bo'lib qoladi.\n2. **Bir qatordagi sonlarni alohida `input()` bilan o'qish.** `a = int(input())` butun qatorni (`\"3 4\"`) o'qiydi va `ValueError` xatosini beradi, chunki `int()` bo'sh joyli matnni songa aylantira olmaydi. `split()` dan foydalaning.\n3. **Kirish formatiga qaramaslik:** sonlar alohida qatorlarda bo'lsa `split()` kerak emas, bitta qatorda bo'lsa — kerak.\n4. **Ortiqcha matn chiqarish.** Olimpiadada `print(\"Javob:\", s)` deb yozmang, faqat `print(s)`. Tekshiruvchi tizim ortiqcha so'zni xato deb hisoblaydi. Bu haqda keyingi darsda batafsil gaplashamiz.\n\n## Xulosa\n\n- Python: `int(input())` — bitta son; `map(int, input().split())` — bir qatordagi bir nechta son.\n- Har bir `input()` bitta qatorni o'qiydi — kirish formatiga qarab o'qish usulini tanlang.\n- Chiqarishda sonlar orasiga bo'sh joy yoki yangi qator qo'yishni unutmang.\n",
  "exercises": "1. Foydalanuvchining ismini o'qib, `Salom, <ism>!` deb chiqaring.\n2. Bitta qatorda ikki son berilgan. Bitta qatorda avval ularning yig'indisini, keyin ayirmasini chiqaring. Kirish: `9 4` → Chiqish: `13 5`.\n3. Bitta qatorda uchta son berilgan. Ularning yig'indisini chiqaring. Kirish: `1 2 3` → Chiqish: `6`.\n4. Bitta son `n` berilgan. Bitta qatorda bo'sh joy bilan `n`, `n + 1` va `n` ning kubini chiqaring. Kirish: `3` → Chiqish: `3 4 27`.\n5. Ikki son ikki alohida qatorda berilgan. Ularning yig'indisini chiqaring. Kirish: `12` va `30` → Chiqish: `42`.\n6. Kvadratning tomoni berilgan. Bitta qatorda perimetri va yuzasini chiqaring. Kirish: `5` → Chiqish: `20 25`.\n7. Kasr son berilgan. Uning ikki baravarini chiqaring. Kirish: `2.5` → Chiqish: `5.0`.\n8. Foydalanuvchining ismi va yoshini ikki alohida qatorda o'qib, `<ism> <yosh>` ko'rinishida bitta qatorda chiqaring. Kirish: `Laylo` va `15` → Chiqish: `Laylo 15`.\n9. Daqiqalar soni berilgan. Bitta qatorda soat va daqiqani chiqaring. Kirish: `130` → Chiqish: `2 10`.\n10. Bitta qatorda ikki son berilgan. Birinchi qatorda ularning bo'linmasining butun qismini, ikkinchisida qoldiqni chiqaring. Kirish: `17 5` → Chiqish: `3` va `2`."
 },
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
  "tags": [
   "boshlang'ich",
   "a+b",
   "online judge",
   "olimpiada"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 3,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=2RIlgFkub-E",
  "resources": [
   {
    "title": "Timus Online Judge — 1000. A+B Problem",
    "url": "https://acm.timus.ru/problem.aspx?space=1&num=1000"
   },
   {
    "title": "AtCoder — Practice contest (Welcome to AtCoder)",
    "url": "https://atcoder.jp/contests/practice/tasks/practice_1"
   }
  ],
  "references": [
   {
    "title": "Codeforces — platforma haqida",
    "url": "https://codeforces.com/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Tekshiruvchi tizim \"Accepted\" (AC) desa, bu nimani bildiradi?",
     "options": [
      "Kod kompilyatsiya bo'lmadi",
      "Yechim barcha testlardan to'g'ri o'tdi",
      "Javob noto'g'ri",
      "Vaqt yetmadi"
     ],
     "correctIndex": 1,
     "explanation": "Accepted — eng yaxshi natija: dastur barcha testlarda to'g'ri javob berdi va vaqt chegarasiga sig'di."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Masala ikki sonning yig'indisini so'raydi. Qaysi Python yechimi \"Wrong Answer\" olishi mumkin?",
     "options": [
      "print(a + b)",
      "print(\"Javob:\", a + b)",
      "print(b + a)",
      "print(sum([a, b]))"
     ],
     "correctIndex": 1,
     "explanation": "Tizim chiqishni misoldagi javob bilan solishtiradi. \"Javob:\" degan ortiqcha so'z tufayli chiqish mos kelmaydi va Wrong Answer bo'ladi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "\"Compilation Error\" odatda nima sababdan chiqadi?",
     "options": [
      "Javob noto'g'ri",
      "Kodda sintaksis xatosi bor (masalan, qavs yopilmagan)",
      "Dastur juda sekin",
      "Internet uzildi"
     ],
     "correctIndex": 1,
     "explanation": "Tizim kodni tushuna olmasa — masalan, qavs yoki qo'shtirnoq yopilmagan bo'lsa — dastur umuman ishga tushmaydi."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Misoldagi testdan o'tgan yechim har doim Accepted oladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Tizimda yashirin testlar ko'p. Misoldan o'tish yaxshi belgi, lekin kafolat emas."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Vaqt chegarasidan oshib ketgan yechimga beriladigan natijaning qisqartmasini yozing (3 harf).",
     "acceptedAnswers": [
      "TLE",
      "Time Limit Exceeded"
     ],
     "explanation": "TLE — Time Limit Exceeded: dastur belgilangan vaqtdan (masalan, 1 soniyadan) uzoq ishladi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Masalaning qaysi qismi dasturga nima va qanday shaklda berilishini aytadi?",
     "options": [
      "Vaqt chegarasi",
      "Chiqish ma'lumotlari",
      "Masala nomi",
      "Kirish ma'lumotlari"
     ],
     "correctIndex": 3,
     "explanation": "\"Kirish ma'lumotlari\" qismida nima berilishi va uning joylashuvi yoziladi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Dastur ishlash paytida 0 ga bo'lib, to'xtab qoldi. Qaysi natija chiqadi?",
     "options": [
      "Compilation Error (CE)",
      "Time Limit Exceeded (TLE)",
      "Accepted (AC)",
      "Runtime Error (RE)"
     ],
     "correctIndex": 3,
     "explanation": "Ishlash paytidagi xato Runtime Error deyiladi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Cheklov `1 ≤ A, B ≤ 1000` nimani bildiradi?",
     "options": [
      "Masalada 1000 ta test bor",
      "A va B ning har biri 1 dan 1000 gacha bo'ladi",
      "Javob 1000 dan oshmaydi",
      "Dastur 1000 soniya ishlaydi"
     ],
     "correctIndex": 1,
     "explanation": "Cheklovlar kirishdagi sonlar qaysi oraliqda bo'lishini aytadi. Javob esa 2000 gacha bo'lishi mumkin."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "`input(\"Sonni kiriting: \")` deb yozilgan so'rov matni tekshiruvchi tizimda Wrong Answer'ga sabab bo'lishi mumkin.",
     "correctIndex": 0,
     "explanation": "So'rov matni ham ekranga chiqadi va javobga qo'shilib ketadi. `input()` ichiga matn yozmang."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Bitta qatorda `100 250` kiritildi. Kod nima chiqaradi?\n\na, b = map(int, input().split())\nprint(a + b)",
     "options": [
      "100 250",
      "Xato beradi",
      "350",
      "100250"
     ],
     "correctIndex": 2,
     "explanation": "Ikkala bo'lak songa aylanadi va qo'shiladi: 100 + 250 = 350."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "`a = int(input())` qatoriga `3 4` kiritilsa nima bo'ladi?",
     "options": [
      "a = 3 bo'ladi",
      "Xato chiqadi",
      "a = 34 bo'ladi",
      "a = 7 bo'ladi"
     ],
     "correctIndex": 1,
     "explanation": "`input()` butun qatorni o'qiydi, `int(\"3 4\")` esa ValueError beradi. `split()` kerak."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Javobi noto'g'ri yechimga beriladigan natijaning qisqartmasini yozing (2 harf).",
     "acceptedAnswers": [
      "WA",
      "Wrong Answer"
     ],
     "explanation": "WA: Wrong Answer, ya'ni qaysidir testda javob noto'g'ri."
    }
   ]
  },
  "content": "## Olimpiada masalasi qanday ko'rinadi?\n\nHar qanday masala deyarli bir xil qismlardan iborat. Keling, eng mashhur birinchi masalani ko'ramiz.\n\n> **A + B masalasi**\n>\n> Ikki butun son A va B berilgan. Ularning yig'indisini toping.\n>\n> **Kirish ma'lumotlari:** bitta qatorda bo'sh joy bilan ajratilgan ikki butun son A va B (1 ≤ A, B ≤ 1000).\n>\n> **Chiqish ma'lumotlari:** bitta son — A + B.\n>\n> | Kirish | Chiqish |\n> | --- | --- |\n> | `3 4` | `7` |\n\nQismlarni ajratamiz:\n\n1. **Shart** — nima qilish kerakligi.\n2. **Kirish ma'lumotlari (Input)** — dasturga nima va qanday shaklda berilishi. Bu yerda — bitta qatorda ikki son.\n3. **Chiqish ma'lumotlari (Output)** — dastur aynan nima chiqarishi kerakligi.\n4. **Cheklovlar** — sonlar qanchalik katta bo'lishi mumkinligi: `1 ≤ A, B ≤ 1000`.\n5. **Misollar** — bitta-ikkita tayyor kirish va to'g'ri chiqish.\n\nKo'p platformalarda yana ikki cheklov yoziladi: **vaqt chegarasi** (masalan, 1 soniya) va **xotira chegarasi** (masalan, 256 MB). Boshlang'ich masalalarda ular deyarli muammo tug'dirmaydi.\n\n## Yechim: 4 qadam\n\n1. **O'qish:** ikki sonni o'qiymiz.\n2. **Hisoblash:** ularni qo'shamiz.\n3. **Chiqarish:** natijani chiqaramiz.\n4. **Tekshirish:** misoldagi `3 4` ni kiritib, `7` chiqishini ko'ramiz.\n\n```python\na, b = map(int, input().split())\nprint(a + b)\n```\n\nHammasi shu! Birinchi olimpiada masalangiz yechildi.\n\n### Nega `int(input())` emas?\n\nIkkala son **bitta qatorda** berilgan, shuning uchun `int(input())` ishlamaydi: `input()` butun qatorni, ya'ni `\"3 4\"` degan matnni o'qiydi va uni bitta songa aylantirib bo'lmaydi. Shuning uchun qatorni bo'laklaymiz:\n\n1. `input()` → `\"3 4\"` (bitta matn);\n2. `.split()` → `[\"3\", \"4\"]` (ikki matn, hali son emas);\n3. `map(int, ...)` → har biriga `int` qo'llanadi: `3` va `4`;\n4. `a, b = ...` → `a = 3`, `b = 4`.\n\nPython'da butun sonlar chegarasiz, shuning uchun cheklov `10⁹` yoki undan katta bo'lsa ham `a + b` to'g'ri hisoblanadi.\n\n## Tekshiruvchi tizim (Online Judge) qanday ishlaydi?\n\nCodeforces, AtCoder, Timus kabi saytlarda yechimingizni odam emas, **avtomatik tizim** tekshiradi:\n\n1. Siz kodni yuborasiz (**Submit**).\n2. Tizim uni o'z serverida ishga tushiradi.\n3. Dasturga ko'plab **yashirin testlar** beriladi — misoldagidan tashqari o'nlab yoki yuzlab boshqa kirishlar.\n4. Har bir testda dastur chiqarganini to'g'ri javob bilan **harfma-harf** solishtiradi.\n5. Natija (verdikt) chiqaradi.\n\n### Natijalar nimani anglatadi?\n\n| Natija | Qisqartma | Ma'nosi | Nima qilish kerak |\n| --- | --- | --- | --- |\n| Accepted | AC | Barcha testlar to'g'ri | Tabriklaymiz! |\n| Wrong Answer | WA | Qaysidir testda javob noto'g'ri | Mantiqni va chiqish formatini tekshiring |\n| Compilation Error | CE | Kodda sintaksis xatosi bor | Qavslar va qo'shtirnoqlarni, tanlangan tilni tekshiring |\n| Runtime Error | RE | Dastur ishlash paytida \"yiqildi\" | Masalan, 0 ga bo'lish yoki noto'g'ri o'qish |\n| Time Limit Exceeded | TLE | Dastur juda sekin ishladi | Tezroq usul kerak (keyingi mavzularda) |\n\n## Chiqish formati — eng ko'p xato qilinadigan joy\n\nTizim chiqishni **so'zma-so'z** solishtiradi. Shuning uchun:\n\n- ❌ `print(\"Javob:\", a + b)` → ekranda `Javob: 7`, tizim `7` ni kutyapti → **WA**.\n- ❌ `print(\"Yig'indini kiriting:\")` kabi so'rov matnlari ham kerak emas. `input()` ichiga ham matn yozmang.\n- ✅ Faqat talab qilingan narsani chiqaring: `7`.\n\nOdatda qator oxiridagi ortiqcha bo'sh joy yoki oxirgi yangi qator muammo tug'dirmaydi, lekin ortiqcha **so'zlar** albatta xato hisoblanadi.\n\n## Kirish formatiga e'tibor\n\nBir xil masala kirish ma'lumotini har xil berishi mumkin:\n\n- `3 4` — bitta qatorda;\n- `3` va `4` — ikki alohida qatorda.\n\nHar bir `input()` bitta qatorni o'qigani uchun bu farq muhim:\n\n```python\n# Bitta qatorda bo'lsa:\na, b = map(int, input().split())\n\n# Alohida qatorlarda bo'lsa:\na = int(input())\nb = int(input())\n```\n\nShuning uchun masaladagi **\"Kirish ma'lumotlari\"** qismini doim diqqat bilan o'qing.\n\n## Birinchi yuborish: amaliyot\n\n1. **Timus 1000 \"A+B Problem\"** — bitta qatorda ikki son, javob — yig'indi. Havolasi pastda, \"Manbalar\" bo'limida. Kodni yuborish uchun saytdan ro'yxatdan o'tish kerak bo'ladi.\n2. **AtCoder \"Welcome to AtCoder\"** — biroz murakkabroq: uch son va bitta so'z o'qib, sonlar yig'indisi va so'zni chiqarish kerak. Kirish formatini diqqat bilan o'qing!\n\n**Yuborishda tilni to'g'ri tanlang.** Submit oynasida til ro'yxatidan **Python 3** ni tanlang. Codeforces'da **PyPy 3** varianti ham bor: u odatda tezroq ishlaydi.\n\nAgar WA olsangiz, xafa bo'lmang: eng tajribali dasturchilar ham har kuni WA oladi. Xatoni topish ham o'rganishning bir qismi.\n\n## Xulosa\n\n- Masala: shart, kirish, chiqish, cheklovlar va misollardan iborat.\n- Yechim sxemasi: **o'qi → hisobla → chiqar → misolda tekshir**.\n- Tizim yashirin testlarda tekshiradi va chiqishni harfma-harf solishtiradi.\n- Faqat talab qilingan javobni chiqaring, ortiqcha so'z yozmang.\n",
  "exercises": "1. A + B masalasini Python'da yozing, `3 4`, `100 250` va `1 1` kirishlarida sinang.\n2. **A − B:** ikki son berilgan, ularning ayirmasini chiqaring. Kirish: `10 3` → Chiqish: `7`.\n3. **A · B va A + B:** ikki son berilgan. Bitta qatorda bo'sh joy bilan avval yig'indini, keyin ko'paytmani chiqaring. Kirish: `2 5` → Chiqish: `7 10`.\n4. Timus 1000 masalasiga yechim yuboring va natijani (verdiktni) yozib qo'ying.\n5. **O'ylab ko'ring:** `print(\"Natija =\", a + b)` deb yozgan do'stingizga nega WA olganini qanday tushuntirasiz?\n6. Ikki son ikki alohida qatorda berilgan. Yig'indisini chiqaring. Kirish: `8` va `15` → Chiqish: `23`.\n7. Uch son bitta qatorda berilgan. Yig'indisini chiqaring. Kirish: `1 10 100` → Chiqish: `111`.\n8. To'g'ri to'rtburchak tomonlari bitta qatorda berilgan. Perimetrini chiqaring. Kirish: `4 6` → Chiqish: `20`.\n9. Yuqoridagi uch yechimning har biri uchun o'zingiz yana 2 tadan test o'ylab toping va tekshiring.\n10. AC, WA, CE, RE va TLE ning har biri nimani bildirishini o'z so'zlaringiz bilan bir gapdan yozing."
 },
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
  "tags": [
   "boshlang'ich",
   "if",
   "else",
   "shart",
   "python"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 4,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=QbtLnFYLa2g",
  "resources": [
   {
    "title": "Codeforces 4A — Watermelon (shart operatori uchun klassik masala)",
    "url": "https://codeforces.com/problemset/problem/4/A"
   }
  ],
  "references": [
   {
    "title": "Python Tutorial — if Statements",
    "url": "https://docs.python.org/3/tutorial/controlflow.html#if-statements"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Ikki qiymat tengligini tekshirish uchun qaysi belgi ishlatiladi?",
     "options": [
      "=",
      "==",
      "===",
      "!="
     ],
     "correctIndex": 1,
     "explanation": "`==` — tenglikni tekshiradi. Bitta `=` esa o'zgaruvchiga qiymat yozadi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`n = 7` bo'lsa, qaysi shart bajariladi (rost bo'ladi)?",
     "options": [
      "n % 2 == 0",
      "n % 2 == 1",
      "n < 5",
      "n == 8"
     ],
     "correctIndex": 1,
     "explanation": "7 ni 2 ga bo'lganda qoldiq 1 chiqadi, demak `n % 2 == 1` — rost. Bu son toq ekanini bildiradi."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Python'da if ichidagi buyruqlar bo'sh joy bilan surib (indent qilib) yozilishi shart.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Python qaysi buyruqlar if ga tegishli ekanini aynan bo'sh joy (odatda 4 ta) orqali aniqlaydi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Quyidagi Python kodi `a = 3, b = 9` da nima chiqaradi?\n\nif a > b:\n    print(a)\nelse:\n    print(b)",
     "options": [
      "3",
      "9",
      "3 va 9",
      "Hech narsa"
     ],
     "correctIndex": 1,
     "explanation": "3 > 9 — yolg'on, shuning uchun else qismi bajariladi va 9 chiqadi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "\"Teng emas\" degan taqqoslash belgisini yozing (2 ta belgi).",
     "acceptedAnswers": [
      "!="
     ],
     "explanation": "`!=` — teng emas. Masalan, `5 != 3` rost, `4 != 4` esa yolg'on."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Qaysi yozuv `x` ga 5 qiymatini beradi?",
     "options": [
      "`x = 5`",
      "`x == 5`",
      "`x >= 5`",
      "`x != 5`"
     ],
     "correctIndex": 0,
     "explanation": "Bitta `=` qiymat yozadi. `==` esa tenglikni tekshiradi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nyosh = 15\nif yosh >= 18:\n    print(\"Katta\")\nprint(\"Tamom\")",
     "options": [
      "Tamom",
      "Hech narsa",
      "Katta va Tamom",
      "Katta"
     ],
     "correctIndex": 0,
     "explanation": "15 >= 18 yolg'on, `if` ichidagi qator o'tkaziladi. `Tamom` surilmagan, u har doim chiqadi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "\"60 va undan yuqori\" sharti qanday yoziladi?",
     "options": [
      "`ball <= 60`",
      "`ball == 60`",
      "`ball >= 60`",
      "`ball > 60`"
     ],
     "correctIndex": 2,
     "explanation": "`>=` katta yoki teng degani, 60 ning o'zi ham kiradi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Qaysi qator to'g'ri yozilgan?",
     "options": [
      "`if (a > b) then`",
      "`if a > b`",
      "`if a = b:`",
      "`if a > b:`"
     ],
     "correctIndex": 3,
     "explanation": "`if` qatori ikki nuqta bilan tugaydi, tenglik esa `==` bilan tekshiriladi."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 8\nif n % 2 == 0:\n    print(\"Juft\")\nelse:\n    print(\"Toq\")",
     "options": [
      "0",
      "Juft",
      "Juft va Toq",
      "Toq"
     ],
     "correctIndex": 1,
     "explanation": "8 % 2 = 0, shart rost, demak `Juft`."
    },
    {
     "id": "q11",
     "type": "true_false",
     "prompt": "`if` va `else` bloklarining ikkalasi ham bir vaqtda bajarilishi mumkin.",
     "correctIndex": 1,
     "explanation": "Ulardan faqat bittasi bajariladi: shart rost bo'lsa `if`, yolg'on bo'lsa `else`."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "`7 != 7` ifodasining qiymatini yozing (True yoki False).",
     "acceptedAnswers": [
      "False",
      "Yolg'on"
     ],
     "explanation": "7 o'ziga teng, demak \"teng emas\" degan shart yolg'on."
    }
   ]
  },
  "content": "## Hayotdagi shartlar\n\nBiz har kuni shart asosida qaror qabul qilamiz:\n\n- **Agar** yomg'ir yog'sa, soyabon olaman, **aks holda** olmayman.\n- **Agar** bahom 5 bo'lsa, xursand bo'laman.\n\nDasturlar ham shunday ishlaydi. Buning uchun **shart operatori** — `if` (\"agar\") va `else` (\"aks holda\") ishlatiladi.\n\n## Taqqoslash amallari\n\nShart — bu **rost** (`True`) yoki **yolg'on** (`False`) bo'ladigan ifoda. U taqqoslash orqali tuziladi:\n\n| Belgi | Ma'nosi | Misol | Natija |\n| --- | --- | --- | --- |\n| `>` | katta | `5 > 3` | rost |\n| `<` | kichik | `5 < 3` | yolg'on |\n| `>=` | katta yoki teng | `5 >= 5` | rost |\n| `<=` | kichik yoki teng | `4 <= 3` | yolg'on |\n| `==` | teng | `4 == 4` | rost |\n| `!=` | teng emas | `4 != 4` | yolg'on |\n\n⚠️ **Eng ko'p uchraydigan xato:** `=` va `==` ni adashtirish.\n\n- `x = 5` — \"x ga 5 ni yoz\";\n- `x == 5` — \"x 5 ga tengmi?\" degan savol.\n\n## if — \"agar\"\n\n```python\nyosh = int(input())\nif yosh >= 18:\n    print(\"Siz kattasiz\")\nprint(\"Dastur tugadi\")\n```\n\nAgar `18` yoki undan katta son kiritilsa, ikkala qator ham chiqadi. Kichik son kiritilsa, faqat `Dastur tugadi` chiqadi.\n\n### Python'da indentatsiya (bo'sh joy)\n\nPython qaysi qatorlar `if` ichida ekanini **bo'sh joy** orqali biladi:\n\n- `if` qatori oxirida `:` (ikki nuqta) qo'yiladi;\n- ichidagi qatorlar **4 ta bo'sh joy** bilan suriladi (Tab tugmasi ham bo'ladi);\n- surilmagan qator `if` ga tegishli emas, u har doim bajariladi.\n\n## else — \"aks holda\"\n\nShart yolg'on bo'lganda boshqa ish qilish uchun `else` ishlatiladi:\n\n```python\nn = int(input())\nif n % 2 == 0:\n    print(\"Juft\")\nelse:\n    print(\"Toq\")\n```\n\nOldingi darsdan eslang: `n % 2` — 2 ga bo'lgandagi qoldiq. Qoldiq 0 bo'lsa, son juft.\n\n`if` va `else` dan **faqat bittasi** bajariladi — hech qachon ikkalasi birga emas.\n\n## Misol: ikki sonning kattasi\n\n> Ikki butun son berilgan. Kattasini chiqaring.\n\n```python\na, b = map(int, input().split())\nif a > b:\n    print(a)\nelse:\n    print(b)\n```\n\nSonlar teng bo'lsa nima bo'ladi? `a > b` yolg'on, `else` ishlaydi va `b` chiqadi. Sonlar teng bo'lgani uchun bu baribir to'g'ri javob.\n\n## Misol: o'tdi yoki o'tmadi\n\n> O'quvchining test bali (0 dan 100 gacha) berilgan. 60 va undan yuqori bo'lsa `O'tdi`, aks holda `O'tmadi` deb chiqaring.\n\n```python\nball = int(input())\nif ball >= 60:\n    print(\"O'tdi\")\nelse:\n    print(\"O'tmadi\")\n```\n\nBu yerda `>=` (katta **yoki teng**) muhim: aynan 60 bal olgan o'quvchi ham o'tadi.\n\n## Uchta holat bo'lsa-chi?\n\nSon musbat, manfiy yoki nol bo'lishi mumkin, ya'ni holat ikkita emas, uchta. Bunday paytda `if` va `else` orasiga `elif` (\"aks holda, agar\") qo'shiladi:\n\n```python\nn = int(input())\nif n > 0:\n    print(\"Musbat\")\nelif n < 0:\n    print(\"Manfiy\")\nelse:\n    print(\"Nol\")\n```\n\nPython shartlarni **yuqoridan pastga** tekshiradi va birinchi rost chiqqan blokni bajaradi: `5` → `Musbat`, `-3` → `Manfiy`, `0` → `Nol`. `elif` haqida keyingi darsda batafsil gaplashamiz.\n\n## Keng tarqalgan xatolar\n\n1. **`=` o'rniga `==`** — shartda doim `==` yozing.\n2. **Python'da `:` ni unutish:** `if a > b` — xato, to'g'risi `if a > b:`.\n3. **Bo'sh joylar aralash:** bir joyda 4 ta, boshqa joyda 2 ta bo'sh joy — Python xato beradi. Hamma joyda bir xil suring.\n4. **`>` va `>=` ni adashtirish:** \"60 va undan yuqori\" — `>= 60`, \"60 dan yuqori\" — `> 60`.\n\n## Xulosa\n\n- Shart — rost yoki yolg'on bo'ladigan ifoda: `a > b`, `n % 2 == 0`.\n- `if` — shart rost bo'lsa bajariladi; `else` — yolg'on bo'lsa.\n- Yozilishi: `if shart:`, ichidagi qatorlar 4 ta bo'sh joy bilan suriladi.\n- Tenglik — `==`, teng emas — `!=`.\n",
  "exercises": "1. Son berilgan. U musbat bo'lsa `Musbat`, aks holda `Musbat emas` deb chiqaring.\n2. Son berilgan. U 5 ga bo'linsa `Ha`, bo'linmasa `Yo'q` deb chiqaring. (Maslahat: `% 5 == 0`.)\n3. Ikki son berilgan. Kichigini chiqaring.\n4. Yil berilgan. Agar u 2000 dan keyin bo'lsa `XXI asr`, aks holda `XXI asrdan oldin` deb chiqaring.\n5. **Codeforces 4A \"Watermelon\":** tarvuz og'irligi w berilgan. Uni ikkita **juft** og'irlikdagi bo'lakka bo'lish mumkinmi? Masala shartini o'qing va yechishga urinib ko'ring. Maslahat: w = 2 holatini alohida o'ylang.\n6. Son berilgan. U juft bo'lsa `Juft`, aks holda `Toq` deb chiqaring. Kirish: `13` → Chiqish: `Toq`.\n7. Ikki son berilgan. Ular teng bo'lsa `Teng`, aks holda `Teng emas` deb chiqaring.\n8. Test bali berilgan. 60 va undan yuqori bo'lsa `O'tdi`, aks holda `O'tmadi` deb chiqaring. 59, 60 va 61 da sinab ko'ring.\n9. Ikki son berilgan. Kattasidan kichigini ayirib chiqaring. Kirish: `4 10` → Chiqish: `6`.\n10. Chipta 5000 so'm. Cho'ntakdagi pul berilgan. Yetsa qaytimni, yetmasa `Yetmaydi` so'zini chiqaring. Kirish: `8000` → Chiqish: `3000`."
 },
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
  "tags": [
   "boshlang'ich",
   "elif",
   "else if",
   "shart",
   "python"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 5,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=QbtLnFYLa2g",
  "resources": [
   {
    "title": "OnlineGDB — onlayn muharrir",
    "url": "https://www.onlinegdb.com/"
   }
  ],
  "references": [
   {
    "title": "Python Tutorial — if / elif / else",
    "url": "https://docs.python.org/3/tutorial/controlflow.html#if-statements"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Python'da `elif` qatori qanday belgi bilan tugaydi?",
     "options": [
      ";",
      ":",
      ".",
      "Hech qanday belgi kerak emas"
     ],
     "correctIndex": 1,
     "explanation": "`if`, `elif` va `else` qatorlari ikki nuqta `:` bilan tugaydi, ichidagi buyruqlar esa 4 ta bo'sh joy bilan suriladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`n = 0` bo'lsa, quyidagi kod nima chiqaradi?\n\nif n > 0:\n    print(\"Musbat\")\nelif n < 0:\n    print(\"Manfiy\")\nelse:\n    print(\"Nol\")",
     "options": [
      "Musbat",
      "Manfiy",
      "Nol",
      "Hech narsa"
     ],
     "correctIndex": 2,
     "explanation": "0 > 0 ham, 0 < 0 ham yolg'on. Hech bir shart bajarilmagani uchun else ishlaydi: Nol."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "if–elif–else zanjirida bir nechta shart rost bo'lsa, ularning hammasi bajariladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Shartlar yuqoridan pastga tekshiriladi va birinchi rost chiqqani bajariladi, qolganlari o'tkazib yuboriladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "`ball = 95` bo'lsa, bu kod nima chiqaradi?\n\nif ball >= 60:\n    print(3)\nelif ball >= 90:\n    print(5)\nelse:\n    print(2)",
     "options": [
      "5",
      "3",
      "2",
      "3 va 5"
     ],
     "correctIndex": 1,
     "explanation": "Birinchi shart 95 >= 60 — rost, shuning uchun 3 chiqadi va qolganlari tekshirilmaydi. Shartlar tartibi noto'g'ri: kattasidan boshlash kerak edi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Python'da \"else if\" ning qisqa shakli qanday yoziladi? (bitta so'z)",
     "acceptedAnswers": [
      "elif"
     ],
     "explanation": "`elif` — \"else if\" so'zlarining qisqartmasi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nball = 75\nif ball >= 90:\n    print(5)\nelif ball >= 70:\n    print(4)\nelif ball >= 60:\n    print(3)\nelse:\n    print(2)",
     "options": [
      "5",
      "4 va 3",
      "4",
      "3"
     ],
     "correctIndex": 2,
     "explanation": "75 >= 90 yolg'on, 75 >= 70 rost: 4 chiqadi va qolgan shartlar tekshirilmaydi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 10\nif n > 5:\n    print(\"A\")\nif n > 8:\n    print(\"B\")",
     "options": [
      "A va B",
      "Faqat B",
      "Hech narsa",
      "Faqat A"
     ],
     "correctIndex": 0,
     "explanation": "Bu ikkita alohida `if`, ikkalasi ham tekshiriladi va ikkalasi ham rost."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 10\nif n > 5:\n    print(\"A\")\nelif n > 8:\n    print(\"B\")",
     "options": [
      "Faqat B",
      "A va B",
      "Hech narsa",
      "Faqat A"
     ],
     "correctIndex": 3,
     "explanation": "Bu bitta zanjir. Birinchi shart rost, shuning uchun `elif` tekshirilmaydi."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "`else n < 0:` yozuvi to'g'ri.",
     "correctIndex": 1,
     "explanation": "`else` shartsiz yoziladi. Shart kerak bo'lsa `elif` ishlatiladi."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Bitta `if` dan keyin nechta `elif` yozish mumkin?",
     "options": [
      "Ko'pi bilan ikkita",
      "Ko'pi bilan beshta",
      "Istalgancha",
      "Faqat bitta"
     ],
     "correctIndex": 2,
     "explanation": "`elif` lar soni cheklanmagan."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 7\nif n > 0:\n    if n % 2 == 0:\n        print(\"Musbat juft\")\n    else:\n        print(\"Musbat toq\")\nelse:\n    print(\"Musbat emas\")",
     "options": [
      "Hech narsa",
      "Musbat toq",
      "Musbat juft",
      "Musbat emas"
     ],
     "correctIndex": 1,
     "explanation": "7 > 0 rost, ichki shartda 7 % 2 = 1, demak ichki `else` ishlaydi."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "`if–elif` zanjiridagi shartlarning hech biri rost bo'lmaganda bajariladigan kalit so'zni yozing.",
     "acceptedAnswers": [
      "else"
     ],
     "explanation": "`else` eng oxirida turadi va hech bir shart bajarilmasa ishlaydi."
    }
   ]
  },
  "content": "## Ikki yo'l yetmasa\n\nOldingi darsda `if` va `else` bilan ikki yo'ldan birini tanladik. Lekin ko'pincha yo'llar ko'proq bo'ladi:\n\n- son **musbat**, **manfiy** yoki **nol**;\n- baho **5**, **4**, **3** yoki **2**;\n- svetofor **qizil**, **sariq** yoki **yashil**.\n\nBuning uchun `elif` ishlatiladi. U \"else if\" so'zlarining qisqartmasi, ma'nosi: \"aks holda, agar...\".\n\n## Tuzilishi\n\n```python\nif shart1:\n    # shart1 rost bo'lsa\nelif shart2:\n    # shart1 yolg'on, shart2 rost bo'lsa\nelif shart3:\n    # oldingilar yolg'on, shart3 rost bo'lsa\nelse:\n    # hech biri rost bo'lmasa\n```\n\nQoidalar:\n\n- `elif` lar soni istalgancha bo'lishi mumkin;\n- `else` majburiy emas, lekin bo'lsa — eng oxirida turadi;\n- **faqat bitta** blok bajariladi — birinchi rost chiqqan shartniki.\n\n## Misol 1: musbat, manfiy yoki nol\n\n```python\nn = int(input())\nif n > 0:\n    print(\"Musbat\")\nelif n < 0:\n    print(\"Manfiy\")\nelse:\n    print(\"Nol\")\n```\n\nKompyuter qanday ishlaydi (`n = -4` uchun):\n\n1. `-4 > 0`? Yo'q → keyingisiga o'tamiz.\n2. `-4 < 0`? Ha → `Manfiy` chiqaramiz va **to'xtaymiz**.\n\n## Misol 2: ballni bahoga aylantirish\n\n> Ball (0–100) berilgan. 90 va undan yuqori — 5, 70–89 — 4, 60–69 — 3, qolgani — 2.\n\n```python\nball = int(input())\nif ball >= 90:\n    print(5)\nelif ball >= 70:\n    print(4)\nelif ball >= 60:\n    print(3)\nelse:\n    print(2)\n```\n\nE'tibor bering: ikkinchi shartda `ball >= 70 and ball < 90` deb yozish shart emas. Agar dastur bu qatorga yetib kelgan bo'lsa, birinchi shart yolg'on bo'lgan, ya'ni ball 90 dan kichik ekani allaqachon ma'lum.\n\n## Tartib juda muhim!\n\nXuddi shu masalani shartlar tartibini almashtirib yozamiz:\n\n```python\nball = int(input())\nif ball >= 60:      # ❌ noto'g'ri tartib\n    print(3)\nelif ball >= 70:\n    print(4)\nelif ball >= 90:\n    print(5)\nelse:\n    print(2)\n```\n\n95 kiritsak, nima chiqadi? `95 >= 60` — rost, shuning uchun **3** chiqadi. Qolgan shartlar umuman tekshirilmaydi!\n\n**Qoida:** chegaralar bilan ishlaganda, shartlarni **eng kattasidan** (yoki eng toridan) boshlab yozing.\n\n## if–elif va bir nechta alohida if farqi\n\n```python\nn = 10\nif n > 5:\n    print(\"A\")\nif n > 8:\n    print(\"B\")\n```\n\nBu yerda ikkita **alohida** `if` bor. Ikkalasi ham tekshiriladi va ekranda `A`, keyin `B` chiqadi.\n\n```python\nn = 10\nif n > 5:\n    print(\"A\")\nelif n > 8:\n    print(\"B\")\n```\n\nBu esa bitta zanjir: faqat `A` chiqadi.\n\n## Ichma-ich (nested) if\n\n`if` ichida yana `if` yozish mumkin:\n\n```python\nn = int(input())\nif n > 0:\n    if n % 2 == 0:\n        print(\"Musbat juft son\")\n    else:\n        print(\"Musbat toq son\")\nelse:\n    print(\"Musbat emas\")\n```\n\nPython'da ichki `if` ning bloklari yana 4 ta bo'sh joy bilan, jami 8 ta bilan suriladi. Ichma-ich shartlar foydali, lekin juda chuqurlashib ketsa, kodni o'qish qiyinlashadi. Keyingi darsda ularni ko'pincha `and` bilan soddalashtirishni o'rganamiz.\n\n## Keng tarqalgan xatolar\n\n1. **Shartlar tartibi noto'g'ri** — yuqoridagi baho misolini eslang.\n2. **`elif` o'rniga `else if` yozish** — Python'da to'g'ri yozuv faqat `elif`.\n3. **`else` dan keyin shart yozish:** `else n < 0:` — xato. `else` shartsiz bo'ladi, shart kerak bo'lsa — `elif`.\n4. **Chegaralarni o'tkazib yuborish:** \"70–89\" uchun 70 ham, 89 ham kirishi kerak. Har doim chegaradagi qiymatlarni (69, 70, 89, 90) sinab ko'ring.\n\n## Xulosa\n\n- `if → elif → ... → else` — ko'p yo'ldan birini tanlaydi.\n- Shartlar yuqoridan pastga tekshiriladi, **birinchi rost** chiqqani bajariladi.\n- Chegaralarda shartlar tartibi hal qiluvchi.\n",
  "exercises": "1. Son berilgan. Musbat bo'lsa `Musbat`, manfiy bo'lsa `Manfiy`, nol bo'lsa `Nol` deb chiqaring.\n2. Harorat berilgan. 0 dan past bo'lsa `Sovuq`, 0–20 oralig'ida `Salqin`, 21–30 oralig'ida `Iliq`, 30 dan yuqori bo'lsa `Issiq` deb chiqaring. Chegaralarni (0, 20, 21, 30, 31) sinab ko'ring.\n3. Ikki son berilgan. Birinchisi katta bo'lsa `>`, kichik bo'lsa `<`, teng bo'lsa `=` belgisini chiqaring.\n4. Hafta kuni raqami (1–7) berilgan. 1–5 bo'lsa `Ish kuni`, 6–7 bo'lsa `Dam olish kuni`, boshqa son bo'lsa `Xato` deb chiqaring.\n5. Svetofor rangi matn bo'lib berilgan: `qizil`, `sariq` yoki `yashil`. Mos ravishda `To'xta`, `Tayyorlan`, `Yur` deb chiqaring.\n6. Uchta son berilgan. Eng kattasini `if`, `elif`, `else` bilan toping. Kirish: `4 9 7` → Chiqish: `9`.\n7. Oy raqami (1–12) berilgan. 12, 1, 2 uchun `Qish`, 3–5 uchun `Bahor`, 6–8 uchun `Yoz`, 9–11 uchun `Kuz` deb chiqaring.\n8. Foydalanuvchi yoshi berilgan. 7 dan kichik bo'lsa `Bog'cha`, 7–17 bo'lsa `Maktab`, 18 va undan katta bo'lsa `Kattalar` deb chiqaring. 6, 7, 17, 18 da sinang.\n9. Ikki son va amal belgisi (`+`, `-`, `*`) uch alohida qatorda berilgan. Natijani chiqaring, boshqa belgi kelsa `Xato` deb yozing.\n10. Darsdagi baho dasturida shartlar tartibini ataylab o'zgartiring va 95 uchun nima chiqishini tushuntiring."
 },
 {
  "id": "cp-logical-operators",
  "module": "pf-basics",
  "title": "Mantiqiy amallar: and, or, not",
  "summary": "Bir vaqtning o'zida bir nechta shartni qanday tekshirish mumkin? \"va\", \"yoki\", \"emas\" mantiqiy amallarini (and, or, not) o'rganasiz va oraliqni tekshirish, kabisa yili kabi masalalarni yechasiz.",
  "objectives": [
   "and — ikkala shart ham rost bo'lishini talab qilishini tushunish",
   "or — kamida bittasi rost bo'lishi yetarliligini tushunish",
   "not — shartni teskarisiga aylantirish",
   "Son oraliqda yotishini va murakkab shartlarni tekshirish"
  ],
  "tags": [
   "boshlang'ich",
   "and",
   "or",
   "not",
   "mantiq",
   "python"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 6,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=60Ea8H-_hDI",
  "resources": [
   {
    "title": "Codeforces 4A — Watermelon (endi and bilan yechib ko'ring)",
    "url": "https://codeforces.com/problemset/problem/4/A"
   }
  ],
  "references": [
   {
    "title": "Python Docs — Boolean operations",
    "url": "https://docs.python.org/3/reference/expressions.html#boolean-operations"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "`a = 5` bo'lsa, `a > 0 and a < 3` ning qiymati qanday?",
     "options": [
      "Rost (True)",
      "Yolg'on (False)",
      "5",
      "Xato"
     ],
     "correctIndex": 1,
     "explanation": "and uchun ikkala shart ham rost bo'lishi kerak. 5 > 0 rost, lekin 5 < 3 yolg'on, demak natija yolg'on."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`a = 5` bo'lsa, `a > 0 or a < 3` ning qiymati qanday?",
     "options": [
      "Rost (True)",
      "Yolg'on (False)",
      "5",
      "Xato"
     ],
     "correctIndex": 0,
     "explanation": "or uchun kamida bittasi rost bo'lsa yetarli. 5 > 0 rost, shuning uchun natija rost."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "`kun = 6` (shanba) yoki `kun = 7` (yakshanba) ekanini tekshirishning to'g'ri yozuvi qaysi?",
     "options": [
      "kun == 6 or 7",
      "kun == 6 or kun == 7",
      "kun == 6 and kun == 7",
      "kun == (6, 7)"
     ],
     "correctIndex": 1,
     "explanation": "Har bir taqqoslash to'liq yoziladi: `kun == 6 or kun == 7`. `kun == 6 or 7` har doim rost bo'lib qoladi."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Python'da `1 <= x <= 10` ko'rinishidagi yozuv `x >= 1 and x <= 10` bilan bir xil ishlaydi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Python bunday zanjirli taqqoslashga ruxsat beradi, bu juda qulay."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Python'da `not (3 > 1)` ning qiymatini yozing (True yoki False).",
     "acceptedAnswers": [
      "False",
      "false",
      "Yolg'on"
     ],
     "explanation": "3 > 1 rost, not uni teskarisiga aylantiradi — False."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Qaysi holatda `A and B` rost bo'ladi?",
     "options": [
      "Faqat ikkalasi ham rost bo'lganda",
      "Har doim",
      "Kamida bittasi rost bo'lganda",
      "Ikkalasi ham yolg'on bo'lganda"
     ],
     "correctIndex": 0,
     "explanation": "`and` ikkala shartni ham talab qiladi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nx = 15\nif x >= 1 and x <= 10:\n    print(\"Oraliqda\")\nelse:\n    print(\"Tashqarida\")",
     "options": [
      "Tashqarida",
      "Oraliqda va Tashqarida",
      "Hech narsa",
      "Oraliqda"
     ],
     "correctIndex": 0,
     "explanation": "15 <= 10 yolg'on, shuning uchun `and` natijasi ham yolg'on."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "`x` ning 1–10 oralig'idan TASHQARIDA ekanini qaysi shart tekshiradi?",
     "options": [
      "`x >= 1 and x <= 10`",
      "`x < 1 or x > 10`",
      "`x < 1 and x > 10`",
      "`x > 1 or x < 10`"
     ],
     "correctIndex": 1,
     "explanation": "Son bir vaqtda 1 dan kichik va 10 dan katta bo'la olmaydi, shuning uchun `or` kerak."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nw = 2\nif w % 2 == 0 and w > 2:\n    print(\"YES\")\nelse:\n    print(\"NO\")",
     "options": [
      "YES",
      "2",
      "Hech narsa",
      "NO"
     ],
     "correctIndex": 3,
     "explanation": "2 juft, lekin 2 > 2 yolg'on. `and` uchun ikkalasi ham rost bo'lishi kerak."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Qaysi yil kabisa yili EMAS?",
     "options": [
      "2000",
      "2024",
      "1900",
      "2004"
     ],
     "correctIndex": 2,
     "explanation": "1900 yil 100 ga bo'linadi, 400 ga esa bo'linmaydi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "`not (n % 3 == 0)` sharti qaysi shart bilan bir xil?",
     "options": [
      "`n % 3 == 1`",
      "`n % 3 != 0`",
      "`n % 3 == 0`",
      "`n / 3 == 0`"
     ],
     "correctIndex": 1,
     "explanation": "`not` tenglikni \"teng emas\" ga aylantiradi. `n % 3 == 1` qoldiq 2 holatini o'tkazib yuboradi."
    },
    {
     "id": "q12",
     "type": "true_false",
     "prompt": "`kun == 6 or 7` sharti `kun` 3 ga teng bo'lganda ham rost bo'lib qoladi.",
     "correctIndex": 0,
     "explanation": "`or 7` qismida taqqoslash yo'q, 7 esa rost deb qabul qilinadi. To'g'risi: `kun == 6 or kun == 7`."
    },
    {
     "id": "q13",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na = 4\nb = 9\nprint(a > 5 or b > 5)",
     "options": [
      "True",
      "9",
      "4",
      "False"
     ],
     "correctIndex": 0,
     "explanation": "4 > 5 yolg'on, lekin 9 > 5 rost. `or` uchun bittasi yetarli."
    },
    {
     "id": "q14",
     "type": "short_answer",
     "prompt": "`5 > 3 and 2 > 4` ning qiymatini yozing (True yoki False).",
     "acceptedAnswers": [
      "False",
      "Yolg'on"
     ],
     "explanation": "Birinchisi rost, ikkinchisi yolg'on, demak `and` natijasi yolg'on."
    }
   ]
  },
  "content": "## Bir emas, bir nechta shart\n\nHayotda ko'pincha bir nechta shart birga keladi:\n\n- \"Agar bahom 5 **va** uy vazifam bajarilgan bo'lsa, futbolga boraman.\"\n- \"Agar shanba **yoki** yakshanba bo'lsa, maktab yo'q.\"\n\nDasturlashda buning uchun **mantiqiy amallar** ishlatiladi:\n\n| Ma'nosi | Python | Qachon rost? |\n| --- | --- | --- |\n| va | `and` | **ikkala** shart ham rost bo'lsa |\n| yoki | `or` | **kamida bittasi** rost bo'lsa |\n| emas | `not` | shart **yolg'on** bo'lsa |\n\n## and — \"va\"\n\nIkkala shart ham rost bo'lgandagina natija rost bo'ladi.\n\n| A | B | A and B |\n| --- | --- | --- |\n| rost | rost | **rost** |\n| rost | yolg'on | yolg'on |\n| yolg'on | rost | yolg'on |\n| yolg'on | yolg'on | yolg'on |\n\n**Misol: son 1 dan 10 gacha oraliqdami?**\n\n```python\nx = int(input())\nif x >= 1 and x <= 10:\n    print(\"Oraliqda\")\nelse:\n    print(\"Oraliqdan tashqarida\")\n```\n\nPython'da buni qisqaroq ham yozish mumkin: `if 1 <= x <= 10:`. Ikkala yozuv bir xil ishlaydi.\n\n## or — \"yoki\"\n\nKamida bitta shart rost bo'lsa, natija rost bo'ladi.\n\n| A | B | A or B |\n| --- | --- | --- |\n| rost | rost | **rost** |\n| rost | yolg'on | **rost** |\n| yolg'on | rost | **rost** |\n| yolg'on | yolg'on | yolg'on |\n\n**Misol: dam olish kunimi?** (6 — shanba, 7 — yakshanba)\n\n```python\nkun = int(input())\nif kun == 6 or kun == 7:\n    print(\"Dam olish kuni\")\nelse:\n    print(\"Ish kuni\")\n```\n\n⚠️ **Xato yozuv:** `if kun == 6 or 7:` — bu siz o'ylagandek ishlamaydi! Har bir taqqoslashni to'liq yozing: `kun == 6 or kun == 7`.\n\n## not — \"emas\"\n\n`not` shartni teskarisiga aylantiradi: rostni yolg'onga, yolg'onni rostga.\n\n```python\nn = int(input())\nif not (n % 3 == 0):\n    print(\"3 ga bo'linmaydi\")\n```\n\nKo'pincha `not` o'rniga oddiyroq shart yozish mumkin: `not (n % 3 == 0)` → `n % 3 != 0`. Qaysi biri tushunarliroq bo'lsa, o'shani tanlang.\n\n## Misol: Watermelon masalasi\n\n> Tarvuz og'irligi w berilgan. Uni ikkita **musbat juft** og'irlikdagi bo'lakka bo'lish mumkinmi? Mumkin bo'lsa `YES`, aks holda `NO`.\n\nO'ylab ko'ramiz: ikki juft sonning yig'indisi juft bo'ladi, demak w juft bo'lishi kerak. Lekin `w = 2` bo'lsa, uni faqat 1 + 1 ga bo'lish mumkin, 1 esa toq. Shuning uchun w juft **va** 2 dan katta bo'lishi kerak:\n\n```python\nw = int(input())\nif w % 2 == 0 and w > 2:\n    print(\"YES\")\nelse:\n    print(\"NO\")\n```\n\nBu — Codeforces'dagi haqiqiy masala (4A). Havolasi pastda, \"Manbalar\" bo'limida. Endi uni o'zingiz yuborib ko'ring!\n\n## Misol: kabisa yili\n\n> Yil kabisa bo'ladi, agar u 4 ga bo'linsa va 100 ga bo'linmasa, **yoki** 400 ga bo'linsa.\n\n```python\ny = int(input())\nif (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n    print(\"Kabisa\")\nelse:\n    print(\"Kabisa emas\")\n```\n\nTekshiramiz:\n\n- 2024: 4 ga bo'linadi, 100 ga bo'linmaydi → **kabisa**;\n- 1900: 4 ga ham, 100 ga ham bo'linadi, 400 ga bo'linmaydi → **kabisa emas**;\n- 2000: 400 ga bo'linadi → **kabisa**.\n\n**Qavslar** murakkab shartlarni tushunarli qiladi. `and` va `or` aralashganda qavs qo'yishni odat qiling.\n\n## Keng tarqalgan xatolar\n\n1. **`kun == 6 or 7`** — har bir taqqoslashni to'liq yozing.\n2. **`and` o'rniga `or` (yoki aksincha).** Oraliq ichida bo'lishni tekshirish uchun — `and`, oraliqdan tashqarida bo'lishni tekshirish uchun — `x < 1 or x > 10`.\n\n## Xulosa\n\n- `and` — ikkala shart ham rost bo'lishi kerak.\n- `or` — bittasi rost bo'lsa yetarli.\n- `not` — teskarisiga aylantiradi.\n- Murakkab shartlarda qavs ishlating va chegaradagi qiymatlarni sinab ko'ring.\n\n**Tabriklaymiz!** Siz dasturlashning birinchi bosqichini tugatdingiz: endi ma'lumot o'qiy olasiz, hisoblay olasiz va shartlar bilan qaror qabul qila olasiz. Keyingi bosqichda **sikllar**ni (takrorlash) o'rganamiz.\n",
  "exercises": "1. Son berilgan. U 10 dan 99 gacha (ikki xonali musbat son) bo'lsa `Ha`, aks holda `Yo'q` deb chiqaring.\n2. Son berilgan. U 3 ga **ham**, 5 ga **ham** bo'linsa `FizzBuzz`, faqat 3 ga bo'linsa `Fizz`, faqat 5 ga bo'linsa `Buzz`, hech biriga bo'linmasa sonning o'zini chiqaring.\n3. Yil berilgan. Kabisa yili ekanini aniqlang va 2024, 1900, 2000, 2023 yillarida sinab ko'ring.\n4. Uchta son berilgan. Ular uchburchak tomonlari bo'la oladimi? Har qanday ikki tomon yig'indisi uchinchisidan katta bo'lishi kerak. `YES` yoki `NO` deb chiqaring.\n5. Codeforces 4A \"Watermelon\" masalasiga yechim yuboring.\n6. Son berilgan. U juft **va** 100 dan kichik bo'lsa `Ha`, aks holda `Yo'q` deb chiqaring. 98, 99, 100 da sinang.\n7. Soat (0–23) berilgan. Do'kon 9 dan 18 gacha ochiq. `Ochiq` yoki `Yopiq` deb chiqaring. 8, 9, 18, 19 da sinang.\n8. Ikki son berilgan. Kamida bittasi nolga teng bo'lsa `Nol bor`, aks holda `Nol yo'q` deb chiqaring.\n9. Uchta son berilgan. Uchalasi ham musbat bo'lsa `YES`, aks holda `NO` deb chiqaring.\n10. Uchta son berilgan. Ulardan kamida ikkitasi teng bo'lsa `YES`, aks holda `NO` deb chiqaring. Kirish: `5 8 5` → Chiqish: `YES`.\n11. Shaxmat taxtasidagi katakning qatori va ustuni (1–8) berilgan. Ikkalasi ham juft yoki ikkalasi ham toq bo'lsa `Qora`, aks holda `Oq` deb chiqaring."
 },
 {
  "id": "cp-lists",
  "module": "pf-structures",
  "title": "Ro'yxatlar (list): ko'p qiymatni bitta o'zgaruvchida saqlash",
  "summary": "Mingta son bo'lsa, mingta o'zgaruvchi yozamizmi? Yo'q! Python'dagi ro'yxatlar (list) bilan tanishasiz: indekslar, elementni o'zgartirish, append, n ta sonni bitta qatorda o'qish, ro'yxat bo'ylab for sikli, sum/max/min/sorted va javobni to'g'ri chiqarish.",
  "objectives": [
   "Ro'yxat yaratish va len() bilan uzunligini topish",
   "Indekslar noldan boshlanishini va manfiy indekslarni tushunish",
   "Elementni o'zgartirish va append() bilan qo'shish",
   "list(map(int, input().split())) bilan n ta sonni o'qish",
   "for sikli, sum, max, min, sorted bilan masala yechish"
  ],
  "tags": [
   "boshlang'ich",
   "ro'yxat",
   "list",
   "massiv",
   "python"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-15",
  "video": "https://www.youtube.com/watch?v=KuueGi2SSzk",
  "resources": [
   {
    "title": "Codeforces 339A — Helpful Maths (split va sorted)",
    "url": "https://codeforces.com/problemset/problem/339/A"
   },
   {
    "title": "Codeforces 160A — Twins (ro'yxat, sort va sum)",
    "url": "https://codeforces.com/problemset/problem/160/A"
   }
  ],
  "references": [
   {
    "title": "Python Tutorial — Lists",
    "url": "https://docs.python.org/3/tutorial/introduction.html#lists"
   },
   {
    "title": "Python Docs — More on Lists",
    "url": "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "`a = [3, 8, 2, 9, 5]` bo'lsa, `a[1]` nimaga teng?",
     "options": [
      "3",
      "8",
      "2",
      "Xato"
     ],
     "correctIndex": 1,
     "explanation": "Indekslar noldan boshlanadi: a[0] = 3, a[1] = 8."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`a = [3, 8, 2, 9, 5]` bo'lsa, `a[-1]` nimaga teng?",
     "options": [
      "3",
      "9",
      "5",
      "Xato"
     ],
     "correctIndex": 2,
     "explanation": "Manfiy indeks oxiridan sanaydi: a[-1] — oxirgi element, ya'ni 5."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "`a = [3, 8, 2, 9, 5]` bo'lsa, `a[5]` IndexError xatosini beradi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Ro'yxatda 5 ta element bor, oxirgi indeks len(a) - 1 = 4. a[5] mavjud emas."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Bitta qatorda bo'sh joy bilan berilgan sonlarni ro'yxatga o'qishning to'g'ri usuli qaysi?",
     "options": [
      "a = input()",
      "a = int(input())",
      "a = list(map(int, input().split()))",
      "a = input().split()"
     ],
     "correctIndex": 2,
     "explanation": "split() satrni bo'laklarga ajratadi, map(int, ...) har bir bo'lakni songa aylantiradi, list(...) esa ro'yxatga yig'adi. input().split() faqat matnlar ro'yxatini beradi."
    },
    {
     "id": "q5",
     "type": "multiple_choice",
     "prompt": "`a = [3, 1, 2]` uchun `print(*a)` ekranga nima chiqaradi?",
     "options": [
      "[3, 1, 2]",
      "3 1 2",
      "312",
      "3, 1, 2"
     ],
     "correctIndex": 1,
     "explanation": "Yulduzcha ro'yxatni alohida qiymatlarga yoyadi, print ularni bo'sh joy bilan chiqaradi."
    },
    {
     "id": "q6",
     "type": "short_answer",
     "prompt": "`a = [3, 8, 2, 9, 5]` bo'lsa, `sum(a)` nechaga teng?",
     "acceptedAnswers": [
      "27"
     ],
     "explanation": "3 + 8 + 2 + 9 + 5 = 27."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2]\na.append(4)\nprint(len(a))",
     "options": [
      "5",
      "3",
      "17",
      "4"
     ],
     "correctIndex": 3,
     "explanation": "`append` oxiriga bitta element qo'shadi: 3 + 1 = 4 ta element."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2, 9, 5]\na[2] = 7\nprint(*a)",
     "options": [
      "7 8 2 9 5",
      "3 8 7 9 5",
      "3 8 2 7 9 5",
      "3 7 2 9 5"
     ],
     "correctIndex": 1,
     "explanation": "`a[2]` uchinchi element, chunki indekslar noldan boshlanadi. 2 o'rniga 7 yoziladi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2, 9, 5]\nprint(max(a) - min(a))",
     "options": [
      "9",
      "2",
      "11",
      "7"
     ],
     "correctIndex": 3,
     "explanation": "Eng kattasi 9, eng kichigi 2, ayirmasi 7."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 1, 2]\nb = sorted(a)\nprint(*a)",
     "options": [
      "1 2 3",
      "[3, 1, 2]",
      "3 1 2",
      "3 2 1"
     ],
     "correctIndex": 2,
     "explanation": "`sorted(a)` yangi ro'yxat qaytaradi, `a` ning o'zi o'zgarmaydi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2, 9, 5]\ncnt = 0\nfor x in a:\n    if x % 2 == 0:\n        cnt += 1\nprint(cnt)",
     "options": [
      "3",
      "10",
      "5",
      "2"
     ],
     "correctIndex": 3,
     "explanation": "Juft sonlar 8 va 2, demak 2 ta."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "`n` ta elementli ro'yxatda oxirgi elementning indeksi nechaga teng?",
     "options": [
      "n - 1",
      "n + 1",
      "1",
      "n"
     ],
     "correctIndex": 0,
     "explanation": "Indekslar 0 dan boshlanadi, shuning uchun oxirgisi `n - 1`."
    },
    {
     "id": "q13",
     "type": "true_false",
     "prompt": "`a = a.sort()` yozilgandan keyin `a` tartiblangan ro'yxat bo'lib qoladi.",
     "correctIndex": 1,
     "explanation": "`sort()` hech narsa qaytarmaydi, shuning uchun `a` ga `None` yoziladi. Shunchaki `a.sort()` yozing."
    },
    {
     "id": "q14",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na = [4, 1, 3]\na.sort(reverse=True)\nprint(*a)",
     "options": [
      "4 3 1",
      "3 1 4",
      "4 1 3",
      "1 3 4"
     ],
     "correctIndex": 0,
     "explanation": "`reverse=True` kattadan kichikka tartiblaydi."
    },
    {
     "id": "q15",
     "type": "short_answer",
     "prompt": "`a = [10, 20, 30, 40]` bo'lsa, `a[-2]` nechaga teng?",
     "acceptedAnswers": [
      "30"
     ],
     "explanation": "`a[-1]` oxirgisi (40), `a[-2]` oxiridan ikkinchisi (30)."
    }
   ]
  },
  "content": "## Nega ro'yxat kerak?\n\nSinfdagi beshta o'quvchining bahosini saqlash kerak, deylik. Beshta o'zgaruvchi yozasiz: `a1, a2, a3, a4, a5`. Mingta o'quvchi bo'lsa-chi? Mingta o'zgaruvchi yozasizmi? Albatta yo'q!\n\nBuning uchun Python'da **ro'yxatlar** (`list`) bor. Ro'yxat bir nechta qiymatni **bitta o'zgaruvchida** saqlaydi. Uni bir qator qutilar deb tasavvur qiling: har bir qutida bitta qiymat turadi.\n\n## Ro'yxat yaratish\n\nRo'yxat kvadrat qavs ichida yoziladi, qiymatlar vergul bilan ajratiladi. Qiymatlar tartibi saqlanadi. `len()` funksiyasi ro'yxatdagi elementlar sonini beradi.\n\n```python\na = [3, 8, 2, 9, 5]\nprint(len(a))   # 5\n```\n\n## Indekslar noldan boshlanadi\n\nHar bir qutining o'z raqami bor, uni **indeks** deyiladi. Diqqat: indekslar **noldan** boshlanadi!\n\n| Indeks | 0 | 1 | 2 | 3 | 4 |\n| --- | --- | --- | --- | --- | --- |\n| Qiymat | 3 | 8 | 2 | 9 | 5 |\n\n```python\na = [3, 8, 2, 9, 5]\nprint(a[0])    # 3\nprint(a[1])    # 8\nprint(a[4])    # 5 — oxirgi element\nprint(a[-1])   # 5 — manfiy indeks oxiridan sanaydi\n```\n\n- Oxirgi indeks doim `len(a) - 1` bo'ladi.\n- Python'da `a[-1]` — oxirgi element, `a[-2]` — oxiridan ikkinchisi.\n- Mavjud bo'lmagan indeksni so'rasak, masalan `a[5]`, Python `IndexError` xatosini beradi. Shuning uchun indeks chegaradan chiqmasligiga e'tibor bering.\n\n## Ro'yxatni o'zgartirish va element qo'shish\n\nElementga yangi qiymat berish mumkin. `append()` esa ro'yxat **oxiriga** yangi element qo'shadi.\n\n```python\na = [3, 8, 2, 9, 5]\na[2] = 7          # [3, 8, 7, 9, 5]\na.append(4)       # [3, 8, 7, 9, 5, 4]\nprint(len(a))     # 6\n```\n\n## Competitive programmingdagi eng muhim qator\n\nMasalalarda ko'pincha avval `n` soni, keyingi qatorda esa `n` ta son beriladi:\n\n```\n5\n3 8 2 9 5\n```\n\nPython'da buni shunday o'qiymiz:\n\n```python\nn = int(input())\na = list(map(int, input().split()))\n```\n\nQadamma-qadam:\n\n1. `input()` — `\"3 8 2 9 5\"` degan **satr** qaytaradi.\n2. `.split()` — uni bo'sh joylar bo'yicha bo'ladi: `[\"3\", \"8\", \"2\", \"9\", \"5\"]` (hali matnlar).\n3. `map(int, ...)` — har bir matnni songa aylantiradi.\n4. `list(...)` — natijani ro'yxatga yig'adi: `[3, 8, 2, 9, 5]`.\n\nShu qatorni yod oling, u deyarli har bir masalada kerak bo'ladi!\n\n## Ro'yxat bo'ylab yurish: for sikli\n\n`for x in a` deb yozsak, `x` navbat bilan har bir elementning qiymatini oladi.\n\n**Misol: ro'yxatdagi juft sonlarni sanaymiz.**\n\n```python\nn = int(input())\na = list(map(int, input().split()))\ncnt = 0\nfor x in a:\n    if x % 2 == 0:\n        cnt += 1\nprint(cnt)\n```\n\n`3 8 2 9 5` uchun: 3 toq, 8 juft, 2 juft, 9 va 5 toq. Javob: **2**.\n\nAgar element bilan birga uning **indeksi** ham kerak bo'lsa:\n\n```python\nfor i in range(len(a)):\n    print(i, a[i])\n```\n\n## Tayyor funksiyalar\n\n| Funksiya | Nima qiladi | `[3, 8, 2, 9, 5]` uchun |\n| --- | --- | --- |\n| `sum(a)` | yig'indi | 27 |\n| `max(a)` | eng kattasi | 9 |\n| `min(a)` | eng kichigi | 2 |\n| `sorted(a)` | kichikdan kattaga tartiblash | 2 3 5 8 9 |\n\n**sorted va sort farqi:**\n\n```python\na = [3, 8, 2, 9, 5]\nb = sorted(a)   # b = [2, 3, 5, 8, 9], a o'zgarmaydi\na.sort()        # a ning O'ZI tartiblanadi\na.sort(reverse=True)   # kattadan kichikka: [9, 8, 5, 3, 2]\n```\n\n`sorted()` **yangi** ro'yxat qaytaradi, `a.sort()` esa ro'yxatning **o'zini** o'zgartiradi. Teskari tartib kerak bo'lsa, `reverse=True` yoziladi.\n\n## Javobni to'g'ri chiqarish\n\n`print(a)` deb yozsak, ekranga kvadrat qavslar va vergullar bilan chiqadi: `[2, 3, 5, 8, 9]`. Masalalarda esa sonlar odatda **bo'sh joy bilan** chiqarilishi kerak: `2 3 5 8 9`. Buning uchun yulduzcha ishlatamiz:\n\n```python\nprint(*a)   # 2 3 5 8 9\n```\n\nYulduzcha ro'yxatni alohida sonlarga yoyadi.\n\n## Keng tarqalgan xatolar\n\n1. **Indeksni 1 dan boshlash.** Birinchi element — `a[0]`, oxirgisi — `a[len(a) - 1]`.\n2. **`input().split()` ni songa aylantirmaslik.** Natija matnlar bo'ladi: `\"10\" + \"2\"` = `\"102\"`. `map(int, ...)` ni unutmang.\n3. **`print(a)` bilan javob chiqarish.** Tekshiruvchi tizim `[1, 2, 3]` ni qabul qilmaydi, `print(*a)` yozing.\n4. **`a = a.sort()`.** `sort()` hech narsa qaytarmaydi, natijada `a` `None` bo'lib qoladi. Yoki `a.sort()`, yoki `a = sorted(a)` yozing.\n\n## Xulosa\n\n- Ro'yxat ko'p qiymatni bitta o'zgaruvchida saqlaydi, uzunligi — `len(a)`.\n- Indekslar **noldan** boshlanadi, `a[-1]` — oxirgi element.\n- `a.append(x)` — oxiriga qo'shish, `a[i] = x` — o'zgartirish.\n- Kiritish: `a = list(map(int, input().split()))`.\n- `sum`, `max`, `min`, `sorted` — tayyor yordamchilar, chiqarish uchun `print(*a)`.\n",
  "exercises": "1. `n` va `n` ta son berilgan. Ularning yig'indisini va o'rta arifmetigini chiqaring.\n2. `n` ta son berilgan. Eng katta va eng kichik son orasidagi farqni chiqaring.\n3. `n` ta son berilgan. Ularni teskari tartibda (oxiridan boshiga) chiqaring.\n4. `n` ta son berilgan. Nechta son manfiy ekanini sanang.\n5. `n` ta son berilgan. Ularni kichikdan kattaga tartiblab, bo'sh joy bilan chiqaring.\n6. `n` ta son berilgan. Eng katta sonning **indeksini** chiqaring (birinchi uchragani). Kirish: `5` va `3 8 2 9 5` → Chiqish: `3`.\n7. `n` ta son berilgan. Faqat juft sonlarni bitta qatorda chiqaring. Kirish: `5` va `3 8 2 9 4` → Chiqish: `8 2 4`.\n8. `n` ta son va alohida qatorda `x` berilgan. `x` ro'yxatda necha marta uchrashini sanang.\n9. `n` ta son berilgan. Har birini 2 ga ko'paytirib, yangi ro'yxat tuzing va chiqaring. Kirish: `3` va `1 5 7` → Chiqish: `2 10 14`.\n10. `n` ta son berilgan. O'rta arifmetikdan katta bo'lgan sonlar nechta? Kirish: `4` va `1 2 3 10` → Chiqish: `1`.\n11. Ro'yxatning birinchi va oxirgi elementini almashtirib chiqaring. Kirish: `4` va `1 2 3 4` → Chiqish: `4 2 3 1`.\n12. `n` ta son berilgan. Kattadan kichikka tartiblab, eng katta uchtasini chiqaring. Kirish: `5` va `3 8 2 9 5` → Chiqish: `9 8 5`."
 },
 {
  "id": "cp-loops",
  "module": "pf-basics",
  "title": "Sikllar: for va while",
  "summary": "Bir xil amalni yuz marta yozish shart emas. for va while sikllari bilan amallarni takrorlashni, range() ning uch xil ko'rinishini, sikl ichida yig'indi hisoblashni, n ta sonni o'qishni, break va continue'ni hamda cheksiz sikl xavfini o'rganasiz.",
  "objectives": [
   "for va range() yordamida amalni ma'lum marta takrorlash",
   "range(start, stop, step) ning uch ko'rinishini to'g'ri ishlatish",
   "Satr va ro'yxat elementlari bo'ylab for bilan yurish",
   "while siklini shart bilan ishlatish va cheksiz sikldan saqlanish",
   "break va continue yordamida siklni boshqarish",
   "Masalada for yoki while dan qaysi biri mosligini tanlash"
  ],
  "tags": [
   "boshlang'ich",
   "sikl",
   "for",
   "while",
   "range",
   "break",
   "continue",
   "python"
  ],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 7,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=pR_CfLuglSY",
  "resources": [
   {
    "title": "OnlineGDB — onlayn muharrir",
    "url": "https://www.onlinegdb.com/"
   },
   {
    "title": "Codeforces 1A — Theatre Square (formula yoki sikl bilan o'ylab ko'ring)",
    "url": "https://codeforces.com/problemset/problem/1/A"
   }
  ],
  "references": [
   {
    "title": "Python Tutorial — for Statements",
    "url": "https://docs.python.org/3/tutorial/controlflow.html#for-statements"
   },
   {
    "title": "Python Tutorial — The range() Function",
    "url": "https://docs.python.org/3/tutorial/controlflow.html#the-range-function"
   },
   {
    "title": "Python Tutorial — break and continue",
    "url": "https://docs.python.org/3/tutorial/controlflow.html#break-and-continue-statements"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "`range(5)` qaysi sonlarni beradi?",
     "options": [
      "1, 2, 3, 4, 5",
      "0, 1, 2, 3, 4",
      "0, 1, 2, 3, 4, 5",
      "5, 4, 3, 2, 1"
     ],
     "correctIndex": 1,
     "explanation": "range(5) 0 dan boshlanadi va 5 ning o'zi kirmaydi: 0, 1, 2, 3, 4."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`range(0, 10, 2)` nechta son beradi?",
     "options": [
      "4",
      "5",
      "6",
      "10"
     ],
     "correctIndex": 1,
     "explanation": "0, 2, 4, 6, 8 — jami 5 ta. 10 kirmaydi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\ns = 0\nfor i in range(1, 5):\n    s += i\nprint(s)",
     "options": [
      "10",
      "15",
      "4",
      "6"
     ],
     "correctIndex": 0,
     "explanation": "i = 1, 2, 3, 4 (5 kirmaydi). 1 + 2 + 3 + 4 = 10."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "while sikli ichida shartni o'zgartiradigan amal bo'lmasa, sikl cheksiz davom etishi mumkin.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Shart doim rost qolsa, sikl hech qachon tugamaydi va dastur vaqt chegarasidan oshib ketadi."
    },
    {
     "id": "q5",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nfor i in range(1, 8):\n    if i == 5:\n        break\n    if i % 2 == 0:\n        continue\n    print(i)",
     "options": [
      "1 3",
      "1 3 5 7",
      "1 2 3 4",
      "1 3 5"
     ],
     "correctIndex": 0,
     "explanation": "Juft sonlar continue bilan o'tkazib yuboriladi, 5 da break siklni to'xtatadi. Chiqadi: 1 va 3."
    },
    {
     "id": "q6",
     "type": "short_answer",
     "prompt": "Siklni darhol to'xtatadigan kalit so'z qaysi?",
     "acceptedAnswers": [
      "break"
     ],
     "explanation": "`break` siklni shu zahoti tugatadi; `continue` esa faqat joriy qadamni o'tkazib yuboradi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nfor i in range(5, 0, -1):\n    print(i, end=\" \")",
     "options": [
      "1 2 3 4 5",
      "5 4 3 2 1 0",
      "5 4 3 2 1",
      "4 3 2 1 0"
     ],
     "correctIndex": 2,
     "explanation": "Qadam -1, 0 ning o'zi kirmaydi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nx = 1\nwhile x < 20:\n    x *= 3\nprint(x)",
     "options": [
      "9",
      "27",
      "20",
      "18"
     ],
     "correctIndex": 1,
     "explanation": "x: 1, 3, 9, 27. 27 < 20 yolg'on, sikl to'xtaydi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "1 dan n gacha (n ham kiradi) yurish uchun qaysi yozuv to'g'ri?",
     "options": [
      "`range(1, n + 1)`",
      "`range(n)`",
      "`range(1, n)`",
      "`range(0, n)`"
     ],
     "correctIndex": 0,
     "explanation": "`range` ning oxirgi chegarasi kirmaydi, shuning uchun `n + 1` yoziladi."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nk = 0\nfor i in range(3):\n    for j in range(4):\n        k += 1\nprint(k)",
     "options": [
      "7",
      "4",
      "12",
      "3"
     ],
     "correctIndex": 2,
     "explanation": "Tashqi siklning har bir qadamida ichki sikl 4 marta ishlaydi: 3 · 4 = 12."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nn = 472\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)",
     "options": [
      "3",
      "13",
      "472",
      "274"
     ],
     "correctIndex": 1,
     "explanation": "Raqamlar yig'indisi: 2 + 7 + 4 = 13."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "Foydalanuvchi 0 kiritguncha sonlarni o'qish kerak. Qaysi sikl qulay?",
     "options": [
      "Sikl kerak emas",
      "`for`, chunki takrorlanishlar soni ma'lum",
      "`while`, chunki necha marta takrorlanishi oldindan noma'lum",
      "Ichma-ich ikkita `for`"
     ],
     "correctIndex": 2,
     "explanation": "Takrorlanishlar soni noma'lum bo'lsa `while` qulay."
    },
    {
     "id": "q13",
     "type": "true_false",
     "prompt": "`continue` siklni butunlay tugatadi.",
     "correctIndex": 1,
     "explanation": "`continue` faqat joriy qadamni o'tkazib yuboradi. Siklni `break` tugatadi."
    },
    {
     "id": "q14",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\nfor harf in \"olma\":\n    print(harf, end=\"-\")",
     "options": [
      "o-l-m-a-",
      "o l m a",
      "olma-",
      "o-l-m-a"
     ],
     "correctIndex": 0,
     "explanation": "Har bir qadamda bitta harf va undan keyin `-` chiqadi, oxirgisidan keyin ham."
    },
    {
     "id": "q15",
     "type": "short_answer",
     "prompt": "`for i in range(2, 11, 3)` sikli necha marta takrorlanadi?",
     "acceptedAnswers": [
      "3",
      "uch"
     ],
     "explanation": "i = 2, 5, 8. Keyingisi 11 bo'lardi, u kirmaydi."
    }
   ]
  },
  "content": "## Nega sikl kerak?\n\nEkranga 1 dan 100 gacha sonlarni chiqarish kerak, deylik. 100 ta `print` yozish mumkin, lekin bu noqulay va xatoga moyil. **Sikl** — bir xil amallarni ko'p marta takrorlash usuli:\n\n```python\nfor i in range(1, 101):\n    print(i)\n```\n\nIkki qator — va 100 ta son ekranda. Siklning har bir takrorlanishi **iteratsiya** deyiladi.\n\nPython'da ikki asosiy sikl bor:\n\n| Sikl | Qachon ishlatiladi |\n| --- | --- |\n| `for` | takrorlanishlar soni **oldindan ma'lum** bo'lsa |\n| `while` | biror **shart** bajarilguncha takrorlash kerak bo'lsa |\n\n## for va range()\n\n```python\nfor i in range(5):\n    print(i)\n```\n\nNatija: `0 1 2 3 4` (har biri alohida qatorda). E'tibor bering:\n\n- `range(5)` **0 dan** boshlanadi;\n- **5 ning o'zi kirmaydi** — bu eng ko'p uchraydigan chalkashlik;\n- har bir qadamda `i` navbatdagi qiymatni oladi va sikl ichidagi kod bajariladi;\n- qator oxirida **ikki nuqta** `:`, sikl ichidagi kod **4 ta bo'sh joy** bilan suriladi.\n\n### range() ning uch ko'rinishi\n\n| Yozuv | Ma'nosi | Natija |\n| --- | --- | --- |\n| `range(5)` | 0 dan 5 gacha (5 kirmaydi) | 0, 1, 2, 3, 4 |\n| `range(1, 6)` | 1 dan 6 gacha | 1, 2, 3, 4, 5 |\n| `range(0, 10, 2)` | qadam 2 | 0, 2, 4, 6, 8 |\n| `range(5, 0, -1)` | teskari sanash | 5, 4, 3, 2, 1 |\n\n**Eslab qoling:** 1 dan n gacha yurish uchun `range(1, n + 1)` yoziladi.\n\n## Satr va ro'yxat bo'ylab for\n\n`for` faqat sonlar bilan emas, har qanday ketma-ketlik bilan ishlaydi:\n\n```python\nfor harf in \"salom\":\n    print(harf)\n```\n\nHar bir qadamda bitta harf olinadi: `s`, `a`, `l`, `o`, `m`.\n\n```python\nsonlar = [3, 8, 2]\nfor x in sonlar:\n    print(x * 10)\n```\n\nNatija: `30`, `80`, `20`.\n\n## Misol: 1 dan n gacha yig'indi\n\n```python\nn = int(input())\ns = 0\nfor i in range(1, n + 1):\n    s += i\nprint(s)\n```\n\n`n = 5` uchun `s` ning o'zgarishi:\n\n| i | s |\n| --- | --- |\n| 1 | 1 |\n| 2 | 3 |\n| 3 | 6 |\n| 4 | 10 |\n| 5 | 15 |\n\nJavob: **15**.\n\n## Masalalarda n ta sonni o'qish\n\nKo'p masalalarda avval `n`, keyin har biri alohida qatorda `n` ta son beriladi:\n\n```python\nn = int(input())\nfor _ in range(n):\n    x = int(input())\n    # x bilan kerakli ishni bajaramiz\n```\n\nBu yerdagi pastki chiziq `_` — \"bu o'zgaruvchi bizga kerak emas\" degan kelishuv: biz faqat `n` marta takrorlashni xohlaymiz.\n\n> Agar sonlar **bitta qatorda** bo'sh joy bilan berilsa, ularni bir martada o'qish qulayroq: `a = list(map(int, input().split()))`.\n\n## Ichma-ich sikllar\n\nSikl ichida yana sikl yozish mumkin. Masalan, 3×3 karra jadvali:\n\n```python\nfor i in range(1, 4):\n    for j in range(1, 4):\n        print(i * j, end=\" \")\n    print()\n```\n\nNatija:\n\n```\n1 2 3\n2 4 6\n3 6 9\n```\n\nTashqi siklning **har bir** qadamida ichki sikl **to'liq** bajariladi. Shuning uchun ichki amal 3 × 3 = **9 marta** ishlaydi. Ichma-ich sikllar ishni tez ko'paytiradi: n = 100 000 bo'lsa, n × n = 10 milliard amal — bu vaqt chegarasiga sig'maydi.\n\n## while sikli\n\n`while` — \"toki ... ekan\". Sikl shart **rost** bo'lgan paytgacha ishlaydi:\n\n```python\nx = 1\nwhile x < 100:\n    x *= 2\nprint(x)\n```\n\n`x` ning qiymatlari: 1, 2, 4, 8, 16, 32, 64, **128**. 128 < 100 yolg'on bo'lgani uchun sikl to'xtaydi va `128` chiqadi.\n\n`if` shartni **bir marta**, `while` esa **qayta-qayta** tekshiradi.\n\n### Cheksiz sikl xavfi\n\n```python\nx = 1\nwhile x < 100:\n    print(x)      # ❌ x hech qachon o'zgarmaydi!\n```\n\n`x` o'zgarmagani uchun shart doim rost — sikl **hech qachon tugamaydi**. Masalada bunday dastur vaqt chegarasidan oshib ketadi (TLE). Har bir `while` ichida shartni oxir-oqibat yolg'on qiladigan amal bo'lishi **shart**.\n\n## Klassik misol: raqamlar yig'indisi\n\n```python\nn = int(input())\ns = 0\nwhile n > 0:\n    s += n % 10     # oxirgi raqamni qo'shamiz\n    n //= 10        # oxirgi raqamni olib tashlaymiz\nprint(s)\n```\n\n`n = 472` uchun:\n\n| Qadam | n % 10 | s | n // 10 |\n| --- | --- | --- | --- |\n| 1 | 2 | 2 | 47 |\n| 2 | 7 | 9 | 4 |\n| 3 | 4 | 13 | 0 |\n\nJavob: **13**. Bu yerda `while` qulay, chunki sonda nechta raqam borligini oldindan bilmaymiz.\n\n## break va continue\n\n- `break` — siklni **darhol to'xtatadi**;\n- `continue` — **joriy qadamni** o'tkazib, keyingisiga o'tadi.\n\n```python\nfor i in range(1, 11):\n    if i == 8:\n        break\n    if i % 3 == 0:\n        continue\n    print(i)\n```\n\nNatija: `1 2 4 5 7`. 3 va 6 uchga bo'linadi — `continue` ularni o'tkazib yuboradi. 8 ga yetganda `break` siklni tugatadi, 9 va 10 umuman tekshirilmaydi.\n\n## for yoki while?\n\n| Vaziyat | Tanlov |\n| --- | --- |\n| n marta takrorlash, 1 dan n gacha yurish | `for` |\n| ro'yxat yoki satr elementlari bo'ylab yurish | `for` |\n| son 0 bo'lguncha, shart buzilguncha | `while` |\n| takrorlanishlar soni noma'lum | `while` |\n\nAslida ikkalasi bilan ham bir xil ishni qilish mumkin, lekin to'g'ri tanlov kodni sodda va tushunarli qiladi.\n\n## Keng tarqalgan xatolar\n\n1. **`range(1, n)` yozib, n ni tushirib qoldirish** — 1 dan n gacha uchun `range(1, n + 1)`.\n2. **Ikki nuqta `:` yoki chekinishni unutish** — sikl tanasi 4 ta bo'sh joy bilan surilishi shart.\n3. **while ichida shartni o'zgartirmaslik** — cheksiz sikl.\n4. **Yig'indi o'zgaruvchisini sikl ichida nolga tenglash** — `s = 0` sikldan **oldin** yoziladi, aks holda har qadamda qaytadan nol bo'ladi.\n5. **Keraksiz ichma-ich sikl** — avval amallar sonini hisoblab ko'ring (n × n).\n\n## Xulosa\n\n- `for` — sanab takrorlaydi, `range(start, stop, step)` bilan juda qulay; `stop` kirmaydi.\n- `while` — shart rost bo'lguncha takrorlaydi; shartni o'zgartirishni unutmang.\n- `break` siklni to'xtatadi, `continue` qadamni o'tkazib yuboradi.\n",
  "exercises": "1. n berilgan. 1 dan n gacha bo'lgan barcha sonlarni bitta qatorda bo'sh joy bilan chiqaring.\n2. n berilgan. n dan 1 gacha teskari tartibda sanab chiqaring (`range` ning manfiy qadamidan foydalaning).\n3. n berilgan. 1 dan n gacha bo'lgan **juft** sonlar yig'indisini toping. Sinov: n = 10 → 30.\n4. Avval n, keyin n ta son (har biri alohida qatorda) berilgan. Ular orasidagi eng katta sonni chiqaring.\n5. Butun son berilgan. Uning nechta raqamdan iborat ekanini `while` yordamida toping. Sinov: 472 → 3. (0 uchun javob 1 bo'lishi kerak — buni alohida tekshiring.)\n6. n berilgan. n×n o'lchamdagi karra jadvalini chiqaring.\n7. Sonlar ketma-ket kiritiladi. 0 kiritilganda to'xtang va shu paytgacha kiritilgan sonlar yig'indisini chiqaring (`while` va `break`).\n8. n berilgan. n! (faktorial) ni sikl bilan hisoblang: 1 · 2 · ... · n. Sinov: n = 5 → 120.\n9. n berilgan. Ekranga n qatorli uchburchak chizing: birinchi qatorda 1 ta `*`, oxirgisida n ta `*`.\n10. a va b berilgan (a ≤ b). a dan b gacha 7 ga bo'linadigan sonlar nechta? Sinov: 1 va 30 → 4.\n11. Butun son berilgan. Raqamlarini teskari tartibda yozing (`while`, `% 10`, `// 10`). Sinov: 472 → 274.\n12. Bankka 1000 so'm qo'yildi, har yili u 2 baravar ko'payadi. Necha yilda 50000 so'mdan oshadi? `while` bilan toping (javob: 6)."
 },
 {
  "id": "at-what-is-algorithm",
  "module": "at-basics",
  "title": "Algoritm nima?",
  "summary": "Har kuni choy damlaganda ham algoritm bajarasiz. Algoritm nima ekanini, bu so'z al-Xorazmiy nomidan qanday kelib chiqqanini, yaxshi algoritmning to'rt xossasini, eng katta sonni topish algoritmini va competitive programmingda tez algoritm nega muhimligini o'rganasiz.",
  "objectives": [
   "Algoritmni ta'riflash va kundalik hayotdan misol keltirish",
   "Algoritmning kirish va chiqishini ajrata olish",
   "Yaxshi algoritmning to'rt xossasini sanash",
   "Eng katta sonni topish algoritmini qadamma-qadam bajarish va Python'da yozish",
   "Bir masalani turli algoritmlar bilan yechish va ularning tezligini taqqoslash"
  ],
  "tags": [
   "boshlang'ich",
   "algoritm",
   "al-Xorazmiy",
   "psevdokod",
   "tezlik"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-17",
  "video": "https://www.youtube.com/watch?v=2Nu_PHeaMt8",
  "resources": [
   {
    "title": "OnlineGDB — onlayn muharrir",
    "url": "https://www.onlinegdb.com/"
   },
   {
    "title": "CS50 — Algorithms ma'ruzasi",
    "url": "https://cs50.harvard.edu/x/"
   }
  ],
  "references": [
   {
    "title": "Britannica — al-Khwārizmī",
    "url": "https://www.britannica.com/biography/al-Khwarizmi"
   },
   {
    "title": "Britannica — Algorithm",
    "url": "https://www.britannica.com/science/algorithm"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Algoritm nima?",
     "options": [
      "Kompyuterning bir qismi",
      "Masalani yechish uchun aniq va ketma-ket bajariladigan qadamlar",
      "Faqat Python'dagi buyruq",
      "Dasturlash tili"
     ],
     "correctIndex": 1,
     "explanation": "Algoritm — natijaga olib boradigan aniq, tartiblangan qadamlar to'plami. U dasturlash tiliga bog'liq emas."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "\"Algoritm\" so'zi kimning nomidan kelib chiqqan?",
     "options": [
      "Abu Ali ibn Sino",
      "Mirzo Ulug'bek",
      "Muhammad al-Xorazmiy",
      "Abu Rayhon Beruniy"
     ],
     "correctIndex": 2,
     "explanation": "IX asrda yashagan olim Muhammad al-Xorazmiyning ismi lotinchada \"Algoritmi\" deb yozilgan va shundan \"algoritm\" so'zi tarqalgan."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Algoritm qadamlarining tartibini o'zgartirsak ham natija doim bir xil bo'ladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Choyni piyolaga quyishni suvni qaynatishdan oldin bajarsak, natija chiqmaydi. Qadamlar tartibi muhim."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Algoritm albatta tugashi kerak. Bu qaysi xossa?",
     "options": [
      "Aniqlik",
      "Ketma-ketlik",
      "Cheklilik",
      "Natijaviylik"
     ],
     "correctIndex": 2,
     "explanation": "Cheklilik — algoritm cheksiz davom etmasligi, chekli qadamdan keyin to'xtashi kerak."
    },
    {
     "id": "q5",
     "type": "multiple_choice",
     "prompt": "3, 8, 2, 9, 5 sonlari uchun eng katta sonni topish algoritmida \"eng katta\" qiymat necha marta yangilanadi (birinchi sonni eslab qolishni hisoblamaganda)?",
     "options": [
      "1",
      "2",
      "3",
      "4"
     ],
     "correctIndex": 1,
     "explanation": "3 ni eslab qolamiz. 8 > 3 — yangilaymiz (1). 2 kichik. 9 > 8 — yangilaymiz (2). 5 kichik. Jami 2 marta."
    },
    {
     "id": "q6",
     "type": "short_answer",
     "prompt": "1 dan 100 gacha sonlar yig'indisi n·(n+1)/2 formulasi bo'yicha nechaga teng?",
     "acceptedAnswers": [
      "5050"
     ],
     "explanation": "100 · 101 / 2 = 5050."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Algoritmda \"kirish\" nima?",
     "options": [
      "Dasturdagi xato",
      "Birinchi yozilgan izoh",
      "Boshlang'ich ma'lumot",
      "Oxirgi natija"
     ],
     "correctIndex": 2,
     "explanation": "Kirish algoritmga beriladigan boshlang'ich ma'lumot, chiqish esa natija."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Qaysi ko'rsatma algoritm qadami sifatida yetarlicha aniq?",
     "options": [
      "Ozroq kuting",
      "Yetarlicha aralashtiring",
      "Suvga biroz tuz soling",
      "Suvga 1 choy qoshiq tuz soling"
     ],
     "correctIndex": 3,
     "explanation": "Aniqlik xossasi: qadam ikki xil tushunilmasligi kerak. \"Biroz\", \"ozroq\" aniq emas."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Quyidagi kod nima chiqaradi?\n\na = [3, 8, 2, 9, 5]\nmx = a[0]\nfor x in a:\n    if x > mx:\n        mx = x\nprint(mx)",
     "options": [
      "3",
      "5",
      "27",
      "9"
     ],
     "correctIndex": 3,
     "explanation": "Kod eng katta sonni topadi: 3, keyin 8, keyin 9."
    },
    {
     "id": "q10",
     "type": "true_false",
     "prompt": "Bitta masalani turli algoritmlar bilan yechish mumkin va ularning tezligi har xil bo'lishi mumkin.",
     "correctIndex": 0,
     "explanation": "Masalan, 1 dan n gacha yig'indini sikl bilan ham, formula bilan ham topish mumkin, formula ancha tez."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Nega `n * (n + 1) // 2` formulasi katta n uchun sikldan yaxshiroq?",
     "options": [
      "Kamroq harf yoziladi",
      "Faqat juft n uchun ishlaydi",
      "Natijasi aniqroq chiqadi",
      "Amallar soni n ga bog'liq emas"
     ],
     "correctIndex": 3,
     "explanation": "Sikl n ta qo'shish bajaradi, formula esa doim bir nechta amal."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "1 dan 10 gacha sonlar yig'indisi n·(n+1)/2 formulasi bo'yicha nechaga teng?",
     "acceptedAnswers": [
      "55"
     ],
     "explanation": "10 · 11 / 2 = 55."
    }
   ]
  },
  "content": "## Har kuni bajaradigan algoritmingiz\n\nErtalab choy damlaysizmi? Demak, siz algoritm bajarasiz:\n\n1. Suvni qaynatamiz.\n2. Choynakka choy solamiz.\n3. Ustiga qaynoq suv quyamiz.\n4. Besh daqiqa kutamiz.\n5. Piyolaga quyamiz.\n\n**Algoritm** — biror masalani yechish uchun **aniq** va **ketma-ket** bajariladigan qadamlar to'plami.\n\n## So'zning tarixi\n\n\"Algoritm\" so'zi yurtdoshimiz — IX asrda yashagan buyuk olim **Muhammad ibn Muso al-Xorazmiy** nomidan kelib chiqqan. Uning hisob-kitob haqidagi asari lotin tiliga tarjima qilinganda muallif ismi **\"Algoritmi\"** deb yozilgan. Vaqt o'tib bu so'z aniq qoidalar asosida hisoblash usulini anglatadigan bo'ldi va bugun butun dunyoda **algorithm / algoritm** deb ishlatiladi.\n\n## Tartib nega muhim?\n\nChoy misolida 5-qadamni birinchi bajarsak-chi? Choynak hali bo'sh — piyolaga hech narsa quyilmaydi. Demak, algoritmda nafaqat **qadamlar**, balki ularning **tartibi** ham muhim.\n\n## Kirish va chiqish\n\nHar qanday algoritm quyidagicha ishlaydi:\n\n```\nKirish  →  Algoritm  →  Chiqish\n```\n\n- **Kirish** — boshlang'ich ma'lumot (masalan, sonlar ro'yxati);\n- **Chiqish** — natija (masalan, eng katta son).\n\nMasala shartini o'qiganda birinchi navbatda shuni aniqlang: menga **nima beriladi** va **nima topishim** kerak?\n\n## Yaxshi algoritmning 4 xossasi\n\n| Xossa | Ma'nosi |\n| --- | --- |\n| **Aniqlik** | har bir qadam tushunarli, ikki xil talqin qilinmaydi |\n| **Ketma-ketlik** | qadamlar belgilangan tartibda bajariladi |\n| **Cheklilik** | algoritm chekli qadamdan keyin albatta tugaydi |\n| **Natijaviylik** | oxirida aniq javob olinadi |\n\n\"Biroz tuz qo'shing\" — aniq emas. \"1 choy qoshiq tuz qo'shing\" — aniq.\n\n## Kompyuter misoli: eng katta sonni topish\n\nSonlar berilgan: **3, 8, 2, 9, 5**. Eng kattasini qanday topamiz?\n\n**Algoritm (psevdokod):**\n\n1. Birinchi sonni \"eng katta\" deb eslab qolamiz.\n2. Qolgan har bir son uchun: agar u eslab qolganimizdan katta bo'lsa — yangisini eslab qolamiz.\n3. Oxirida eslab qolingan son — javob.\n\nQadamma-qadam:\n\n| Son | Taqqoslash | Eng katta |\n| --- | --- | --- |\n| 3 | birinchi son | 3 |\n| 8 | 8 > 3 — yangilaymiz | 8 |\n| 2 | 2 < 8 — o'tkazamiz | 8 |\n| 9 | 9 > 8 — yangilaymiz | 9 |\n| 5 | 5 < 9 — o'tkazamiz | 9 |\n\nJavob: **9**.\n\n### Python'da\n\n```python\na = [3, 8, 2, 9, 5]\nmx = a[0]\nfor x in a:\n    if x > mx:\n        mx = x\nprint(mx)\n```\n\nPsevdokoddagi har bir qadam kodda bitta-ikkita qatorga aylandi. Avval algoritmni so'z bilan aniq tuzib olsangiz, kod yozish ancha osonlashadi.\n\n## Tezlik nega muhim?\n\nBitta masalani bir necha xil algoritm bilan yechish mumkin — lekin ularning tezligi har xil.\n\n**Masala:** 1 dan n gacha sonlar yig'indisini toping.\n\n**1-usul — bitta-bittalab qo'shish:**\n\n```python\ns = 0\nfor i in range(1, n + 1):\n    s += i\n```\n\nBu n ta qo'shish amali. n = 1 000 000 000 bo'lsa, milliard amal — Python'da bu bir necha daqiqa davom etadi.\n\n**2-usul — formula:**\n\n```python\ns = n * (n + 1) // 2\n```\n\nBitta ifoda — natija **bir zumda**. n = 100 uchun: 100 · 101 / 2 = **5050**.\n\nCompetitive programmingda har bir masalaning **vaqt chegarasi** bor (ko'pincha 1 soniya). Shuning uchun to'g'ri javob beradigan algoritmning o'zi yetmaydi — u **yetarlicha tez** ham bo'lishi kerak. Javobni bermay vaqt tugasa, natija **TLE** (Time Limit Exceeded) bo'ladi.\n\n## Xulosa\n\n- Algoritm — natijaga olib boradigan aniq qadamlar ketma-ketligi.\n- So'z al-Xorazmiy nomidan kelib chiqqan.\n- Qadamlar tartibi muhim; yaxshi algoritm aniq, ketma-ket, chekli va natijali bo'ladi.\n- Kod yozishdan oldin algoritmni so'z bilan (psevdokodda) tuzib oling.\n- Bir masalaning turli yechimlari bor — tezrog'ini izlang.\n",
  "exercises": "1. Kundalik hayotingizdan bitta jarayonni (masalan, maktabga borish, tuxum qovurish) 5–7 qadamli algoritm qilib yozing. Har bir qadam aniqmi?\n2. Sonlar ro'yxatining **eng kichigini** topish algoritmini psevdokodda yozing, so'ng Python'da amalga oshiring.\n3. n ta son berilgan. Ularning nechtasi musbat ekanini topadigan algoritmni avval so'z bilan, keyin kodda yozing.\n4. 1 dan n gacha sonlar yig'indisini ikkala usulda hisoblang va n = 10, 100, 1000 uchun natijalar bir xil chiqishini tekshiring.\n5. O'ylab ko'ring: 1 dan n gacha **juft** sonlar yig'indisini sikl ishlatmasdan, formula bilan qanday topish mumkin?\n6. Quyidagi qadamlarni to'g'ri tartibga soling: *natijani chiqarish, sonlarni qo'shish, ikki sonni o'qish*.\n7. 3, 8, 2, 9, 5 sonlari uchun eng **kichik** sonni topish jadvalini darsdagidek qo'lda to'ldiring.\n8. Ro'yxatda berilgan `x` son bor yoki yo'qligini topadigan algoritmni so'z bilan, keyin kodda yozing.\n9. Ikki sonni kichikdan kattaga tartiblab chiqaradigan algoritmni psevdokodda yozing. Nechta taqqoslash kerak bo'ladi?\n10. Quyidagi ko'rsatmalarni aniqroq qilib qayta yozing: \"Biroz kuting\", \"Ko'proq mashq qiling\", \"Uzoqroqqa boring\"."
 },
 {
  "id": "cs-what-is-computer",
  "module": "csf-hardware",
  "title": "Kompyuter nima va u qanday ishlaydi?",
  "summary": "Kompyuter fanlari (Computer Science) nima bilan shug'ullanadi va kompyuter aslida qanday ishlaydi? Har qanday kompyuter — telefon, noutbuk yoki o'yin pristavkasi — bir xil to'rt bosqichda ishlashini oddiy misollar bilan tushunasiz.",
  "objectives": [
   "Kompyuter va Computer Science nima ekanini tushuntirish",
   "Kirish → qayta ishlash → saqlash → chiqish sxemasini bilish",
   "Atrofimizdagi kompyuterlarni tanib olish",
   "Kompyuter \"o'ylamasligini\", faqat buyruq bajarishini tushunish"
  ],
  "tags": [
   "boshlang'ich",
   "kompyuter",
   "computer science"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "CS50x (Harvard) — kompyuter fanlariga kirish bo'yicha bepul kurs",
    "url": "https://cs50.harvard.edu/x/"
   },
   {
    "title": "Khan Academy — Computers and the Internet",
    "url": "https://www.khanacademy.org/computing/computers-and-internet"
   }
  ],
  "references": [
   {
    "title": "Khan Academy — Computing",
    "url": "https://www.khanacademy.org/computing"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Kompyuter ishining to'g'ri tartibi qaysi?",
     "options": [
      "Chiqish → kirish → qayta ishlash",
      "Kirish → qayta ishlash → chiqish",
      "Qayta ishlash → chiqish → kirish",
      "Saqlash → o'chirish → kirish"
     ],
     "correctIndex": 1,
     "explanation": "Avval ma'lumot kiritiladi, keyin qayta ishlanadi va natija chiqariladi. Kerak bo'lsa, ma'lumot saqlanadi ham."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Quyidagilardan qaysi biri ham kompyuter hisoblanadi?",
     "options": [
      "Smartfon",
      "Oddiy qog'oz daftar",
      "Qalam",
      "Stol"
     ],
     "correctIndex": 0,
     "explanation": "Smartfon ma'lumot qabul qiladi, qayta ishlaydi, saqlaydi va natija chiqaradi — demak u ham kompyuter."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Kompyuter o'zi mustaqil o'ylaydi va dasturda yozilmagan ishlarni ham bajaradi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Kompyuter juda tez, lekin faqat dasturda yozilgan buyruqlarni bajaradi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Kalkulyatorda 2 + 3 ni hisoblaganda \"qayta ishlash\" bosqichi qaysi?",
     "options": [
      "Tugmalarni bosish",
      "2 va 3 ni qo'shish",
      "Ekranda 5 ko'rinishi",
      "Kalkulyatorni yoqish"
     ],
     "correctIndex": 1,
     "explanation": "Tugmalar — kirish, qo'shish amali — qayta ishlash, ekrandagi 5 — chiqish."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Ingliz tilida \"kirish\" (ma'lumot kiritish) so'zi qanday yoziladi?",
     "acceptedAnswers": [
      "input"
     ],
     "explanation": "Input — kirish, output — chiqish. Bu so'zlar dasturlashda juda ko'p ishlatiladi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Suratning galereyaga yozilishi kompyuter ishining qaysi bosqichi?",
     "options": [
      "Kirish",
      "Saqlash",
      "Chiqish",
      "Qayta ishlash"
     ],
     "correctIndex": 1,
     "explanation": "Ma'lumot keyin ham kerak bo'lishi uchun xotiraga yoziladi, bu saqlash bosqichi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Quyidagilardan qaysi biri kirish (input) bosqichiga misol bo'ladi?",
     "options": [
      "Karnaydan ovoz chiqishi",
      "Printerdan qog'oz chiqishi",
      "Mikrofonga gapirish",
      "Ekranda rasm ko'rinishi"
     ],
     "correctIndex": 2,
     "explanation": "Mikrofon orqali kompyuterga ma'lumot beriladi. Qolganlari chiqish."
    },
    {
     "id": "q8",
     "type": "true_false",
     "prompt": "Computer Science va dasturlash bir xil narsa.",
     "correctIndex": 1,
     "explanation": "Dasturlash Computer Science ning faqat bir qismi. Bu fan ma'lumotlarni saqlash, uzatish va himoya qilishni ham o'rganadi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Dasturda xato bo'lsa, kompyuter nima qiladi?",
     "options": [
      "Xato buyruqni ham aynan bajaradi",
      "Foydalanuvchidan maslahat so'raydi",
      "Ishlashdan bosh tortadi",
      "Xatoni o'zi tuzatadi"
     ],
     "correctIndex": 0,
     "explanation": "Kompyuter o'zi o'ylamaydi. U dasturda nima yozilgan bo'lsa, shuni bajaradi."
    },
    {
     "id": "q10",
     "type": "short_answer",
     "prompt": "Ingliz tilida \"chiqish\" (natija chiqarish) so'zi qanday yoziladi?",
     "acceptedAnswers": [
      "output"
     ],
     "explanation": "Output: chiqish, input: kirish."
    }
   ]
  },
  "content": "## Kompyuter nima?\n\n**Kompyuter** — ma'lumotni qabul qiladigan, uni dastur bo'yicha qayta ishlaydigan, saqlaydigan va natija chiqaradigan elektron qurilma.\n\n\"Kompyuter\" desak, ko'z oldimizga monitor va klaviatura keladi. Lekin atrofimizda kompyuterlar juda ko'p:\n\n- smartfon va planshet;\n- noutbuk va stol kompyuteri;\n- aqlli soat;\n- o'yin pristavkasi;\n- bankomat, kassa apparati;\n- hatto zamonaviy kir yuvish mashinasi va avtomobil ichida ham kichik kompyuterlar bor.\n\nUlarning hammasi bir xil printsip asosida ishlaydi.\n\n## Kompyuter ishining to'rt bosqichi\n\nHar qanday kompyuter quyidagi sxemada ishlaydi:\n\n```text\n  KIRISH   →   QAYTA ISHLASH   →   CHIQISH\n (Input)       (Processing)        (Output)\n                    ↕\n                SAQLASH\n               (Storage)\n```\n\n### 1. Kirish (Input)\n\nKompyuterga ma'lumot beriladi: klaviaturada yozish, sichqonchani bosish, ekranga tegish, mikrofonga gapirish, kamera bilan suratga olish.\n\n### 2. Qayta ishlash (Processing)\n\nKompyuter ma'lumot ustida amal bajaradi: hisoblaydi, solishtiradi, saralaydi. Bu ishni **protsessor** qiladi, u haqida keyingi darslarda gaplashamiz.\n\n### 3. Saqlash (Storage)\n\nMa'lumot keyinroq ham kerak bo'lsa, xotiraga yoziladi: suratlar, hujjatlar, o'yindagi natijalar.\n\n### 4. Chiqish (Output)\n\nNatija bizga ko'rsatiladi: ekranda tasvir, karnaydan ovoz, printerdan qog'oz.\n\n## Misol: telefonda surat olish\n\n| Bosqich | Nima bo'ladi |\n| --- | --- |\n| Kirish | Kamera yorug'likni qabul qiladi, siz tugmani bosasiz |\n| Qayta ishlash | Telefon rasmni tiniqlashtiradi, ranglarni to'g'rilaydi |\n| Saqlash | Surat galereyaga yoziladi |\n| Chiqish | Surat ekranda ko'rinadi |\n\n## Kompyuter \"aqlli\"mi?\n\nKompyuter bir soniyada milliardlab amal bajaradi. Lekin u **o'zi o'ylamaydi**: faqat odamlar yozgan buyruqlarni — **dasturlarni** — bajaradi.\n\nMasalan, kalkulyator ilovasi 2 + 3 = 5 ekanini \"bilmaydi\". Unga \"ikki sonni qo'sh\" degan buyruq yozilgan, xolos. Agar dasturda xato bo'lsa, kompyuter xatoni ham juda tez va aniq bajaradi!\n\nShuning uchun kompyuterning kuchi — dasturni yozgan odamning bilimiga bog'liq.\n\n## Computer Science nima?\n\n**Computer Science (kompyuter fanlari, informatika)** — kompyuterlar va ular yordamida masalalarni hal qilishni o'rganadigan fan. U quyidagi savollarga javob izlaydi:\n\n- Kompyuter ichida nima bor va u qanday ishlaydi?\n- Ma'lumotni qanday saqlash va uzatish mumkin?\n- Masalani qanday qilib eng tez yechish mumkin?\n- Kompyuterlar internet orqali qanday \"gaplashadi\"?\n- Ma'lumotlarni qanday himoya qilish kerak?\n\nComputer Science faqat dasturlash emas. Dasturlash uning bir qismi, xuddi matematikada hisoblash faqat bir qism bo'lganidek.\n\n## Xulosa\n\n- Kompyuter ma'lumotni qabul qiladi, qayta ishlaydi, saqlaydi va natija chiqaradi.\n- Telefon, aqlli soat, bankomat — ham kompyuter.\n- Kompyuter o'zi o'ylamaydi, faqat dastur buyruqlarini bajaradi.\n- Computer Science — kompyuterlar va ular yordamida masala yechish haqidagi fan.\n",
  "exercises": "1. Uyingizdagi kamida 5 ta qurilmani yozing, ichida kompyuter bor deb o'ylaysizmi? Nega?\n2. Bankomatdan pul yechish jarayonini kirish, qayta ishlash, saqlash va chiqish bosqichlariga ajrating.\n3. Telefoningizda xabar yuborishda qaysi qismlar kirish, qaysilari chiqish vazifasini bajaradi?\n4. **O'ylab ko'ring:** nima uchun \"kompyuter xato qildi\" deyish har doim ham to'g'ri emas?\n5. Musiqa tinglash jarayonini kirish, qayta ishlash, saqlash va chiqish bosqichlariga ajratib jadval tuzing.\n6. Quyidagilarni kirish yoki chiqishga ajrating: klaviaturada yozish, printerdan qog'oz chiqishi, ekranga tegish, karnay ovozi, kamera.\n7. O'yin o'ynayotganda to'rt bosqichning har biriga bittadan misol yozing.\n8. Kalkulyator 7 × 8 ni hisoblaganda har bir bosqichda nima bo'lishini yozing.\n9. Ko'chada yoki do'konda ko'rgan 3 ta qurilmani yozing, ularning ichida kompyuter bor. Ular qanday ma'lumot qabul qiladi?\n10. Computer Science javob izlaydigan savollardan qaysi biri sizga eng qiziq? Sababini 2–3 gapda yozing."
 },
 {
  "id": "cs-hardware-software",
  "module": "csf-hardware",
  "title": "Apparat va dasturiy ta'minot (Hardware va Software)",
  "summary": "Kompyuter ikki qismdan iborat: qo'l bilan ushlash mumkin bo'lgan qurilmalar (hardware) va ularni boshqaradigan dasturlar (software). Kirish va chiqish qurilmalarini, tizim va amaliy dasturlarni farqlashni o'rganasiz.",
  "objectives": [
   "Hardware va software farqini tushuntirish",
   "Kirish va chiqish qurilmalarini ajratish",
   "Tizim dasturlari va amaliy dasturlarni farqlash",
   "Ikkalasi bir-birisiz ishlay olmasligini tushunish"
  ],
  "tags": [
   "boshlang'ich",
   "hardware",
   "software",
   "qurilmalar"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 2,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "Khan Academy — Computers and the Internet",
    "url": "https://www.khanacademy.org/computing/computers-and-internet"
   }
  ],
  "references": [
   {
    "title": "CS50x (Harvard)",
    "url": "https://cs50.harvard.edu/x/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Quyidagilardan qaysi biri hardware (apparat)?",
     "options": [
      "Telegram ilovasi",
      "Klaviatura",
      "Windows",
      "Brauzer"
     ],
     "correctIndex": 1,
     "explanation": "Klaviaturani qo'l bilan ushlash mumkin — bu qurilma, ya'ni hardware. Qolganlari dasturlar."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Quyidagilardan qaysi biri chiqish (output) qurilmasi?",
     "options": [
      "Mikrofon",
      "Sichqoncha",
      "Printer",
      "Skaner"
     ],
     "correctIndex": 2,
     "explanation": "Printer natijani qog'ozga chiqaradi. Mikrofon, sichqoncha va skaner — kirish qurilmalari."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Operatsion tizim (masalan, Windows yoki Android) tizim dasturiga misol bo'ladi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Operatsion tizim butun kompyuterni boshqaradi va boshqa dasturlar uning ustida ishlaydi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Sensorli ekran (touchscreen) qanday qurilma?",
     "options": [
      "Faqat kirish",
      "Faqat chiqish",
      "Ham kirish, ham chiqish",
      "Saqlash qurilmasi"
     ],
     "correctIndex": 2,
     "explanation": "Sensorli ekran tasvirni ko'rsatadi (chiqish) va barmoq tegishini sezadi (kirish)."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Dasturiy ta'minot ingliz tilida qanday ataladi? (bitta so'z)",
     "acceptedAnswers": [
      "software"
     ],
     "explanation": "Software — dasturiy ta'minot, hardware — apparat ta'minoti."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Quyidagilardan qaysi biri amaliy dastur?",
     "options": [
      "Telegram",
      "Android",
      "Linux",
      "Protsessor"
     ],
     "correctIndex": 0,
     "explanation": "Telegram aniq bir ishni, xabar almashishni bajaradi. Linux va Android operatsion tizim, protsessor esa qurilma."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Kompyuter qismlarini bir-biriga bog'laydigan plata qanday ataladi?",
     "options": [
      "Proyektor",
      "Ona plata (motherboard)",
      "Operativ xotira (RAM)",
      "Operatsion tizim"
     ],
     "correctIndex": 1,
     "explanation": "Protsessor, RAM va doimiy xotira ona plata orqali bog'lanadi."
    },
    {
     "id": "q8",
     "type": "true_false",
     "prompt": "Skaner chiqish (output) qurilmasi hisoblanadi.",
     "correctIndex": 1,
     "explanation": "Skaner qog'ozdagi hujjatni kompyuterga o'tkazadi, demak u kirish qurilmasi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Klaviaturada harf bosilganda signalni qabul qilib, ochiq dasturga uzatadigan qism qaysi?",
     "options": [
      "Karnay",
      "Monitor",
      "Operatsion tizim",
      "Printer"
     ],
     "correctIndex": 2,
     "explanation": "Klaviatura signal yuboradi, operatsion tizim uni ochiq dasturga uzatadi, monitor esa harfni ko'rsatadi."
    },
    {
     "id": "q10",
     "type": "short_answer",
     "prompt": "Apparat ta'minoti (qurilmalar) ingliz tilida qanday ataladi? (bitta so'z)",
     "acceptedAnswers": [
      "hardware"
     ],
     "explanation": "Hardware: qurilmalar, software: dasturlar."
    }
   ]
  },
  "content": "## Ikki asosiy qism\n\nHar qanday kompyuter ikki qismdan iborat:\n\n| | Hardware (apparat ta'minoti) | Software (dasturiy ta'minot) |\n| --- | --- | --- |\n| Nima? | Fizik qurilmalar | Dasturlar va ma'lumotlar |\n| Ushlash mumkinmi? | Ha | Yo'q |\n| Misollar | Klaviatura, ekran, protsessor | Windows, Telegram, o'yinlar |\n| Buzilsa | Ta'mirlash yoki almashtirish kerak | Qayta o'rnatish yoki yangilash mumkin |\n\nOddiy o'xshatish: **hardware — tana, software — fikr**. Yoki: **hardware — pianino, software — notalar**. Pianinosiz notalar ovoz chiqarmaydi, notasiz pianino esa kuy chalmaydi.\n\n## Hardware: qurilmalar\n\n### Kirish qurilmalari (Input devices)\n\nKompyuterga ma'lumot kiritadi:\n\n- klaviatura — matn yozish;\n- sichqoncha va sensorli panel (touchpad) — ko'rsatish va bosish;\n- mikrofon — ovoz;\n- kamera — tasvir;\n- skaner — qog'ozdagi hujjatni kompyuterga o'tkazish.\n\n### Chiqish qurilmalari (Output devices)\n\nNatijani ko'rsatadi:\n\n- monitor (ekran) — tasvir;\n- karnay va quloqchin — ovoz;\n- printer — qog'ozga chop etish;\n- proyektor — tasvirni katta devorga tushirish.\n\n### Ham kirish, ham chiqish\n\nBa'zi qurilmalar ikkala vazifani bajaradi. Masalan, **sensorli ekran** tasvirni ko'rsatadi va barmoq tegishini sezadi.\n\n### Ichki qurilmalar\n\nKompyuter korpusi ichida eng muhim qismlar joylashgan: **protsessor (CPU)**, **operativ xotira (RAM)**, **doimiy xotira** (qattiq disk yoki SSD) va ularni bog'laydigan **ona plata (motherboard)**. Ular haqida keyingi darsda batafsil gaplashamiz.\n\n## Software: dasturlar\n\nDasturlar ikki katta guruhga bo'linadi.\n\n### 1. Tizim dasturlari\n\nKompyuterning o'zini boshqaradi. Eng asosiysi — **operatsion tizim**:\n\n- kompyuterlarda: Windows, macOS, Linux;\n- telefonlarda: Android, iOS.\n\nOperatsion tizimsiz kompyuter yoqiladi, lekin siz u bilan deyarli hech narsa qila olmaysiz.\n\n### 2. Amaliy dasturlar (ilovalar)\n\nFoydalanuvchining aniq bir ishini bajaradi:\n\n- brauzerlar (Chrome, Firefox) — internet sahifalarini ochish;\n- messenjerlar (Telegram) — xabar almashish;\n- matn muharrirlari (Word, Google Docs) — hujjat yozish;\n- o'yinlar, musiqa va video dasturlari.\n\nTelefondagi \"ilova\" (app) so'zi ham amaliy dastur degani.\n\n## Ular qanday birga ishlaydi?\n\nSiz klaviaturada `A` harfini bossangiz:\n\n1. **Hardware (klaviatura)** bosilgan tugma haqida signal yuboradi.\n2. **Software (operatsion tizim)** signalni qabul qilib, uni ochiq dasturga uzatadi.\n3. **Software (matn muharriri)** harfni hujjatga qo'shadi.\n4. **Hardware (monitor)** `A` harfini ekranda ko'rsatadi.\n\nBitta oddiy harf uchun ham apparat va dastur birga ishlaydi.\n\n## Xulosa\n\n- Hardware — qo'l bilan ushlash mumkin bo'lgan qurilmalar, software — dasturlar.\n- Kirish qurilmalari ma'lumot kiritadi, chiqish qurilmalari natijani ko'rsatadi.\n- Tizim dasturlari (operatsion tizim) kompyuterni boshqaradi, amaliy dasturlar aniq ishni bajaradi.\n- Hardware va software bir-birisiz ishlay olmaydi.\n",
  "exercises": "1. Xonangizdagi texnikani ko'rib chiqing va 5 ta kirish hamda 5 ta chiqish qurilmasini yozing.\n2. Telefoningizdagi 5 ta ilovani yozing va ular nima ish bajarishini bir gapda tushuntiring.\n3. Quyidagilarni hardware va software ga ajrating: monitor, YouTube ilovasi, Android, quloqchin, Chrome, protsessor, kalkulyator ilovasi.\n4. **O'ylab ko'ring:** \"Telefonim sekin ishlayapti\" — bu hardware muammosimi yoki software? Ikkala variantga misol keltiring.\n5. Quyidagilarni tizim dasturi va amaliy dasturga ajrating: Windows, Chrome, iOS, Word, Linux, Telegram.\n6. Ham kirish, ham chiqish vazifasini bajaradigan qurilmaga misol toping va sababini tushuntiring.\n7. \"Hardware pianino, software notalar\" o'xshatishiga o'xshash yana bitta o'xshatish o'ylab toping.\n8. Videoqo'ng'iroq paytida qaysi kirish va qaysi chiqish qurilmalari ishlashini yozing.\n9. Siz sichqonchani bosganingizda ilova ochilishigacha nima bo'lishini 4 qadamda yozing.\n10. Qurilma buzilsa va dastur buzilsa, nima qilish kerak? Har biriga bitta misol bilan solishtiring."
 },
 {
  "id": "cs-cpu-ram-storage",
  "module": "csf-hardware",
  "title": "Protsessor, operativ xotira va doimiy xotira",
  "summary": "Kompyuterning \"miyasi\" — protsessor (CPU), \"ish stoli\" — operativ xotira (RAM) va \"shkafi\" — doimiy xotira (SSD/HDD). Ularning vazifasini oshxona o'xshatishi orqali tushunasiz va nima uchun kompyuter o'chganda RAM dagi ma'lumot yo'qolishini bilib olasiz.",
  "objectives": [
   "CPU, RAM va doimiy xotira vazifalarini tushuntirish",
   "RAM va doimiy xotira farqini bilish",
   "HDD va SSD farqini umumiy tushunish",
   "Kompyuter xususiyatlarini (RAM 8 GB, SSD 256 GB kabi) o'qiy olish"
  ],
  "tags": [
   "boshlang'ich",
   "cpu",
   "ram",
   "ssd",
   "xotira"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 3,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "Khan Academy — Computers and the Internet",
    "url": "https://www.khanacademy.org/computing/computers-and-internet"
   }
  ],
  "references": [
   {
    "title": "CS50x (Harvard)",
    "url": "https://cs50.harvard.edu/x/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Kompyuterda barcha hisob-kitoblarni qaysi qism bajaradi?",
     "options": [
      "RAM",
      "Protsessor (CPU)",
      "Monitor",
      "SSD"
     ],
     "correctIndex": 1,
     "explanation": "Protsessor (CPU) — kompyuterning \"miyasi\": u buyruqlarni bajaradi va hisoblaydi."
    },
    {
     "id": "q2",
     "type": "true_false",
     "prompt": "Kompyuter o'chirilganda RAM dagi ma'lumotlar o'chib ketadi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. RAM — vaqtinchalik xotira, u faqat tok bo'lganda ma'lumot saqlaydi. Shuning uchun hujjatni saqlash (Save) kerak."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Suratlaringiz va o'rnatilgan dasturlar qayerda doimiy saqlanadi?",
     "options": [
      "RAM da",
      "Protsessorda",
      "SSD yoki HDD da",
      "Klaviaturada"
     ],
     "correctIndex": 2,
     "explanation": "SSD va HDD — doimiy xotira: ma'lumot kompyuter o'chganda ham saqlanib qoladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Oshxona o'xshatishida RAM nimaga to'g'ri keladi?",
     "options": [
      "Oshpaz",
      "Ish stoli",
      "Muzlatgich va shkaf",
      "Retsept"
     ],
     "correctIndex": 1,
     "explanation": "RAM — ish stoli: hozir ishlatilayotgan narsalar shu yerda turadi. Oshpaz — CPU, shkaf — doimiy xotira, retsept — dastur."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Operativ xotiraning inglizcha qisqartmasini yozing (3 harf).",
     "acceptedAnswers": [
      "RAM"
     ],
     "explanation": "RAM — Random Access Memory, ya'ni operativ (tezkor) xotira."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Protsessor tezligi qaysi birlikda o'lchanadi?",
     "options": [
      "Gigagerts (GHz)",
      "Gigabayt (GB)",
      "Mbit/s",
      "Megapiksel (MP)"
     ],
     "correctIndex": 0,
     "explanation": "GHz tezlikni, GB esa xotira hajmini bildiradi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "4 yadroli protsessor oshxona o'xshatishida nimani bildiradi?",
     "options": [
      "4 ta muzlatgich",
      "4 ta retsept",
      "4 ta ish stoli",
      "Ishlayotgan 4 ta oshpaz"
     ],
     "correctIndex": 3,
     "explanation": "Har bir yadroni alohida oshpaz deb tasavvur qilish mumkin."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "SSD ning HDD dan asosiy afzalligi qaysi?",
     "options": [
      "Bir xil hajmda arzonroq",
      "Ichida magnit disk aylanadi",
      "Ancha tez ishlaydi",
      "Tok o'chsa tozalanadi"
     ],
     "correctIndex": 2,
     "explanation": "SSD da harakatlanuvchi qism yo'q va u HDD dan ancha tez. Narxi esa odatda qimmatroq."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "Hujjatni saqlash (Save) uni RAM dan doimiy xotiraga yozish degani.",
     "correctIndex": 0,
     "explanation": "Ochiq hujjat RAM da turadi. Saqlagandan keyin u doimiy xotirada qoladi."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Bir vaqtda juda ko'p dastur ochilsa va RAM yetmasa nima bo'ladi?",
     "options": [
      "Suratlar o'chib ketadi",
      "Protsessor yadrolari ko'payadi",
      "Ekran kattalashadi",
      "Kompyuter sekinlashadi"
     ],
     "correctIndex": 3,
     "explanation": "Ish stoli to'lib ketgandek bo'ladi: kompyuter sekinroq ishlaydi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "\"CPU: 8 yadro, 3.2 GHz · RAM: 8 GB · SSD: 512 GB\" yozuvida fayllar uchun joy qaysi?",
     "options": [
      "512 GB",
      "3.2 GHz",
      "8 GB",
      "8 yadro"
     ],
     "correctIndex": 0,
     "explanation": "SSD doimiy xotira, fayllar va dasturlar shu yerda saqlanadi."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Markaziy protsessorning inglizcha qisqartmasini yozing (3 harf).",
     "acceptedAnswers": [
      "CPU"
     ],
     "explanation": "CPU: Central Processing Unit, markaziy protsessor."
    }
   ]
  },
  "content": "## Oshxona o'xshatishi\n\nKompyuter ichidagi uchta asosiy qismni tushunish uchun oshxonani tasavvur qiling:\n\n| Oshxonada | Kompyuterda | Vazifasi |\n| --- | --- | --- |\n| Oshpaz | **Protsessor (CPU)** | Ishni bajaradi |\n| Ish stoli | **Operativ xotira (RAM)** | Hozir kerakli narsalar turadi |\n| Muzlatgich va shkaf | **Doimiy xotira (SSD/HDD)** | Hamma narsa uzoq saqlanadi |\n| Retsept | **Dastur** | Nima qilishni aytadi |\n\nOvqat tayyorlash uchun oshpaz kerakli mahsulotlarni shkafdan olib, stolga qo'yadi va ular bilan ishlaydi. Kompyuter ham xuddi shunday: dasturni doimiy xotiradan RAM ga yuklaydi va protsessor u bilan ishlaydi.\n\n## Protsessor (CPU) — \"miya\"\n\n**CPU (Central Processing Unit)** — markaziy protsessor. U:\n\n- dastur buyruqlarini birma-bir bajaradi;\n- hisoblaydi (qo'shish, ko'paytirish, solishtirish);\n- boshqa qismlar ishini boshqaradi.\n\nZamonaviy protsessor bir soniyada **milliardlab** oddiy amal bajaradi. Uning tezligi **gigagerts (GHz)** da o'lchanadi.\n\nKo'pchilik protsessorlarda bir nechta **yadro** (core) bor. Har bir yadroni alohida oshpaz deb tasavvur qiling: 4 yadroli protsessor — bir vaqtda ishlaydigan 4 ta oshpaz.\n\n## Operativ xotira (RAM) — \"ish stoli\"\n\n**RAM (Random Access Memory)** — tezkor, lekin **vaqtinchalik** xotira. Unda hozir ochiq turgan narsalar saqlanadi: ishga tushirilgan dasturlar, ochiq hujjatlar, brauzerdagi sahifalar.\n\nRAM ning ikki muhim xususiyati:\n\n1. **Juda tez.** Protsessor undan ma'lumotni darhol oladi.\n2. **Tok o'chsa, tozalanadi.** Kompyuter o'chirilsa yoki tok uzilsa, RAM dagi hamma narsa yo'qoladi.\n\nShuning uchun hujjat ustida ishlaganda vaqti-vaqti bilan **Saqlash (Save)** tugmasini bosish kerak. Saqlash — hujjatni RAM dan doimiy xotiraga yozish degani.\n\n**RAM qancha ko'p bo'lsa, stol shuncha katta.** Bir vaqtning o'zida ko'p dastur ochsangiz va RAM yetmasa, kompyuter sekinlashadi: oshpazning stoli to'lib ketgandek.\n\n## Doimiy xotira — \"shkaf\"\n\nDoimiy xotirada ma'lumot kompyuter o'chganda ham **saqlanib qoladi**: operatsion tizim, o'rnatilgan dasturlar, suratlar, hujjatlar, videolar.\n\nIkki asosiy turi bor:\n\n| | HDD (qattiq disk) | SSD |\n| --- | --- | --- |\n| Qanday ishlaydi | Ichida aylanadigan magnit disklar bor | Harakatlanuvchi qismlari yo'q, mikrosxemalar |\n| Tezligi | Sekinroq | Ancha tez |\n| Narxi | Bir xil hajm uchun arzonroq | Qimmatroq |\n| Zarbaga chidamlilik | Pastroq | Yuqoriroq |\n\nTelefonlardagi xotira ham SSD ga o'xshash mikrosxemalardan iborat.\n\n## RAM va doimiy xotira farqi\n\n| | RAM | Doimiy xotira (SSD/HDD) |\n| --- | --- | --- |\n| Tezligi | Juda tez | Sekinroq |\n| Tok o'chsa | Ma'lumot yo'qoladi | Ma'lumot saqlanadi |\n| Odatiy hajmi | Bir necha GB | Yuzlab GB va undan ko'p |\n| Nima saqlanadi | Hozir ochiq narsalar | Hamma fayl va dasturlar |\n\n## Kompyuter xususiyatlarini o'qish\n\nDo'konda shunday yozuvni ko'rasiz: **\"CPU: 8 yadro, 3.2 GHz · RAM: 8 GB · SSD: 512 GB\"**.\n\n- **8 yadro, 3.2 GHz** — protsessorda 8 ta \"oshpaz\" bor, ular juda tez ishlaydi;\n- **RAM: 8 GB** — ish stoli hajmi;\n- **SSD: 512 GB** — shkaf hajmi, ya'ni fayllar uchun joy.\n\nGB (gigabayt) nima ekanini keyingi darslarning birida — \"Bit va bayt\" mavzusida batafsil o'rganamiz.\n\n## Xulosa\n\n- **CPU** — buyruqlarni bajaradi va hisoblaydi.\n- **RAM** — tez, lekin vaqtinchalik xotira: hozir ochiq narsalar uchun.\n- **SSD/HDD** — doimiy xotira: fayllar va dasturlar kompyuter o'chganda ham saqlanadi.\n- Hujjatni saqlash — uni RAM dan doimiy xotiraga yozish.\n",
  "exercises": "1. O'z kompyuteringiz yoki telefoningiz sozlamalaridan RAM va xotira hajmini toping (telefonda: Sozlamalar → Telefon haqida).\n2. Nima uchun tok to'satdan o'chsa, saqlanmagan hujjat yo'qoladi? O'z so'zlaringiz bilan tushuntiring.\n3. Oshxona o'xshatishini o'zingizcha boshqa narsaga almashtiring. Masalan: kutubxona, maktab yoki ustaxona.\n4. Ikki noutbuk bor: biri \"RAM 4 GB, HDD 1 TB\", ikkinchisi \"RAM 16 GB, SSD 512 GB\". Qaysi biri tezroq ishlashi mumkin va nima uchun?\n5. RAM va doimiy xotirani 4 ta belgi bo'yicha solishtiruvchi jadval tuzing: tezligi, hajmi, tok o'chganda nima bo'lishi, nima saqlanishi.\n6. Dasturni ochganingizda u qayerdan qayerga yuklanadi? Jarayonni 3 qadamda yozing.\n7. Internetdagi do'kondan bitta noutbukni tanlang va uning CPU, RAM, SSD ko'rsatkichlarini yozib, har birini tushuntiring.\n8. Quyidagilar qayerda turadi: ochiq brauzer sahifasi, kechagi surat, o'rnatilgan o'yin, hozir yozayotgan, lekin saqlanmagan matn?\n9. Do'stingiz surat va video saqlash uchun noutbuk olmoqchi. Unga qaysi ko'rsatkich muhimroq va nega?\n10. HDD va SSD dan har birining bitta afzalligi va bitta kamchiligini yozing."
 },
 {
  "id": "cs-operating-system",
  "module": "csf-hardware",
  "title": "Operatsion tizim, fayl va papkalar",
  "summary": "Operatsion tizim (Windows, macOS, Linux, Android, iOS) nima ish qiladi va nega usiz kompyuterdan foydalanib bo'lmaydi? Fayl, papka, fayl kengaytmasi va fayl yo'li (path) tushunchalarini o'rganasiz.",
  "objectives": [
   "Operatsion tizim vazifalarini tushuntirish",
   "Mashhur operatsion tizimlarni bilish",
   "Fayl va papka farqini tushunish",
   "Fayl kengaytmalarini (.txt, .jpg, .mp3, .py) tanish"
  ],
  "tags": [
   "boshlang'ich",
   "operatsion tizim",
   "fayl",
   "papka"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 4,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "Khan Academy — Computers and the Internet",
    "url": "https://www.khanacademy.org/computing/computers-and-internet"
   }
  ],
  "references": [
   {
    "title": "CS50x (Harvard)",
    "url": "https://cs50.harvard.edu/x/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Quyidagilardan qaysi biri operatsion tizim EMAS?",
     "options": [
      "Windows",
      "Android",
      "Google Chrome",
      "Linux"
     ],
     "correctIndex": 2,
     "explanation": "Google Chrome — brauzer, ya'ni amaliy dastur. Windows, Android va Linux — operatsion tizimlar."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`dars.mp3` faylida, katta ehtimol bilan, nima bor?",
     "options": [
      "Rasm",
      "Ovoz (musiqa)",
      "Matn hujjati",
      "Python dasturi"
     ],
     "correctIndex": 1,
     "explanation": "`.mp3` kengaytmasi audio (ovozli) faylni bildiradi."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Papka ichida boshqa papkalar ham bo'lishi mumkin.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Papkalar ichma-ich joylashib, daraxtsimon tuzilma hosil qiladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Operatsion tizimning vazifasi qaysi?",
     "options": [
      "Faqat internetga ulanish",
      "Kompyuter qurilmalari va dasturlarini boshqarish",
      "Faqat o'yin o'ynash",
      "Faqat matn yozish"
     ],
     "correctIndex": 1,
     "explanation": "Operatsion tizim protsessor, xotira, fayllar va qurilmalarni boshqaradi hamda boshqa dasturlarga ishlash imkonini beradi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Python dasturi fayllari qaysi kengaytma bilan saqlanadi? (nuqtasiz yozing)",
     "acceptedAnswers": [
      "py",
      ".py"
     ],
     "explanation": "Python fayllari `.py` bilan tugaydi, masalan `salom.py`."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "`surat.jpg` faylining kengaytmasi qaysi?",
     "options": [
      "surat.",
      ".jpg",
      "jpg.surat",
      "surat"
     ],
     "correctIndex": 1,
     "explanation": "Kengaytma nuqtadan keyingi qism, u fayl turini bildiradi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Notanish odamdan `sovga.exe` fayli keldi. Nima qilish to'g'ri?",
     "options": [
      "Do'stlarga yuborish",
      "Nomini o'zgartirib ochish",
      "Ochib, nima ekanini ko'rish",
      "Ochmaslik va o'chirib tashlash"
     ],
     "correctIndex": 3,
     "explanation": "`.exe` ishga tushiriladigan dastur. Notanish manbadan kelgani qurilmangizga zarar yetkazishi mumkin."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Fayl yo'li (path) nima?",
     "options": [
      "Faylni ochadigan dastur",
      "Fayl yaratilgan sana",
      "Faylning hajmi",
      "Faylning to'liq manzili"
     ],
     "correctIndex": 3,
     "explanation": "Yo'l papkadan papkaga o'tib, faylgacha olib boradi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Smartfonlarda ishlatiladigan operatsion tizimlar qatori qaysi?",
     "options": [
      "Android va iOS",
      "Windows va Word",
      "Chrome va Firefox",
      "macOS va Telegram"
     ],
     "correctIndex": 0,
     "explanation": "Android va iOS telefonlar uchun operatsion tizimlar."
    },
    {
     "id": "q10",
     "type": "true_false",
     "prompt": "Android uchun tayyorlangan ilovani iPhone'ga to'g'ridan-to'g'ri o'rnatish mumkin.",
     "correctIndex": 1,
     "explanation": "Dastur har bir operatsion tizim uchun alohida tayyorlanadi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Quyidagi fayl nomlaridan qaysi biri eng ma'noli?",
     "options": [
      "yangi.docx",
      "hujjat1.docx",
      "aaa.docx",
      "fizika_referat_2026.docx"
     ],
     "correctIndex": 3,
     "explanation": "Ma'noli nom faylni keyin tez topishga yordam beradi."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Papkalarning ichma-ich joylashgan tuzilmasi nima deb ataladi? (bitta so'z)",
     "acceptedAnswers": [
      "daraxt",
      "tree",
      "daraxtsimon"
     ],
     "explanation": "Eng yuqori papka ildiz, ichidagilar esa shoxlarga o'xshaydi, shuning uchun u daraxt deyiladi."
    }
   ]
  },
  "content": "## Operatsion tizim nima?\n\n**Operatsion tizim (OT)** — kompyuterni yoqqaningizdan keyin birinchi ishga tushadigan va butun kompyuterni boshqaradigan asosiy dastur.\n\nUni **maktab direktori** deb tasavvur qiling. Direktor o'zi dars bermaydi, lekin u bo'lmasa, maktab ishlamaydi: kim qaysi xonada dars o'tishi, qachon tanaffus bo'lishi, kim nimaga mas'ulligi — hammasini u tartibga soladi.\n\nOperatsion tizim ham:\n\n- **protsessor vaqtini** dasturlar o'rtasida taqsimlaydi;\n- **xotirani** boshqaradi: qaysi dasturga qancha RAM berishni hal qiladi;\n- **fayllarni** saqlaydi va tartibda ushlaydi;\n- **qurilmalar** bilan ishlaydi: klaviatura, ekran, printer, Wi-Fi;\n- foydalanuvchiga qulay **interfeys** beradi: oynalar, ikonkalar, menyular.\n\n## Mashhur operatsion tizimlar\n\n| Qurilma | Operatsion tizimlar |\n| --- | --- |\n| Kompyuter va noutbuk | Windows, macOS, Linux |\n| Smartfon va planshet | Android, iOS (iPadOS) |\n| Serverlar (internet saytlari ishlaydigan kompyuterlar) | Ko'pincha Linux |\n\nBir xil dastur turli operatsion tizimlar uchun alohida tayyorlanadi. Shuning uchun Android ilovasini iPhone'ga to'g'ridan-to'g'ri o'rnatib bo'lmaydi.\n\n## Fayl nima?\n\n**Fayl** — doimiy xotirada saqlanadigan, nomga ega bo'lgan ma'lumot bo'lagi. Har bir surat, qo'shiq, hujjat va dastur — alohida fayl.\n\nFayl nomi odatda ikki qismdan iborat:\n\n```text\nuy_vazifasi.docx\n└────┬────┘ └┬─┘\n    nom    kengaytma\n```\n\n**Kengaytma** — nuqtadan keyingi qism. U faylda qanday ma'lumot borligini va uni qaysi dastur ochishini bildiradi.\n\n| Kengaytma | Turi | Misol |\n| --- | --- | --- |\n| `.txt` | Oddiy matn | `eslatma.txt` |\n| `.docx` | Word hujjati | `referat.docx` |\n| `.pdf` | PDF hujjat | `kitob.pdf` |\n| `.jpg`, `.png` | Rasm | `surat.jpg` |\n| `.mp3` | Audio | `qo'shiq.mp3` |\n| `.mp4` | Video | `dars.mp4` |\n| `.py` | Python dasturi | `salom.py` |\n| `.exe` | Windows dasturi (ishga tushiriladigan) | `setup.exe` |\n\n⚠️ **Xavfsizlik maslahati:** notanish odamlardan kelgan `.exe` yoki Android'dagi `.apk` fayllarni ochmang. Ular kompyuter yoki telefoningizga zarar yetkazishi mumkin.\n\n## Papka nima?\n\n**Papka (folder, katalog)** — fayllarni guruhlab saqlash uchun \"quti\". Papka ichida fayllar va boshqa papkalar bo'lishi mumkin.\n\n```text\nHujjatlar/\n├── Maktab/\n│   ├── Matematika/\n│   │   └── uy_vazifasi.docx\n│   └── Informatika/\n│       └── salom.py\n└── Suratlar/\n    └── sayohat.jpg\n```\n\nBunday ichma-ich tuzilma **daraxt** deb ataladi: eng yuqori papka — ildiz, ichidagilar — shoxlar.\n\n## Fayl yo'li (path)\n\nFaylning to'liq manzili **yo'l (path)** deyiladi:\n\n- Windows'da: `C:\\Users\\Ali\\Hujjatlar\\Maktab\\Informatika\\salom.py`\n- macOS va Linux'da: `/home/ali/Hujjatlar/Maktab/Informatika/salom.py`\n\nYo'l — papkadan papkaga o'tib, faylgacha yetib boradigan \"manzil\". Xuddi \"Toshkent shahri, Chilonzor tumani, 5-uy\" kabi.\n\n## Tartib nima uchun muhim?\n\nFayllar ko'payib ketganda kerakli faylni topish qiyinlashadi. Yaxshi odatlar:\n\n- har bir fan yoki loyiha uchun alohida papka oching;\n- fayllarga **ma'noli nom** bering: `hujjat1.docx` emas, `fizika_referat_2026.docx`;\n- muhim fayllarning **zaxira nusxasini** saqlang: fleshkada yoki bulutli xotirada.\n\n## Xulosa\n\n- Operatsion tizim — kompyuterni boshqaradigan asosiy dastur: Windows, macOS, Linux, Android, iOS.\n- Fayl — nomlangan ma'lumot, kengaytmasi uning turini bildiradi.\n- Papka — fayllarni guruhlaydigan quti, papkalar ichma-ich joylashadi.\n- Yo'l (path) — faylning to'liq manzili.\n",
  "exercises": "1. Kompyuteringiz yoki telefoningizda qaysi operatsion tizim o'rnatilganini aniqlang.\n2. Kompyuteringizda `Informatika` nomli papka yarating, ichida `Darslar` papkasini oching va unga `birinchi_dars.txt` faylini saqlang. Shu faylning to'liq yo'lini yozing.\n3. Kompyuteringiz yoki telefoningizdan turli kengaytmali 5 ta fayl toping va ular qanday fayl ekanini yozing.\n4. **O'ylab ko'ring:** nima uchun operatsion tizim bir vaqtda ochilgan ko'p dasturlarga protsessor vaqtini bo'lib berishi kerak?\n5. Quyidagi kengaytmalar qaysi turga tegishli: `.pdf`, `.mp4`, `.png`, `.txt`, `.py`, `.mp3`?\n6. Maktab fanlaringiz uchun papkalar daraxtini qog'ozda chizing: kamida 3 ta fan va har birida 2 ta papka bo'lsin.\n7. `C:\\Users\\Ali\\Hujjatlar\\Maktab\\Informatika\\salom.py` yo'lidagi fayl nomini, kengaytmasini va u turgan papkani yozing.\n8. Kompyuteringizdagi nomi tushunarsiz 3 ta faylga ma'noli nom bering.\n9. Operatsion tizimning 5 ta vazifasini yozing va har biriga bitta misol keltiring.\n10. Muhim 3 ta faylingizning zaxira nusxasini boshqa joyga saqlang. Qayerga va nega o'sha yerga saqlaganingizni yozing."
 },
 {
  "id": "cs-bits-bytes",
  "module": "csf-data",
  "title": "Bit va bayt: kompyuter ma'lumotni qanday saqlaydi?",
  "summary": "Kompyuter faqat ikki holatni — 0 va 1 ni tushunadi. Bit va bayt nima ekanini, matn, rasm va ovoz qanday qilib 0 va 1 larga aylanishini hamda KB, MB, GB, TB o'lchov birliklarini o'rganasiz.",
  "objectives": [
   "Bit va bayt nima ekanini tushuntirish",
   "Nima uchun kompyuter 0 va 1 dan foydalanishini tushunish",
   "KB, MB, GB, TB birliklarini taqqoslash",
   "Fayl hajmlarini taxminan baholay olish"
  ],
  "tags": [
   "boshlang'ich",
   "bit",
   "bayt",
   "ma'lumot",
   "xotira"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "Khan Academy — Computers and the Internet (Digital information)",
    "url": "https://www.khanacademy.org/computing/computers-and-internet"
   }
  ],
  "references": [
   {
    "title": "NIST — Prefixes for binary multiples",
    "url": "https://physics.nist.gov/cuu/Units/binary.html"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Bit qanday qiymatlarni qabul qiladi?",
     "options": [
      "0 dan 9 gacha",
      "Faqat 0 yoki 1",
      "Har qanday harf",
      "1 dan 8 gacha"
     ],
     "correctIndex": 1,
     "explanation": "Bit — ma'lumotning eng kichik birligi, u faqat 0 yoki 1 bo'lishi mumkin."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "1 baytda nechta bit bor?",
     "options": [
      "2",
      "4",
      "8",
      "10"
     ],
     "correctIndex": 2,
     "explanation": "1 bayt = 8 bit. Masalan, `01000001` — bitta bayt."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Qaysi birlik eng katta?",
     "options": [
      "Megabayt (MB)",
      "Kilobayt (KB)",
      "Terabayt (TB)",
      "Gigabayt (GB)"
     ],
     "correctIndex": 2,
     "explanation": "Tartib: bayt < KB < MB < GB < TB. Terabayt eng katta."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Rasm va musiqa ham kompyuterda oxir-oqibat 0 va 1 lar ko'rinishida saqlanadi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Kompyuterdagi barcha ma'lumot — matn, rasm, ovoz, video — 0 va 1 lar ketma-ketligi sifatida saqlanadi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "2 ta bit yordamida nechta turli kombinatsiya hosil qilish mumkin? (son bilan yozing)",
     "acceptedAnswers": [
      "4",
      "to'rt"
     ],
     "explanation": "00, 01, 10, 11 — jami 4 ta. Har bir yangi bit kombinatsiyalar sonini 2 baravar oshiradi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "3 ta bit bilan nechta turli kombinatsiya hosil bo'ladi?",
     "options": [
      "3",
      "9",
      "6",
      "8"
     ],
     "correctIndex": 3,
     "explanation": "Har bir yangi bit sonini 2 baravar oshiradi: 2 · 2 · 2 = 8."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bitta bayt nechta turli qiymatni ifodalay oladi?",
     "options": [
      "1024",
      "100",
      "256",
      "8"
     ],
     "correctIndex": 2,
     "explanation": "8 ta bit: 2 ning 8-darajasi, ya'ni 256."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Rasmni tashkil qiladigan eng mayda nuqta nima deb ataladi?",
     "options": [
      "Piksel",
      "Kadr",
      "Yadro",
      "Bayt"
     ],
     "correctIndex": 0,
     "explanation": "Rasm piksellardan iborat, har bir piksel rangi sonlar bilan yoziladi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Internet tezligi 80 Mbit/s. Bu soniyasiga taxminan necha megabayt?",
     "options": [
      "640 MB",
      "8 MB",
      "80 MB",
      "10 MB"
     ],
     "correctIndex": 3,
     "explanation": "1 bayt = 8 bit, shuning uchun 80 / 8 = 10 MB."
    },
    {
     "id": "q10",
     "type": "true_false",
     "prompt": "Internet tezligi odatda bitlarda, fayl hajmi esa baytlarda o'lchanadi.",
     "correctIndex": 0,
     "explanation": "Tezlik Mbit/s da, fayl hajmi MB da yoziladi. Farqi 8 baravar."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Butun dunyo alifbolari va emojilarni kodlash standarti qaysi?",
     "options": [
      "Gigabayt",
      "Wi-Fi",
      "Unicode",
      "Piksel"
     ],
     "correctIndex": 2,
     "explanation": "ASCII asosan lotin harflari uchun, Unicode esa barcha tillar uchun."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "2 baytda nechta bit bor? (son bilan yozing)",
     "acceptedAnswers": [
      "16",
      "o'n olti"
     ],
     "explanation": "1 bayt = 8 bit, 2 bayt = 16 bit."
    }
   ]
  },
  "content": "## Kompyuter faqat ikkita \"so'z\"ni biladi\n\nKompyuter ichida milliardlab mitti elektron kalitlar bor. Har bir kalit faqat ikki holatda bo'ladi:\n\n- tok **bor** → **1**;\n- tok **yo'q** → **0**.\n\nXuddi xonadagi chiroq kabi: yoqilgan yoki o'chirilgan, uchinchi holat yo'q.\n\nShuning uchun kompyuter barcha ma'lumotni faqat **0** va **1** yordamida saqlaydi. Bu **ikkilik (binar) tizim** deyiladi.\n\n## Bit — eng kichik bo'lak\n\n**Bit** (ingl. *binary digit* — ikkilik raqam) — ma'lumotning eng kichik birligi. Bitta bit **0** yoki **1** bo'ladi.\n\nBitta bit bilan faqat ikki narsani farqlash mumkin: \"ha/yo'q\", \"yoqilgan/o'chirilgan\". Lekin bitlarni birlashtirsak, imkoniyatlar tez ko'payadi:\n\n| Bitlar soni | Kombinatsiyalar | Soni |\n| --- | --- | --- |\n| 1 | 0, 1 | 2 |\n| 2 | 00, 01, 10, 11 | 4 |\n| 3 | 000, 001, …, 111 | 8 |\n| 8 | 00000000 … 11111111 | 256 |\n\nHar bir yangi bit kombinatsiyalar sonini **ikki baravar** oshiradi.\n\n## Bayt — 8 bit\n\n**1 bayt = 8 bit.** Masalan: `01001000`.\n\nBitta bayt 256 xil qiymatni ifodalay oladi. Bu bitta lotin harfini saqlash uchun yetarli.\n\n## Matn qanday saqlanadi?\n\nHar bir belgiga maxsus **son** biriktirilgan. Bu jadval **kodlash** (encoding) deyiladi. Masalan, keng tarqalgan ASCII jadvalida:\n\n| Belgi | Son | Ikkilik ko'rinishi |\n| --- | --- | --- |\n| `A` | 65 | `01000001` |\n| `B` | 66 | `01000010` |\n| `a` | 97 | `01100001` |\n\nDemak, `Salom` so'zi kompyuterda 5 ta baytdan iborat sonlar ketma-ketligi bo'lib saqlanadi.\n\nBugungi kunda butun dunyo tillari, jumladan o'zbek, rus, xitoy alifbolari va hatto emojilar ham **Unicode** standarti yordamida kodlanadi. Ba'zi belgilar uchun bir nechta bayt kerak bo'ladi.\n\n## Rasm va ovoz qanday saqlanadi?\n\n**Rasm** — juda ko'p mayda nuqtalardan iborat. Ular **piksel** deb ataladi. Har bir pikselning rangi sonlar bilan yoziladi: qancha qizil, qancha yashil, qancha ko'k. Sonlar esa — bitlar.\n\n**Ovoz** — havo tebranishi. Kompyuter uni bir soniyada minglab marta o'lchaydi va har bir o'lchovni son sifatida yozadi.\n\n**Video** — ketma-ket ko'rsatiladigan rasmlar va ovoz.\n\nXulosa: kompyuterda **hamma narsa sonlar**, sonlar esa **0 va 1** lar.\n\n## O'lchov birliklari\n\nMa'lumot ko'p bo'lgani uchun kattaroq birliklar ishlatiladi:\n\n| Birlik | Taxminiy hajm | Misol |\n| --- | --- | --- |\n| 1 bayt (B) | 8 bit | bitta lotin harfi |\n| 1 kilobayt (KB) | ~1 000 bayt | qisqa matnli fayl |\n| 1 megabayt (MB) | ~1 000 KB | bitta telefon surati: bir necha MB |\n| 1 gigabayt (GB) | ~1 000 MB | uzun film: bir necha GB |\n| 1 terabayt (TB) | ~1 000 GB | yuzlab filmlar |\n\n**1000 mi yoki 1024 mi?** Ikkalasi ham uchraydi. Kompyuter ikkilik tizimda ishlagani uchun ko'pincha 1 KB = 1024 bayt deb hisoblanadi. Disk ishlab chiqaruvchilari esa odatda 1000 dan foydalanadi. Shuning uchun \"512 GB\" lik disk kompyuterda biroz kamroq ko'rinishi mumkin. Boshlang'ich darajada \"taxminan 1000\" deb eslab qolish yetarli.\n\n## Bit va bayt: tezlik va hajm\n\nInternet tezligi odatda **bit**larda o'lchanadi: **Mbit/s** (megabit/soniya). Fayl hajmi esa **bayt**larda: **MB**.\n\n1 bayt = 8 bit bo'lgani uchun **100 Mbit/s** tezlik soniyasiga taxminan **12,5 MB** ma'lumot degani.\n\n## Xulosa\n\n- Kompyuter barcha ma'lumotni 0 va 1 lar bilan saqlaydi.\n- Bit — 0 yoki 1; bayt — 8 bit.\n- Matn, rasm, ovoz va video — hammasi sonlarga, sonlar esa bitlarga aylanadi.\n- Birliklar: bayt → KB → MB → GB → TB, har biri oldingisidan taxminan 1000 marta katta.\n",
  "exercises": "1. 3 ta bit bilan qancha kombinatsiya hosil bo'ladi? Ularning hammasini yozib chiqing.\n2. Telefoningizdagi bitta surat va bitta video hajmini toping. Ular necha MB?\n3. Telefon xotirangiz 64 GB. Har bir surat taxminan 4 MB bo'lsa, taxminan nechta surat sig'adi? (1 GB ≈ 1000 MB deb hisoblang.)\n4. Internet tezligi 80 Mbit/s. 100 MB lik faylni yuklab olish taxminan necha soniya davom etadi?\n5. Quyidagilarni kichigidan kattasiga tartiblang: 1 GB, 500 KB, 1 TB, 20 MB, 8 bit.\n6. `Salom` so'zi ASCII bo'yicha necha bayt va necha bit joy egallaydi?\n7. 4 ta bit bilan nechta kombinatsiya hosil bo'ladi? Avval hisoblang, keyin yozib tekshiring (javob: 16).\n8. Fleshka hajmi 32 GB. Har biri 2 GB lik filmlardan taxminan nechta sig'adi (javob: 16)?\n9. `A` harfi 65, `B` harfi 66 soni bilan kodlanadi. `D` va `F` harflarining sonini toping (javob: 68 va 70).\n10. 512 GB lik disk kompyuterda nega biroz kamroq ko'rinishini o'z so'zlaringiz bilan tushuntiring."
 },
 {
  "id": "cs-internet-basics",
  "module": "cn-basics",
  "title": "Internet nima va u qanday ishlaydi?",
  "summary": "Internet — bu dunyodagi millionlab kompyuterlarni bog'lab turgan ulkan tarmoq. Tarmoq, server va mijoz, IP manzil, sayt manzili (URL) va brauzer tushunchalarini oddiy misollar bilan o'rganasiz hamda sayt ochilganda nima sodir bo'lishini bilib olasiz.",
  "objectives": [
   "Tarmoq va internet nima ekanini tushuntirish",
   "Server va mijoz (client) farqini bilish",
   "IP manzil va sayt nomi (domen) vazifasini tushunish",
   "Brauzerda sayt ochilish jarayonini oddiy qadamlarda tasvirlash"
  ],
  "tags": [
   "boshlang'ich",
   "internet",
   "tarmoq",
   "server",
   "brauzer"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "Khan Academy — The Internet",
    "url": "https://www.khanacademy.org/computing/computers-and-internet"
   }
  ],
  "references": [
   {
    "title": "MDN — How does the Internet work?",
    "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Internet nima?",
     "options": [
      "Bitta katta kompyuter",
      "Dunyo bo'ylab kompyuterlarni bog'lagan tarmoqlar tarmog'i",
      "Google kompaniyasining dasturi",
      "Wi-Fi routerining nomi"
     ],
     "correctIndex": 1,
     "explanation": "Internet — butun dunyodagi millionlab tarmoqlar va kompyuterlarni bir-biriga bog'lagan ulkan tarmoq."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Saytlarni saqlaydigan va so'rovga javob beradigan kompyuter nima deb ataladi?",
     "options": [
      "Mijoz (client)",
      "Server",
      "Router",
      "Monitor"
     ],
     "correctIndex": 1,
     "explanation": "Server — so'rovlarga xizmat ko'rsatadigan kompyuter. Siz foydalanayotgan telefon yoki kompyuter esa mijoz (client)."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Internetga ulangan har bir qurilmaning o'z IP manzili bo'ladi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. IP manzil — tarmoqdagi qurilmaning \"uy manzili\", ma'lumot shu manzil bo'yicha yetkaziladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Sayt nomini (masalan, google.com) IP manzilga aylantiradigan tizim qaysi?",
     "options": [
      "DNS",
      "USB",
      "RAM",
      "PDF"
     ],
     "correctIndex": 0,
     "explanation": "DNS — internetning \"telefon kitobi\": u sayt nomiga mos IP manzilni topib beradi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Saytlarni ochish uchun ishlatiladigan dastur qanday ataladi? (o'zbekcha yoki inglizcha, bitta so'z)",
     "acceptedAnswers": [
      "brauzer",
      "browser"
     ],
     "explanation": "Brauzer (Chrome, Firefox, Safari, Edge) — saytlarni ochib ko'rsatadigan dastur."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Restoran o'xshatishida server nimaga to'g'ri keladi?",
     "options": [
      "Menyu",
      "Mijoz",
      "Ofitsiant",
      "Oshxona"
     ],
     "correctIndex": 3,
     "explanation": "Mijoz buyurtma beradi, oshxona (server) tayyorlaydi, ofitsiant (tarmoq) yetkazadi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "`https://www.example.com/darslar/internet` manzilida domen qaysi?",
     "options": [
      "https",
      "darslar",
      "www.example.com",
      "/darslar/internet"
     ],
     "correctIndex": 2,
     "explanation": "https protokol, www.example.com domen, /darslar/internet sahifa yo'li."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "`https` dagi `s` harfi nimani bildiradi?",
     "options": [
      "Server O'zbekistonda ekanini",
      "Sayt tez ishlashini",
      "Ma'lumot shifrlangan holda uzatilishini",
      "Sayt yangi ekanini"
     ],
     "correctIndex": 2,
     "explanation": "`s` secure, ya'ni xavfsiz degani."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "Internet va Web bir xil narsa.",
     "correctIndex": 1,
     "explanation": "Internet kompyuterlarni bog'laydigan tarmoq. Web esa internet orqali ochiladigan saytlar va sahifalar."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Ma'lumot internetda qanday ko'rinishda yuboriladi?",
     "options": [
      "Kichik bo'laklarga, paketlarga bo'linib",
      "Faqat rasm ko'rinishida",
      "Bitta katta fayl bo'lib",
      "Qog'ozda"
     ],
     "correctIndex": 0,
     "explanation": "Har bir paketda qayerdan va qayerga ketayotgani yozilgan bo'ladi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Sayt ochilganda brauzer birinchi bo'lib nima qiladi?",
     "options": [
      "Kompyuterni o'chiradi",
      "DNS dan saytning IP manzilini so'raydi",
      "Sahifani chizadi",
      "Serverga rasm yuboradi"
     ],
     "correctIndex": 1,
     "explanation": "Avval nomga mos IP manzil topiladi, keyin serverga so'rov yuboriladi."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Sayt nomi, masalan `wikipedia.org`, nima deb ataladi? (bitta so'z)",
     "acceptedAnswers": [
      "domen",
      "domain"
     ],
     "explanation": "Domen: IP manzil o'rniga ishlatiladigan qulay nom."
    }
   ]
  },
  "content": "## Tarmoq nima?\n\nIkki yoki undan ko'p kompyuter bir-biri bilan ma'lumot almasha olsa, ular **tarmoq** hosil qiladi. Masalan, uyingizdagi telefon, noutbuk va televizor bitta Wi-Fi routerga ulangan bo'lsa, bu kichik uy tarmog'i.\n\n**Internet** esa butun dunyodagi millionlab shunday tarmoqlarni bir-biriga bog'lagan ulkan tarmoq — **tarmoqlar tarmog'i**.\n\nInternet \"havoda\" emas. Uning asosi — yer ostidan va hatto okean tubidan o'tgan juda ko'p **kabellar**, ma'lumotni yo'naltiruvchi qurilmalar va kuchli kompyuterlar.\n\n## Server va mijoz\n\nInternetdagi kompyuterlar ikki rolda bo'ladi:\n\n| | Mijoz (client) | Server |\n| --- | --- | --- |\n| Kim? | Sizning telefoningiz yoki kompyuteringiz | Maxsus kuchli kompyuter |\n| Nima qiladi? | So'rov yuboradi | So'rovga javob beradi |\n| Misol | \"Menga YouTube sahifasini ko'rsat\" | Sahifa va videoni yuboradi |\n\nO'xshatish: **restoran**. Siz — mijoz, buyurtma berasiz. Oshxona — server, buyurtmani tayyorlab, sizga yuboradi. Ofitsiant — tarmoq, buyurtma va taomni yetkazadi.\n\nServerlar odatda kecha-kunduz to'xtovsiz ishlaydi va **ma'lumot markazlari** (data center) deb ataladigan katta binolarda turadi.\n\n## IP manzil — kompyuterning \"uy manzili\"\n\nPochta xatini yetkazish uchun uy manzili kerak. Internetda ham har bir qurilmaning manzili bor. U **IP manzil** deyiladi.\n\nIP manzil sonlardan iborat, masalan:\n\n```text\n142.250.185.78\n```\n\nMa'lumot internetda kichik bo'laklarga — **paketlar**ga bo'lib yuboriladi. Har bir paketda qayerdan va qayerga ketayotgani yozilgan bo'ladi, xuddi konvertdagi manzildek.\n\n## Domen va DNS — internetning \"telefon kitobi\"\n\nSonlarni eslab qolish qiyin. Shuning uchun saytlarga **domen** deb ataladigan qulay nomlar beriladi: `google.com`, `wikipedia.org`, `neurovortexedu.com`.\n\nLekin kompyuterlar o'zaro IP manzillar orqali gaplashadi. Nomni IP manzilga aylantirish uchun **DNS** (Domain Name System) ishlatiladi. U telefon kitobi kabi ishlaydi: siz ismni bilasiz, kitob raqamni topib beradi.\n\n## URL — sahifaning to'liq manzili\n\nBrauzerning manzil qatoriga yoziladigan matn **URL** deyiladi:\n\n```text\nhttps://www.example.com/darslar/internet\n└─┬─┘   └──────┬──────┘ └───────┬──────┘\nprotokol     domen         sahifa yo'li\n```\n\n- **https** — ma'lumot qanday qoida (protokol) bilan uzatilishi. `s` harfi **xavfsiz** (secure) degani: ma'lumot shifrlangan holda uzatiladi.\n- **domen** — sayt nomi.\n- **yo'l** — sayt ichidagi aniq sahifa.\n\n## Sayt ochilganda nima bo'ladi?\n\nBrauzerga `example.com` deb yozib, Enter bossangiz:\n\n1. **Brauzer DNS dan so'raydi:** \"example.com ning IP manzili qanday?\"\n2. **DNS javob beradi:** \"Mana bu manzil\".\n3. **Brauzer serverga so'rov yuboradi:** \"Bosh sahifani yubor\".\n4. **Server javob beradi:** sahifaning matni, rasmlari va boshqa fayllarini yuboradi.\n5. **Brauzer sahifani chizadi:** siz ekranda tayyor saytni ko'rasiz.\n\nBularning hammasi odatda **bir soniyadan kamroq** vaqtda bo'ladi.\n\n## Internet va Web — bir narsami?\n\nYo'q:\n\n- **Internet** — kompyuterlarni bog'laydigan tarmoq, ya'ni \"yo'llar\".\n- **Web (World Wide Web)** — internet orqali ochiladigan saytlar va sahifalar, ya'ni yo'llar bo'ylab yuradigan \"mashinalardan\" biri.\n\nInternet orqali saytlardan tashqari elektron pochta, messenjerlar, onlayn o'yinlar va video qo'ng'iroqlar ham ishlaydi.\n\n## Xavfsizlik bo'yicha uchta oddiy qoida\n\n1. Parol yoki karta ma'lumotini kiritishdan oldin manzil `https://` bilan boshlanishini va domen to'g'ri yozilganini tekshiring.\n2. Notanish havolalarni bosmang, ayniqsa \"sovrin yutdingiz\" kabi xabarlarda.\n3. Hech kimga parolingizni va SMS orqali kelgan kodni aytmang.\n\n## Xulosa\n\n- Internet — dunyo bo'ylab tarmoqlarni bog'lagan ulkan tarmoq.\n- Mijoz so'rov yuboradi, server javob beradi.\n- IP manzil — qurilmaning manzili, DNS esa sayt nomini IP manzilga aylantiradi.\n- URL — sahifaning to'liq manzili, `https` — xavfsiz ulanish.\n",
  "exercises": "1. Uyingizdagi internetga ulangan qurilmalarni sanab chiqing. Ular qanday ulangan: Wi-Fi orqalimi yoki kabel orqalimi?\n2. Restoran o'xshatishidagi mijoz, oshxona va ofitsiant internetda nimalarga mos kelishini o'z so'zlaringiz bilan tushuntiring.\n3. Ushbu sahifaning URL manzilini ko'ring va undagi protokol, domen va yo'lni ajrating.\n4. Sayt ochilish jarayonini 5 qadamda do'stingizga yoki oila a'zongizga tushuntirib bering.\n5. `https://uz.wikipedia.org/wiki/Internet` manzilidan protokol, domen va yo'lni ajratib yozing.\n6. Sayt ochilishining 5 bosqichini chizma ko'rinishida tasvirlang: brauzer, DNS va server orasida strelkalar bo'lsin.\n7. Internet orqali ishlaydigan, lekin sayt bo'lmagan 3 ta xizmatni yozing.\n8. Sizga \"Sovrin yutdingiz, havolani bosing\" degan xabar keldi. Xavfsizlik qoidalariga ko'ra nima qilasiz? 3 qadam yozing.\n9. Hozir ishlatayotgan brauzeringiz nomini va yana 3 ta brauzerni yozing.\n10. Domen nomi bo'lmaganida saytlardan foydalanish qanday bo'lar edi? 2–3 gapda yozing."
 },
 {
  "id": "en-alphabet",
  "module": "ge-foundations",
  "title": "Ingliz alifbosi: 26 harf va ularning o'qilishi",
  "summary": "Ingliz tilini noldan boshlaymiz. 26 harfni, ularning nomlanishini, unli va undosh harflarni hamda nima uchun ingliz tilida so'zlar har doim yozilganidek o'qilmasligini bilib olasiz. O'zbek tilidan farq qiladigan tovushlarga alohida to'xtalamiz.",
  "objectives": [
   "Ingliz alifbosidagi 26 harfni tartib bilan aytish",
   "Unli (vowel) va undosh (consonant) harflarni ajratish",
   "Ismingizni harflab aytish (spelling)",
   "Harf nomi va so'z ichidagi tovush farqini tushunish"
  ],
  "tags": [
   "boshlang'ich",
   "alphabet",
   "pronunciation",
   "A1"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun bepul materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   },
   {
    "title": "Cambridge Dictionary — har bir so'zning talaffuzini eshitish mumkin",
    "url": "https://dictionary.cambridge.org/"
   }
  ],
  "references": [
   {
    "title": "Cambridge Dictionary",
    "url": "https://dictionary.cambridge.org/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Ingliz alifbosida nechta harf bor?",
     "options": [
      "24",
      "26",
      "29",
      "33"
     ],
     "correctIndex": 1,
     "explanation": "Ingliz alifbosida 26 ta harf bor: A dan Z gacha."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Qaysi qatorda faqat unli (vowel) harflar berilgan?",
     "options": [
      "B, C, D, F",
      "A, E, I, O, U",
      "A, B, C, D",
      "M, N, L, R"
     ],
     "correctIndex": 1,
     "explanation": "Ingliz tilida 5 ta asosiy unli harf bor: A, E, I, O, U. Y harfi ba'zan unli tovushni ham beradi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "`I` harfi alifboda qanday nomlanadi?",
     "options": [
      "[i]",
      "[ay]",
      "[ey]",
      "[yu]"
     ],
     "correctIndex": 1,
     "explanation": "`I` harfi [ay] deb nomlanadi. \"Men\" ma'nosidagi `I` so'zi ham [ay] deb o'qiladi."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Ingliz tilida so'zlar har doim yozilishidek, harfma-harf o'qiladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Masalan, `knife` [nayf] deb o'qiladi — k harfi umuman eshitilmaydi. Shuning uchun yangi so'zning talaffuzini lug'atdan tekshirish kerak."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Alifbodagi oxirgi harfni yozing.",
     "acceptedAnswers": [
      "Z",
      "z"
     ],
     "explanation": "Oxirgi harf — Z. Britaniyada [zed], Amerikada [zi] deb aytiladi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "`G` harfi alifboda qanday nomlanadi?",
     "options": [
      "[ji]",
      "[jey]",
      "[gi]",
      "[ey]"
     ],
     "correctIndex": 0,
     "explanation": "G harfi [ji], J harfi esa [jey] deb nomlanadi. Bu ikkisi ko'p adashtiriladi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "`write` so'zida qaysi harf o'qilmaydi?",
     "options": [
      "t",
      "r",
      "i",
      "w"
     ],
     "correctIndex": 3,
     "explanation": "`write` [rayt] deb o'qiladi, w eshitilmaydi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Ismingiz qanday yozilishini so'rash uchun qaysi savol beriladi?",
     "options": [
      "How are you?",
      "How do you spell your name?",
      "How old are you?",
      "Where are you from?"
     ],
     "correctIndex": 1,
     "explanation": "spell: harflab aytmoq. Javobda ism harfma-harf aytiladi."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "`th` harflari bilan yoziladigan tovushda tilning uchi tishlar orasiga qo'yiladi.",
     "correctIndex": 0,
     "explanation": "`think`, `this` so'zlarida shunday. Uni [s] yoki [z] deb aytmaslikka harakat qiling."
    },
    {
     "id": "q10",
     "type": "short_answer",
     "prompt": "[dabl-yu] deb nomlanadigan harfni yozing.",
     "acceptedAnswers": [
      "W"
     ],
     "explanation": "W harfi [dabl-yu] deyiladi."
    }
   ]
  },
  "content": "## Ingliz alifbosi\n\nIngliz tilida **26 ta harf** bor. Har bir harfning **bosh** (katta) va **kichik** shakli mavjud.\n\nQuyidagi jadvalda harfning taxminiy o'qilishi o'zbek harflari bilan berilgan. Bu yaqinlashtirilgan yozuv: aniq talaffuzni eshitish uchun pastdagi lug'at havolasidan foydalaning.\n\n| Harf | Nomi | Harf | Nomi |\n| --- | --- | --- | --- |\n| A a | [ey] | N n | [en] |\n| B b | [bi] | O o | [ou] |\n| C c | [si] | P p | [pi] |\n| D d | [di] | Q q | [kyu] |\n| E e | [i] | R r | [a(r)] |\n| F f | [ef] | S s | [es] |\n| G g | [ji] | T t | [ti] |\n| H h | [eych] | U u | [yu] |\n| I i | [ay] | V v | [vi] |\n| J j | [jey] | W w | [dabl-yu] |\n| K k | [key] | X x | [eks] |\n| L l | [el] | Y y | [vay] |\n| M m | [em] | Z z | [zed] / [zi] |\n\n**Z** harfi Britaniya inglizchasida [zed], Amerika inglizchasida [zi] deb aytiladi. Ikkalasi ham to'g'ri.\n\n## Unli va undosh harflar\n\n- **Unli harflar (vowels):** **A, E, I, O, U** — 5 ta. **Y** harfi ba'zi so'zlarda unli tovush beradi: `my` [may], `happy` [hepi].\n- **Undosh harflar (consonants):** qolgan barcha harflar: B, C, D, F, G va hokazo.\n\nBu farq keyingi mavzularda, masalan `a` va `an` ni tanlashda kerak bo'ladi.\n\n## Harf nomi va tovush — bir narsa emas!\n\nHarfning alifbodagi **nomi** va so'z ichidagi **tovushi** ko'pincha farq qiladi:\n\n| Harf | Nomi | So'z ichida | Misol |\n| --- | --- | --- | --- |\n| A | [ey] | [e] | `cat` [ket] — mushuk |\n| C | [si] | [k] | `cup` [kap] — finjon |\n| G | [ji] | [g] | `go` [gou] — bormoq |\n| I | [ay] | [i] | `sit` [sit] — o'tirmoq |\n\nShuning uchun ingliz tilida **yozilishi va o'qilishi har doim ham mos kelmaydi**:\n\n- `knife` [nayf] — pichoq: **k** o'qilmaydi;\n- `write` [rayt] — yozmoq: **w** o'qilmaydi;\n- `hour` [aua] — soat: **h** o'qilmaydi.\n\n**Maslahat:** yangi so'zni o'rganganda uning talaffuzini darhol lug'atdan eshiting. Cambridge Dictionary'da har bir so'z yonida karnay belgisi bor.\n\n## O'zbek tilida yo'q tovushlar\n\nBa'zi ingliz tovushlari o'zbek tilida yo'q. Ularga alohida e'tibor bering:\n\n- **th** — ikki xil tovush. Tilning uchi tishlar orasiga qo'yiladi: `think` (o'ylamoq), `this` (bu). [s] yoki [z] deb aytmaslikka harakat qiling.\n- **w** — lablar dumaloqlanib, [u] ga o'xshab boshlanadi: `water` (suv), `window` (deraza). O'zbekcha [v] dan farq qiladi.\n- **r** — o'zbekchadagidek \"titratib\" aytilmaydi, yumshoqroq. Britaniya inglizchasida so'z oxirida ko'pincha umuman eshitilmaydi: `car` [ka:].\n\n## Harflab aytish (spelling)\n\nIngliz tilida tez-tez so'raladigan savol: *\"How do you spell your name?\"* — \"Ismingiz qanday yoziladi?\"\n\nJavobda ismingizni harfma-harf aytasiz:\n\n> — What's your name?\n>\n> — Aziz.\n>\n> — How do you spell it?\n>\n> — **A – Z – I – Z.** [ey – zed – ay – zed]\n\nBu ko'nikma telefonda gaplashganda, ro'yxatdan o'tganda va imtihonlarda juda kerak bo'ladi.\n\n## Xulosa\n\n- Ingliz alifbosida 26 harf bor, ularning har biri bosh va kichik shaklga ega.\n- Unlilar: A, E, I, O, U (ba'zan Y), qolganlari undosh.\n- Harfning nomi va so'z ichidagi tovushi ko'pincha farq qiladi.\n- So'zlar har doim yozilganidek o'qilmaydi, shuning uchun talaffuzni lug'atdan tekshiring.\n",
  "exercises": "1. Alifboni A dan Z gacha ovoz chiqarib uch marta ayting. Keyin Z dan A gacha teskari tartibda aytib ko'ring.\n2. Ismingiz, familiyangiz va shahringiz nomini inglizcha harflab ayting. Masalan: *T – A – S – H – K – E – N – T*.\n3. Quyidagi so'zlarda qaysi harf o'qilmaydi: `knife`, `write`, `hour`, `know`? Cambridge Dictionary'da tekshiring.\n4. `think`, `this`, `water`, `window` so'zlarini lug'atda eshiting va 5 martadan takrorlang.\n5. Quyidagi harflarning nomini yozing: A, E, I, G, J, H, Y, W.\n6. Alifbodagi unli harflarni ajratib yozing: M, A, T, O, E, K, U, S, I.\n7. Inglizcha harflab ayting: BOOK, SCHOOL, WINDOW, JACKET.\n8. `cat` dagi a, `cup` dagi c, `go` dagi g va `sit` dagi i: har birining alifbodagi nomini va so'zdagi tovushini yozing.\n9. Do'stingiz sizga 5 ta ismni harflab aytsin, siz ularni eshitib yozing. Keyin almashing.\n10. Cambridge Dictionary'dan o'qilmaydigan harfi bor yana 3 ta so'z toping va yozib oling."
 },
 {
  "id": "en-greetings",
  "module": "ge-foundations",
  "title": "Salomlashish va o'zini tanishtirish",
  "summary": "Ingliz tilida birinchi suhbatni boshlaymiz: salomlashish, xayrlashish, ismingiz, yoshingiz va qayerdan ekaningizni aytish. Rasmiy va norasmiy iboralar farqini va eng ko'p ishlatiladigan savol-javoblarni o'rganasiz.",
  "objectives": [
   "Kunning vaqtiga mos salomlashish (Good morning / afternoon / evening)",
   "O'zini tanishtirish: ism, yosh, shahar",
   "\"How are you?\" savoliga javob berish",
   "Rasmiy va norasmiy iboralarni farqlash"
  ],
  "tags": [
   "boshlang'ich",
   "greetings",
   "speaking",
   "A1"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 2,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "British Council LearnEnglish",
    "url": "https://learnenglish.britishcouncil.org/"
   },
   {
    "title": "Cambridge Dictionary",
    "url": "https://dictionary.cambridge.org/"
   }
  ],
  "references": [
   {
    "title": "Cambridge Dictionary — greetings",
    "url": "https://dictionary.cambridge.org/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Ertalab soat 9 da qanday salomlashasiz?",
     "options": [
      "Good night",
      "Good evening",
      "Good morning",
      "Good afternoon"
     ],
     "correctIndex": 2,
     "explanation": "Good morning — tushgacha, Good afternoon — tushdan keyin, Good evening — kechqurun ishlatiladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "\"How are you?\" savoliga eng mos javob qaysi?",
     "options": [
      "I'm 15.",
      "I'm fine, thank you.",
      "I'm from Tashkent.",
      "My name is Ali."
     ],
     "correctIndex": 1,
     "explanation": "\"How are you?\" — \"Qalaysiz?\" degani. Javob: \"I'm fine, thank you. And you?\""
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "\"Good night\" uchrashganda salomlashish uchun ishlatiladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. \"Good night\" — \"Xayrli tun\": xayrlashganda yoki uxlashdan oldin aytiladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "\"Men 14 yoshdaman\" inglizcha qanday aytiladi?",
     "options": [
      "I have 14 years.",
      "I am 14 years old.",
      "I 14 years.",
      "My years is 14."
     ],
     "correctIndex": 1,
     "explanation": "Ingliz tilida yosh \"to be\" fe'li bilan aytiladi: I am 14 (years old). \"I have 14 years\" — keng tarqalgan xato."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "\"Tanishganimdan xursandman\" iborasini inglizcha yozing (Nice to ... you).",
     "acceptedAnswers": [
      "Nice to meet you",
      "Nice to meet you!",
      "nice to meet you"
     ],
     "explanation": "Nice to meet you — birinchi marta tanishganda aytiladi. Javob: Nice to meet you too."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Soat 15:00 da o'qituvchingizni ko'rdingiz. Nima deysiz?",
     "options": [
      "See you!",
      "Good night!",
      "Good morning!",
      "Good afternoon!"
     ],
     "correctIndex": 3,
     "explanation": "Tushdan keyin Good afternoon deyiladi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "`Where are you from?` savoliga mos javob qaysi?",
     "options": [
      "I'm 15.",
      "I'm a student.",
      "I'm fine, thanks.",
      "I'm from Uzbekistan."
     ],
     "correctIndex": 3,
     "explanation": "Savol \"Qayerdansiz?\" degani."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Kimdir sizga `Nice to meet you!` dedi. Qanday javob berasiz?",
     "options": [
      "Not bad.",
      "Good night!",
      "Nice to meet you too!",
      "I'm 14 years old."
     ],
     "correctIndex": 2,
     "explanation": "too: \"men ham\" ma'nosini beradi."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "`See you tomorrow!` xayrlashganda aytiladi.",
     "correctIndex": 0,
     "explanation": "Ma'nosi: \"Ertagacha!\""
    },
    {
     "id": "q10",
     "type": "short_answer",
     "prompt": "Bo'sh joyni to'ldiring: I ___ in Samarkand. (\"yashayman\")",
     "acceptedAnswers": [
      "live"
     ],
     "explanation": "I live in Samarkand: Men Samarqandda yashayman."
    }
   ]
  },
  "content": "## Salomlashish\n\n### Norasmiy (do'stlar, tengdoshlar bilan)\n\n| Inglizcha | O'qilishi | Ma'nosi |\n| --- | --- | --- |\n| Hi! | [hay] | Salom! |\n| Hello! | [helou] | Salom! (biroz rasmiyroq ham bo'ladi) |\n| Hey! | [hey] | Hey! Salom! (juda norasmiy) |\n\n### Kunning vaqtiga qarab (rasmiyroq)\n\n| Inglizcha | Qachon? | Ma'nosi |\n| --- | --- | --- |\n| Good morning! | ertalabdan tushgacha | Xayrli tong! |\n| Good afternoon! | tushdan keyin | Xayrli kun! |\n| Good evening! | kechqurun | Xayrli kech! |\n\n⚠️ **Good night!** — salomlashish emas. U \"Xayrli tun\" degani va **xayrlashganda** yoki uxlashdan oldin aytiladi.\n\n## Hol-ahvol so'rash\n\n> **A:** Hi! How are you? *(Salom! Qalaysiz?)*\n>\n> **B:** I'm fine, thank you. And you? *(Yaxshi, rahmat. O'zingiz-chi?)*\n>\n> **A:** I'm good, thanks. *(Yaxshi, rahmat.)*\n\nBoshqa javob variantlari:\n\n- **I'm great!** — Juda yaxshi!\n- **Not bad.** — Yomon emas.\n- **I'm OK.** — Yaxshi, normal.\n- **I'm tired.** — Charchadim.\n\nNorasmiy savol: **How's it going?** — \"Ishlar qalay?\"\n\n## O'zini tanishtirish\n\n| Nima aytamiz | Inglizcha | Ma'nosi |\n| --- | --- | --- |\n| Ism | **My name is** Aziz. / **I'm** Aziz. | Mening ismim Aziz. |\n| Yosh | **I'm** 15 (years old). | Men 15 yoshdaman. |\n| Qayerdan | **I'm from** Uzbekistan. | Men O'zbekistondanman. |\n| Yashash joyi | **I live in** Samarkand. | Men Samarqandda yashayman. |\n| O'qish | **I'm a student.** | Men o'quvchiman (talabaman). |\n| Qiziqish | **I like** football. | Men futbolni yaxshi ko'raman. |\n\n⚠️ **Eng ko'p uchraydigan xato:** `I have 15 years` — **noto'g'ri**. O'zbek tilida \"15 yoshim bor\" deymiz, lekin ingliz tilida yosh `to be` fe'li bilan aytiladi: **I am 15**.\n\n## Savol berish\n\n| Savol | Ma'nosi | Javob |\n| --- | --- | --- |\n| What's your name? | Ismingiz nima? | My name is Laylo. |\n| How old are you? | Necha yoshdasiz? | I'm 16. |\n| Where are you from? | Qayerdansiz? | I'm from Uzbekistan. |\n| Where do you live? | Qayerda yashaysiz? | I live in Bukhara. |\n\n`What's` — bu `What is` ning qisqa shakli. `I'm` esa `I am` ning qisqa shakli. Og'zaki nutqda qisqa shakllar juda ko'p ishlatiladi.\n\n## Tanishish va xayrlashish\n\n> **A:** Hi, I'm Aziz. What's your name?\n>\n> **B:** I'm Laylo. Nice to meet you!\n>\n> **A:** Nice to meet you too!\n\n**Nice to meet you** — \"Tanishganimdan xursandman\". Javob: **Nice to meet you too** — \"Men ham\".\n\nXayrlashish:\n\n| Inglizcha | Ma'nosi |\n| --- | --- |\n| Goodbye! / Bye! | Xayr! |\n| See you! / See you later! | Ko'rishguncha! |\n| See you tomorrow! | Ertagacha! |\n| Have a nice day! | Kuningiz yaxshi o'tsin! |\n\n## Namuna: o'zingizni tanishtiring\n\n> Hello! My name is Jasur. I'm 14 years old. I'm from Uzbekistan. I live in Namangan. I'm a student. I like football and computers. Nice to meet you!\n\n## Xulosa\n\n- Salomlashish: Hi / Hello, rasmiyroq — Good morning / afternoon / evening.\n- Good night — faqat xayrlashganda.\n- Tanishtirish: My name is…, I'm … years old, I'm from…, I live in…\n- Yosh `to be` bilan aytiladi: **I am 15**, `I have 15 years` emas.\n",
  "exercises": "1. Yuqoridagi namunaga o'xshab, o'zingiz haqingizda 5–6 gapdan iborat tanishtiruv yozing va ovoz chiqarib o'qing.\n2. Soat 8:00, 14:00 va 19:00 da qanday salomlashasiz? Har biri uchun bitta ibora yozing.\n3. Do'stingiz yoki oila a'zongiz bilan juftlikda mashq qiling: bir-biringizdan ism, yosh va shaharni inglizcha so'rang.\n4. Xatolarni toping va tuzating: `I have 13 years.`, `Good night! How are you?` (ertalab uchrashganda), `My name Aziz.`\n5. Ikki o'quvchi birinchi marta tanishadigan 6 qatorli suhbat yozing.\n6. Savollarga o'zingiz haqingizda javob yozing: What's your name? How old are you? Where are you from? Where do you live?\n7. `How are you?` savoliga 4 xil javob yozing va har birining ma'nosini ayting.\n8. Qisqa shaklda yozing: *I am from Uzbekistan. What is your name? I am a student.*\n9. Ingliz tiliga tarjima qiling: *Salom! Mening ismim Laylo. Men 14 yoshdaman. Men Buxorodanman. Ko'rishguncha!*\n10. Quyidagilarni salomlashish va xayrlashishga ajrating: *Hello, Bye, Good evening, See you later, Hi, Good night, Good morning, Have a nice day.*"
 },
 {
  "id": "en-pronouns",
  "module": "ge-foundations",
  "title": "Kishilik olmoshlari: I, you, he, she, it, we, they",
  "summary": "Gap tuzish uchun eng kerakli so'zlar — kishilik olmoshlari. \"Men, sen, u, biz, siz, ular\" inglizchada qanday aytilishini, o'zbek tilidagi \"u\" uchun nega uchta so'z (he, she, it) borligini va egalik olmoshlarini (my, your, his, her) o'rganasiz.",
  "objectives": [
   "7 ta kishilik olmoshini bilish va to'g'ri qo'llash",
   "he, she va it farqini tushunish",
   "you ning birlik va ko'plikda bir xil ekanini bilish",
   "Egalik olmoshlarini (my, your, his, her, its, our, their) ishlatish"
  ],
  "tags": [
   "boshlang'ich",
   "pronouns",
   "grammar",
   "A1"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 3,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=tSqAPPoxeoA",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun bepul materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Pronouns",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/pronouns"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "\"Mening akam\" haqida gapirganda \"u\" o'rniga qaysi olmosh ishlatiladi?",
     "options": [
      "she",
      "it",
      "he",
      "they"
     ],
     "correctIndex": 2,
     "explanation": "Erkak kishi haqida — he, ayol kishi haqida — she, narsa yoki hayvon haqida — it."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "\"Kitob stolda\" gapida \"kitob\" o'rniga qaysi olmosh ishlatiladi?",
     "options": [
      "he",
      "she",
      "it",
      "we"
     ],
     "correctIndex": 2,
     "explanation": "Narsalar uchun it ishlatiladi: It is on the table."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Ingliz tilida \"I\" (men) olmoshi gapning o'rtasida ham har doim bosh harf bilan yoziladi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. I har doim katta harf bilan yoziladi: Ali and I are friends."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang: \"Bu — uning (qizning) sumkasi.\"",
     "options": [
      "This is she bag.",
      "This is her bag.",
      "This is his bag.",
      "This is hers bag."
     ],
     "correctIndex": 1,
     "explanation": "she → her: her bag (uning sumkasi). his — erkak kishiga tegishli narsa uchun."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "\"Biz\" olmoshi inglizcha qanday yoziladi?",
     "acceptedAnswers": [
      "we"
     ],
     "explanation": "We — biz. Masalan: We are students."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "`My friends and I` o'rniga qaysi olmosh ishlatiladi?",
     "options": [
      "they",
      "you",
      "he",
      "we"
     ],
     "correctIndex": 3,
     "explanation": "Ichida men ham bor, shuning uchun we (biz)."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: Aziz has a car. ___ car is new.",
     "options": [
      "He",
      "Her",
      "His",
      "Its"
     ],
     "correctIndex": 2,
     "explanation": "Aziz erkak kishi: he → his."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: The books are on the table. ___ are new.",
     "options": [
      "It",
      "We",
      "They",
      "Its"
     ],
     "correctIndex": 2,
     "explanation": "Ko'plikdagi narsalar uchun ham they ishlatiladi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Qaysi gap to'g'ri?",
     "options": [
      "Aziz is 15.",
      "He Aziz is 15.",
      "Aziz he is 15.",
      "Aziz she is 15."
     ],
     "correctIndex": 0,
     "explanation": "Ism va olmosh birga ishlatilmaydi: yo ism, yo olmosh."
    },
    {
     "id": "q10",
     "type": "true_false",
     "prompt": "Ingliz tilida \"sen\" va \"siz\" uchun ikki xil olmosh bor.",
     "correctIndex": 1,
     "explanation": "Ikkalasi uchun ham you ishlatiladi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "`its` va `it's` haqida qaysi gap to'g'ri?",
     "options": [
      "`it's` bu `it is` ning qisqa shakli",
      "Ikkalasi bir xil so'z",
      "`its` bu `it is` ning qisqa shakli",
      "`it's` \"uning\" degan egalik olmoshi"
     ],
     "correctIndex": 0,
     "explanation": "its: uning (narsaning), it's: it is."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Bo'sh joyni to'ldiring: They love ___ house. (\"ularning\")",
     "acceptedAnswers": [
      "their"
     ],
     "explanation": "they → their: their house."
    }
   ]
  },
  "content": "## Olmosh nima?\n\n**Olmosh (pronoun)** — ot o'rnida ishlatiladigan so'z. Ismni qayta-qayta takrorlamaslik uchun kerak:\n\n> Aziz is my friend. **Aziz** is 15. → Aziz is my friend. **He** is 15.\n\n## Kishilik olmoshlari\n\n| O'zbekcha | Inglizcha | O'qilishi | Misol |\n| --- | --- | --- | --- |\n| men | **I** | [ay] | I am a student. |\n| sen / siz | **you** | [yu] | You are my friend. |\n| u (erkak) | **he** | [hi] | He is a teacher. |\n| u (ayol) | **she** | [shi] | She is a doctor. |\n| u (narsa, hayvon) | **it** | [it] | It is a cat. |\n| biz | **we** | [vi] | We are classmates. |\n| siz (ko'plik) | **you** | [yu] | You are students. |\n| ular | **they** | [dey] | They are at home. |\n\n## O'zbek tilidan farqlari\n\n### 1. \"U\" uchun uchta so'z\n\nO'zbek tilida \"u\" hamma uchun bir xil. Ingliz tilida esa kim yoki nima haqida gapirayotganingizga qarab tanlanadi:\n\n- **he** — erkak yoki o'g'il bola: *my father, my brother, Aziz* → **he**;\n- **she** — ayol yoki qiz bola: *my mother, my sister, Laylo* → **she**;\n- **it** — narsa, hayvon, joy: *a book, a phone, the city* → **it**.\n\n> My sister is 10. **She** is a student.\n>\n> I have a phone. **It** is new.\n\nUy hayvonlari haqida egalari ko'pincha *he* yoki *she* deydi, lekin umumiy holatda hayvon uchun **it** ishlatiladi.\n\n### 2. \"You\" — ham \"sen\", ham \"siz\"\n\nIngliz tilida \"sen\" va \"siz\" farqi yo'q. Do'stingizga ham, o'qituvchingizga ham, bir kishiga ham, ko'p kishiga ham **you** deysiz. Hurmat ohang va so'z tanlash orqali bildiriladi, masalan: *please*, *thank you*.\n\n### 3. \"I\" har doim bosh harf bilan\n\n> Ali and **I** are friends. *(Ali va men do'stmiz.)*\n\nGapning o'rtasida ham `i` emas, **I** deb yoziladi.\n\n### 4. \"They\" — odamlar uchun ham, narsalar uchun ham\n\n> My friends are here. **They** are happy.\n>\n> The books are on the table. **They** are new.\n\n## Egalik olmoshlari: \"mening\", \"sening\"...\n\nNarsa kimga tegishli ekanini aytish uchun:\n\n| Kishilik | Egalik | Ma'nosi | Misol |\n| --- | --- | --- | --- |\n| I | **my** | mening | my book |\n| you | **your** | sening / sizning | your phone |\n| he | **his** | uning (erkak) | his car |\n| she | **her** | uning (ayol) | her bag |\n| it | **its** | uning (narsa) | its color |\n| we | **our** | bizning | our school |\n| they | **their** | ularning | their house |\n\n> This is **my** brother. **His** name is Bobur.\n>\n> That is **my** sister. **Her** name is Malika.\n\n⚠️ `its` (uning) va `it's` (= it is, u … dir) — boshqa-boshqa so'zlar. Apostrof bilan yozilgani — qisqartma.\n\n## Keng tarqalgan xatolar\n\n1. **Ayol kishi uchun he:** `My mother, he is a teacher` → **She** is a teacher.\n2. **Narsa uchun he/she:** `My phone, he is new` → **It** is new.\n3. **Kichik i:** `my friend and i` → my friend and **I**.\n4. **Ism va olmoshni birga ishlatish:** `Aziz he is 15` → **Aziz is 15** yoki **He is 15**.\n5. **his/her ni adashtirish:** egasining jinsiga qarang: Laylo → **her** bag, Aziz → **his** bag.\n\n## Xulosa\n\n- I, you, he, she, it, we, they — 7 ta asosiy kishilik olmoshi.\n- he — erkak, she — ayol, it — narsa yoki hayvon.\n- you — \"sen\" ham, \"siz\" ham.\n- Egalik: my, your, his, her, its, our, their.\n",
  "exercises": "1. Ismlar o'rniga olmosh qo'ying: *Aziz* is tall. *Malika* is kind. *The cat* is black. *My parents* are at work. *Ali and I* are friends.\n2. Oilangiz a'zolari haqida 5 ta gap yozing va olmoshlardan foydalaning. Masalan: *This is my father. His name is… He is…*\n3. To'g'ri egalik olmoshini qo'ying: I have a dog. ___ name is Rex. / Laylo has a phone. ___ phone is new. / We love ___ school.\n4. Xatolarni toping: `My sister he is a student.` `this is i.` `The book, she is interesting.`\n5. Olmoshlar juftligini to'ldiring: I → my, you → ___, he → ___, she → ___, it → ___, we → ___, they → ___.\n6. he, she yoki it ni tanlang: *my brother, the phone, Malika, the city, my teacher Mr Karimov, a dog*.\n7. Ismlarni olmosh bilan almashtirib matnni qayta yozing: *Laylo is my friend. Laylo is 15. Laylo likes books. Laylo and Aziz are classmates.*\n8. Sinfdoshlaringizning 5 ta narsasi haqida yozing: *This is Ali. His bag is black.*\n9. Ingliz tiliga tarjima qiling: *bizning maktab, uning (qiz) telefoni, ularning uyi, mening kitobim, uning (o'g'il) ukasi.*\n10. Nuqtalar o'rniga its yoki it's qo'ying: ___ a cat. ___ name is Mosh. ___ cold today. The phone and ___ color."
 },
 {
  "id": "en-to-be",
  "module": "ge-foundations",
  "title": "\"To be\" fe'li: am, is, are",
  "summary": "Ingliz tilining eng muhim fe'li — to be (\"bo'lmoq\"). U o'zbek tilidagi \"-man, -san, -dir\" qo'shimchalari vazifasini bajaradi. am, is, are ni qachon ishlatishni, inkor va so'roq gaplar tuzishni hamda qisqa shakllarni o'rganasiz.",
  "objectives": [
   "am / is / are ni olmoshlarga mos tanlash",
   "Tasdiq gap tuzish: I am a student.",
   "Inkor gap tuzish: She is not tired.",
   "So'roq gap tuzish va qisqa javob berish: Are you ready? — Yes, I am."
  ],
  "tags": [
   "boshlang'ich",
   "to be",
   "grammar",
   "A1"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 4,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=nY8Kpstshjs",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun bepul materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — The verb 'be'",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/verb-be"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: She ___ a teacher.",
     "options": [
      "am",
      "is",
      "are",
      "be"
     ],
     "correctIndex": 1,
     "explanation": "he, she, it bilan is ishlatiladi: She is a teacher."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: We ___ friends.",
     "options": [
      "am",
      "is",
      "are",
      "be"
     ],
     "correctIndex": 2,
     "explanation": "you, we, they bilan are ishlatiladi: We are friends."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "\"Men charchamaganman\" degan gapning to'g'ri tarjimasi qaysi?",
     "options": [
      "I not am tired.",
      "I am not tired.",
      "I no tired.",
      "I don't tired."
     ],
     "correctIndex": 1,
     "explanation": "Inkor gapda not fe'ldan keyin keladi: I am not tired."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "To'g'ri so'roq gapni tanlang:",
     "options": [
      "You are a student?",
      "Are you a student?",
      "Do you are a student?",
      "Is you a student?"
     ],
     "correctIndex": 1,
     "explanation": "So'roq gapda am/is/are olmoshdan oldinga chiqadi: Are you a student?"
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "\"They are\" ning qisqa shaklini yozing.",
     "acceptedAnswers": [
      "They're",
      "they're",
      "theyre"
     ],
     "explanation": "They are → They're. Xuddi shunday: I am → I'm, he is → he's, we are → we're."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I ___ from Uzbekistan.",
     "options": [
      "are",
      "am",
      "is",
      "be"
     ],
     "correctIndex": 1,
     "explanation": "I bilan faqat am ishlatiladi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: Aziz and Laylo ___ at school.",
     "options": [
      "be",
      "are",
      "am",
      "is"
     ],
     "correctIndex": 1,
     "explanation": "Ikki kishi: they, shuning uchun are."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "`He is at home.` gapining inkor shakli qaysi?",
     "options": [
      "He isn't at home.",
      "He not is at home.",
      "He don't at home.",
      "He amn't at home."
     ],
     "correctIndex": 0,
     "explanation": "is + not = isn't."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "`Are they happy?` savoliga to'g'ri qisqa javob qaysi?",
     "options": [
      "Yes, they are.",
      "Yes, they're.",
      "Yes, are they.",
      "Yes, they is."
     ],
     "correctIndex": 0,
     "explanation": "Ijobiy qisqa javobda qisqa shakl ishlatilmaydi."
    },
    {
     "id": "q10",
     "type": "true_false",
     "prompt": "`I student.` gapi ingliz tilida to'g'ri.",
     "correctIndex": 1,
     "explanation": "Fe'l tushib qolgan. To'g'risi: I am a student."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: ___ is your sister? — She's 9.",
     "options": [
      "How old",
      "Who",
      "What",
      "Where"
     ],
     "correctIndex": 0,
     "explanation": "Javob yosh haqida, demak savol How old (necha yoshda)."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Bo'sh joyni to'ldiring: The weather ___ nice today. (am, is yoki are)",
     "acceptedAnswers": [
      "is"
     ],
     "explanation": "weather birlikda (it), shuning uchun is."
    }
   ]
  },
  "content": "## \"To be\" nima?\n\n**To be** — \"bo'lmoq\" ma'nosidagi fe'l. O'zbek tilida biz uni ko'pincha qo'shimcha bilan ifodalaymiz:\n\n- Men o'quvchi**man**.\n- U shifokor.\n- Biz do'st**miz**.\n\nIngliz tilida esa bunday gaplarda **alohida so'z** kerak: **am**, **is** yoki **are**.\n\n> Men o'quvchiman. → I **am** a student.\n>\n> U shifokor. → She **is** a doctor.\n>\n> Biz do'stmiz. → We **are** friends.\n\n⚠️ Ingliz tilida gapda fe'l bo'lishi **shart**. `I student` yoki `She doctor` deb bo'lmaydi.\n\n## Qaysi biri qachon?\n\n| Olmosh | To be | Qisqa shakli |\n| --- | --- | --- |\n| I | **am** | I'm |\n| he / she / it | **is** | he's / she's / it's |\n| you / we / they | **are** | you're / we're / they're |\n\nEslab qolish oson:\n\n- **I** → faqat **am**;\n- **bitta** kishi yoki narsa (he, she, it) → **is**;\n- **you** va **ko'plik** (we, they) → **are**.\n\nIsm bo'lsa ham shu qoida: *Aziz **is** 15.* (Aziz = he), *Aziz and Laylo **are** friends.* (= they)\n\n## Tasdiq gaplar\n\n> I **am** from Uzbekistan.\n>\n> My mother **is** a teacher.\n>\n> The weather **is** nice today.\n>\n> My friends **are** at school.\n\nTo be yordamida nimalarni aytamiz:\n\n- **kim/nima ekanini:** I am a student.\n- **yoshni:** He is 12.\n- **qayerdan ekanini:** We are from Tashkent.\n- **qayerdaligini:** The book is on the table.\n- **holat va sifatni:** I am tired. She is happy. It is cold.\n\n## Inkor gaplar\n\nInkor qilish uchun to be dan keyin **not** qo'shiladi:\n\n| To'liq shakl | Qisqa shakl |\n| --- | --- |\n| I am **not** tired. | I'm not tired. |\n| He is **not** at home. | He isn't at home. / He's not at home. |\n| They are **not** students. | They aren't students. / They're not students. |\n\n⚠️ `amn't` degan shakl yo'q. **I'm not** deyiladi.\n\n## So'roq gaplar\n\nSo'roq gapda **to be olmoshdan oldinga** chiqadi:\n\n| Tasdiq | So'roq |\n| --- | --- |\n| You **are** ready. | **Are** you ready? |\n| She **is** a doctor. | **Is** she a doctor? |\n| They **are** at home. | **Are** they at home? |\n\n### Qisqa javoblar\n\n| Savol | Ha | Yo'q |\n| --- | --- | --- |\n| Are you a student? | Yes, I **am**. | No, I'**m not**. |\n| Is he your brother? | Yes, he **is**. | No, he **isn't**. |\n| Are they happy? | Yes, they **are**. | No, they **aren't**. |\n\nIjobiy qisqa javobda qisqa shakl ishlatilmaydi: `Yes, I'm.` — **xato**, to'g'risi **Yes, I am.**\n\n## So'roq so'zlar bilan\n\n> **Where** are you from? — I'm from Uzbekistan.\n>\n> **How old** is your sister? — She's 9.\n>\n> **What** is your name? — My name is Dilnoza.\n>\n> **Who** is he? — He's my teacher.\n\n## Keng tarqalgan xatolar\n\n1. **Fe'lni tushirib qoldirish:** `I student.` → I **am** a student.\n2. **Noto'g'ri shakl:** `He are tall.` → He **is** tall. `I is happy.` → I **am** happy.\n3. **Inkorda do ishlatish:** `I don't tired.` → I **am not** tired.\n4. **So'roqda tartibni almashtirmaslik:** `You are ready?` → **Are you** ready? Og'zaki nutqda ohang bilan so'rash mumkin, lekin yozuvda tartibni almashtiring.\n5. **Yoshda have ishlatish:** `I have 14 years.` → I **am** 14.\n\n## Xulosa\n\n- I → **am**; he / she / it → **is**; you / we / they → **are**.\n- Inkor: **not** to be dan keyin: I am not, she isn't, they aren't.\n- So'roq: to be oldinga chiqadi: Are you…? Is she…?\n- Qisqa javob: Yes, I am. / No, I'm not.\n",
  "exercises": "1. am, is yoki are qo'ying: I ___ hungry. My father ___ at work. You ___ late. The cats ___ in the garden. It ___ hot today.\n2. Inkor shaklga o'tkazing: *She is a teacher. We are at home. I am from Russia.*\n3. So'roq gapga aylantiring va qisqa javob bering: *He is your brother. They are students. You are tired.*\n4. O'zingiz va oilangiz haqida to be bilan 6 ta gap yozing: 3 tasi tasdiq, 3 tasi inkor.\n5. Qisqa shaklda yozing: *I am tired. She is a doctor. They are not at home. We are friends. He is not ready.*\n6. Savollarga qisqa javob bering: Are you a student? Is your city big? Are your friends at school? Is it cold today?\n7. So'zlarni tartiblab gap tuzing: *teacher / is / my mother / a*; *you / are / from / where / ?*; *not / we / tired / are*.\n8. Xatolarni tuzating: `He are tall.` `I is happy.` `You are ready?` `I have 14 years.` `She doctor.`\n9. Ingliz tiliga tarjima qiling: *Men charchaganman. Kitob stolda. Ular talaba emas. Siz tayyormisiz? Bugun havo sovuq.*\n10. Do'stingiz bilan o'yin: u mashhur kasbni o'ylaydi, siz `Are you a ...?` savollari bilan topasiz. Kamida 5 ta savol yozing."
 },
 {
  "id": "en-a-an-plurals",
  "module": "ge-foundations",
  "title": "A / an va otlarning ko'plik shakli",
  "summary": "Ingliz tilida \"bitta kitob\" deyish uchun a yoki an kerak, \"kitoblar\" deyish uchun esa -s qo'shimchasi. a va an ni tovushga qarab tanlashni, ko'plik yasash qoidalarini va eng ko'p uchraydigan noto'g'ri ko'plik shakllarini (man → men, child → children) o'rganasiz.",
  "objectives": [
   "a va an ni so'zning birinchi tovushiga qarab tanlash",
   "Otlarga -s va -es qo'shib ko'plik yasash",
   "-y bilan tugagan so'zlarning ko'pligini to'g'ri yozish",
   "Asosiy noto'g'ri (irregular) ko'plik shakllarini bilish"
  ],
  "tags": [
   "boshlang'ich",
   "articles",
   "plurals",
   "grammar",
   "A1"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 5,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=eqY0qNA_k4Q",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun bepul materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Count nouns (birlik va ko'plik)",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/count-nouns"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I have ___ apple.",
     "options": [
      "a",
      "an",
      "—",
      "two"
     ],
     "correctIndex": 1,
     "explanation": "apple unli tovush [e] bilan boshlanadi, shuning uchun an apple."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: She is ___ university student.",
     "options": [
      "a",
      "an",
      "—",
      "the an"
     ],
     "correctIndex": 0,
     "explanation": "university so'zi [yu] tovushi bilan boshlanadi — bu undosh tovush. Shuning uchun a university. Qoida harfga emas, tovushga qarab ishlaydi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "`box` so'zining ko'plik shakli qaysi?",
     "options": [
      "boxs",
      "boxes",
      "boxies",
      "box"
     ],
     "correctIndex": 1,
     "explanation": "-x bilan tugagan so'zlarga -es qo'shiladi: box → boxes."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "`child` (bola) so'zining ko'pligi qaysi?",
     "options": [
      "childs",
      "childes",
      "children",
      "childrens"
     ],
     "correctIndex": 2,
     "explanation": "child — noto'g'ri ko'plikli so'z: child → children."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "`city` (shahar) so'zining ko'plik shaklini yozing.",
     "acceptedAnswers": [
      "cities"
     ],
     "explanation": "Undosh + y bilan tugasa, y → i bo'ladi va -es qo'shiladi: city → cities."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: We waited for ___ hour.",
     "options": [
      "two",
      "an",
      "a",
      "—"
     ],
     "correctIndex": 1,
     "explanation": "hour so'zida h o'qilmaydi, birinchi tovush unli: an hour."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Qaysi birikma to'g'ri?",
     "options": [
      "three book",
      "three a books",
      "three books",
      "a three book"
     ],
     "correctIndex": 2,
     "explanation": "Birdan katta sondan keyin ko'plik shakli ishlatiladi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "`boy` so'zining ko'pligi qaysi?",
     "options": [
      "boy",
      "boys",
      "boies",
      "boyes"
     ],
     "correctIndex": 1,
     "explanation": "Unli + y bo'lsa, oddiy -s qo'shiladi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "`tooth` so'zining ko'pligi qaysi?",
     "options": [
      "teeth",
      "tooths",
      "teeths",
      "toothes"
     ],
     "correctIndex": 0,
     "explanation": "Noto'g'ri ko'plik: tooth → teeth, foot → feet."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Qaysi gapda xato bor?",
     "options": [
      "They are pens.",
      "It is an orange.",
      "She is teacher.",
      "I have a dog."
     ],
     "correctIndex": 2,
     "explanation": "Kasbdan oldin a kerak: She is a teacher."
    },
    {
     "id": "q11",
     "type": "true_false",
     "prompt": "`a` yoki `an` ni tanlash so'zning birinchi HARFIGA bog'liq.",
     "correctIndex": 1,
     "explanation": "Birinchi TOVUSHGA bog'liq: a university, lekin an hour."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: This is an apple. These ___ apples.",
     "options": [
      "a",
      "are",
      "is",
      "am"
     ],
     "correctIndex": 1,
     "explanation": "Ko'plikda are ishlatiladi."
    },
    {
     "id": "q13",
     "type": "multiple_choice",
     "prompt": "Qaysi so'zning ko'pligi -es bilan yasaladi?",
     "options": [
      "cat",
      "pen",
      "watch",
      "day"
     ],
     "correctIndex": 2,
     "explanation": "-ch bilan tugagan so'zga -es qo'shiladi: watches."
    },
    {
     "id": "q14",
     "type": "short_answer",
     "prompt": "`woman` so'zining ko'plik shaklini yozing.",
     "acceptedAnswers": [
      "women"
     ],
     "explanation": "woman → women, man → men."
    }
   ]
  },
  "content": "## \"Bitta\" — a yoki an\n\nIngliz tilida **bitta** narsa haqida gapirganda, uning oldiga **a** yoki **an** qo'yiladi:\n\n> I have **a** book. *(Mening kitobim bor.)*\n>\n> She is **a** student. *(U talaba.)*\n>\n> It is **an** orange. *(Bu apelsin.)*\n\nO'zbek tilida bunday so'z yo'q, shuning uchun uni tushirib qoldirish — eng ko'p uchraydigan xato: `I am student` emas, **I am a student**.\n\n### Qaysi birini tanlash kerak?\n\nQoida **keyingi so'zning birinchi tovushiga** bog'liq:\n\n- **undosh tovush** bilan boshlansa → **a**: a book, a cat, a dog, a pen;\n- **unli tovush** bilan boshlansa → **an**: an apple, an egg, an orange, an umbrella.\n\n**an** og'izda qulay aytilishi uchun kerak: `a apple` deyish qiyin, `an apple` esa ravon.\n\n### Diqqat: harf emas, TOVUSH muhim!\n\n| So'z | Birinchi harf | Birinchi tovush | To'g'ri |\n| --- | --- | --- | --- |\n| university | u (unli harf) | [yu] — undosh tovush | **a** university |\n| hour | h (undosh harf) | [a] — unli tovush, h o'qilmaydi | **an** hour |\n| uniform | u | [yu] | **a** uniform |\n| umbrella | u | [a] | **an** umbrella |\n\n### A / an qachon ishlatilmaydi?\n\n- **Ko'plikda:** `a books` — xato, **books**.\n- **Ism va shahar nomlari oldidan:** `a Aziz`, `a Tashkent` — xato.\n- **Sanalmaydigan narsalar oldidan:** `a water`, `a bread` — xato. Bu mavzuni keyinroq batafsil o'rganamiz.\n\n## Ko'plik: bir nechta narsa\n\n### 1. Asosiy qoida: -s qo'shiladi\n\n| Birlik | Ko'plik |\n| --- | --- |\n| a book | books |\n| a cat | cats |\n| a pen | pens |\n| a student | students |\n\n### 2. -s, -ss, -sh, -ch, -x bilan tugasa: -es\n\nBunday so'zlarga faqat `-s` qo'shilsa, aytish qiyin bo'ladi. Shuning uchun **-es** qo'shiladi va u alohida bo'g'in bo'lib eshitiladi:\n\n| Birlik | Ko'plik |\n| --- | --- |\n| a bus | buses |\n| a class | classes |\n| a dish | dishes |\n| a watch | watches |\n| a box | boxes |\n\n### 3. Undosh + y bilan tugasa: y → ies\n\n| Birlik | Ko'plik |\n| --- | --- |\n| a city | cities |\n| a baby | babies |\n| a country | countries |\n\nLekin **unli + y** bo'lsa, oddiy -s qo'shiladi: a boy → **boys**, a day → **days**, a key → **keys**.\n\n### 4. Noto'g'ri (irregular) ko'pliklar\n\nBa'zi so'zlar qoidaga bo'ysunmaydi, ularni yodlash kerak:\n\n| Birlik | Ko'plik | Ma'nosi |\n| --- | --- | --- |\n| man | **men** | erkak — erkaklar |\n| woman | **women** | ayol — ayollar |\n| child | **children** | bola — bolalar |\n| person | **people** | odam — odamlar |\n| foot | **feet** | oyoq — oyoqlar |\n| tooth | **teeth** | tish — tishlar |\n| mouse | **mice** | sichqon — sichqonlar |\n\n## Son bilan ishlatish\n\nO'zbek tilida \"uchta kitob\" deymiz, ko'plik qo'shimchasi kerak emas. Ingliz tilida esa birdan katta sondan keyin **ko'plik shakli majburiy**:\n\n> one book → two book**s** → three book**s**\n>\n> one child → five **children**\n\n`three book` — **xato**, to'g'risi **three books**.\n\n## To be bilan birga\n\n> It **is** a pen. → They **are** pens.\n>\n> This **is** an apple. → These **are** apples.\n\n## Keng tarqalgan xatolar\n\n1. **a/an ni tushirib qoldirish:** `She is teacher.` → She is **a** teacher.\n2. **Ko'plikda a:** `a students` → **students**.\n3. **Sondan keyin birlik:** `two cat` → two **cats**.\n4. **Noto'g'ri ko'plik:** `childs`, `mans`, `peoples` → **children**, **men**, **people**.\n5. **Harfga qarab tanlash:** `an university` → **a** university.\n\n## Xulosa\n\n- Bitta narsa: undosh tovushdan oldin **a**, unli tovushdan oldin **an**.\n- Ko'plik: odatda **-s**, -s/-sh/-ch/-x dan keyin **-es**, undosh + y → **-ies**.\n- Noto'g'ri ko'pliklarni yodlang: men, women, children, people, feet, teeth.\n- Birdan katta sondan keyin har doim ko'plik shakli ishlatiladi.\n",
  "exercises": "1. a yoki an qo'ying: ___ egg, ___ dog, ___ hour, ___ umbrella, ___ university, ___ elephant, ___ car.\n2. Ko'plik shaklini yozing: pen, bus, baby, boy, watch, woman, tooth, country.\n3. Xatolarni tuzating: `I am student.` `I have two brother.` `There are five childs.` `It is a apple.`\n4. Sinfxonangiz yoki xonangizdagi 8 ta narsani sanab, ko'plikda yozing. Masalan: *two windows, ten chairs, one door*.\n5. Ko'plikdan birlikka o'tkazing va a yoki an qo'ying: *eggs, boxes, cities, children, umbrellas, men*.\n6. To'g'ri variantni tanlang: two (child / children), a (key / keys), five (bus / buses), one (person / people), three (foot / feet).\n7. Gaplarni ko'plikka o'tkazing: *It is a pen. This is an apple. It is a baby.*\n8. -s, -es va -ies guruhlariga ajrating: *class, country, day, dish, cat, baby, box, key, student*.\n9. Ingliz tiliga tarjima qiling: *ikkita ayol, bitta tuxum, beshta shahar, uchta sichqon, bitta universitet*.\n10. Sumkangizda nimalar borligini 6 ta gapda yozing. Masalan: *I have two pens. I have an apple.*"
 },
 {
  "id": "en-present-simple",
  "module": "ge-tenses",
  "title": "Present Simple: oddiy hozirgi zamon",
  "summary": "Har kuni, doim yoki odatda bajariladigan ishlar haqida gapirishni o'rganamiz: I play football, she reads books. Present Simple qachon ishlatilishini, he/she/it bilan qo'shiladigan -s qo'shimchasini, do / does yordamida inkor va so'roq gaplar tuzishni bilib olasiz.",
  "objectives": [
   "Present Simple qachon ishlatilishini tushunish",
   "he / she / it bilan fe'lga -s (-es) qo'shish",
   "don't / doesn't bilan inkor gap tuzish",
   "Do / Does bilan so'roq gap tuzish va qisqa javob berish"
  ],
  "tags": [
   "boshlang'ich",
   "present simple",
   "tenses",
   "grammar",
   "A1"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=LaooWGqmJzg",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun bepul materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Present simple",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-simple"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang:",
     "options": [
      "She play tennis.",
      "She plays tennis.",
      "She playes tennis.",
      "She is play tennis."
     ],
     "correctIndex": 1,
     "explanation": "he / she / it bilan fe'lga -s qo'shiladi: She plays tennis."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: He ___ like coffee.",
     "options": [
      "don't",
      "doesn't",
      "isn't",
      "not"
     ],
     "correctIndex": 1,
     "explanation": "he / she / it bilan inkor doesn't orqali yasaladi: He doesn't like coffee."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "To'g'ri so'roq gapni tanlang:",
     "options": [
      "Does she lives here?",
      "Do she live here?",
      "Does she live here?",
      "She does live here?"
     ],
     "correctIndex": 2,
     "explanation": "Does ishlatilganda fe'lga -s qo'shilmaydi: Does she live here?"
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Present Simple har kuni yoki odatda bajariladigan ishlar haqida gapirganda ishlatiladi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Masalan: I get up at 7 every day. Shuningdek, doimiy faktlar uchun ham: Water boils at 100°C."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "`watch` fe'lining he/she/it shaklini yozing (She ___ TV).",
     "acceptedAnswers": [
      "watches"
     ],
     "explanation": "-ch bilan tugagan fe'llarga -es qo'shiladi: watch → watches."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: My brother ___ at school every day.",
     "options": [
      "studys",
      "study",
      "studying",
      "studies"
     ],
     "correctIndex": 3,
     "explanation": "Undosh + y: study → studies (he / she / it)."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: We ___ in Tashkent.",
     "options": [
      "lives",
      "are live",
      "live",
      "living"
     ],
     "correctIndex": 2,
     "explanation": "we bilan fe'lning o'zi ishlatiladi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: She ___ two sisters.",
     "options": [
      "is have",
      "haves",
      "have",
      "has"
     ],
     "correctIndex": 3,
     "explanation": "have fe'li he / she / it bilan has bo'ladi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "`They play football.` gapining inkor shakli qaysi?",
     "options": [
      "They aren't play football.",
      "They don't play football.",
      "They not play football.",
      "They doesn't play football."
     ],
     "correctIndex": 1,
     "explanation": "they bilan don't ishlatiladi."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "`Does he work here?` savoliga to'g'ri qisqa javob qaysi?",
     "options": [
      "Yes, he do.",
      "Yes, he is.",
      "Yes, he does.",
      "Yes, he works."
     ],
     "correctIndex": 2,
     "explanation": "Does bilan berilgan savolga does bilan javob beriladi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "`always` so'zi qaysi gapda to'g'ri joyda turibdi?",
     "options": [
      "I drink tea I always.",
      "I drink always tea.",
      "Always drink I tea.",
      "I always drink tea."
     ],
     "correctIndex": 3,
     "explanation": "Bunday so'zlar odatda fe'ldan oldin turadi."
    },
    {
     "id": "q12",
     "type": "true_false",
     "prompt": "`She doesn't likes fish.` gapi to'g'ri.",
     "correctIndex": 1,
     "explanation": "doesn't dan keyin fe'lga -s qo'shilmaydi: She doesn't like fish."
    },
    {
     "id": "q13",
     "type": "multiple_choice",
     "prompt": "Qaysi gap umumiy haqiqatni bildiradi?",
     "options": [
      "I get up at 7.",
      "She likes music.",
      "We live in Bukhara.",
      "The sun rises in the east."
     ],
     "correctIndex": 3,
     "explanation": "Quyoshning sharqdan chiqishi har doim to'g'ri fakt. Qolganlari odat, yoqtirish va doimiy holat."
    },
    {
     "id": "q14",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: Where ___ you live?",
     "options": [
      "do",
      "is",
      "does",
      "are"
     ],
     "correctIndex": 0,
     "explanation": "you bilan do ishlatiladi."
    },
    {
     "id": "q15",
     "type": "short_answer",
     "prompt": "`go` fe'lining he/she/it shaklini yozing (He ___ to school).",
     "acceptedAnswers": [
      "goes"
     ],
     "explanation": "-o bilan tugagan fe'lga -es qo'shiladi: go → goes."
    }
   ]
  },
  "content": "## Present Simple qachon ishlatiladi?\n\n**Present Simple** (oddiy hozirgi zamon) quyidagi holatlarda ishlatiladi:\n\n1. **Odatlar va takrorlanadigan ishlar:**\n   > I **get up** at 7 every day. *(Men har kuni soat 7 da turaman.)*\n2. **Doimiy holatlar:**\n   > We **live** in Tashkent. *(Biz Toshkentda yashaymiz.)*\n3. **Umumiy haqiqatlar va faktlar:**\n   > The sun **rises** in the east. *(Quyosh sharqdan chiqadi.)*\n4. **Yoqtirish va fikrlar:**\n   > I **like** pizza. She **loves** music.\n\nO'zbek tilida bu ko'pincha **-aman, -asan, -adi** shakllariga to'g'ri keladi: o'ynayman, o'qiydi, yashaymiz.\n\n## Tasdiq gap\n\n| Olmosh | Fe'l | Misol |\n| --- | --- | --- |\n| I / you / we / they | fe'lning o'zi | I **play** football. |\n| he / she / it | fe'l + **s** | He **plays** football. |\n\nEng muhim qoida: **he, she, it** bilan fe'lga **-s** qo'shiladi.\n\n> I work. You work. We work. They work.\n>\n> He work**s**. She work**s**. It work**s**.\n\nIsm bo'lsa ham: *Aziz play**s** chess.* *My mother cook**s** every day.*\n\n### -s qo'shish qoidalari\n\n| Qoida | Misol |\n| --- | --- |\n| Odatda **-s** | read → read**s**, like → like**s** |\n| -s, -sh, -ch, -x, -o bilan tugasa — **-es** | watch → watch**es**, go → go**es**, do → do**es** |\n| Undosh + y — **y → ies** | study → stud**ies**, fly → fl**ies** |\n| Unli + y — oddiy **-s** | play → play**s** |\n| Noto'g'ri fe'l | have → **has** |\n\n## Inkor gap: don't / doesn't\n\n| Olmosh | Inkor | Misol |\n| --- | --- | --- |\n| I / you / we / they | **don't** + fe'l | I **don't like** fish. |\n| he / she / it | **doesn't** + fe'l | She **doesn't like** fish. |\n\n`don't` = do not, `doesn't` = does not.\n\n⚠️ **doesn't** dan keyin fe'lga **-s qo'shilmaydi**, chunki `-s` allaqachon **does** ga o'tgan:\n\n- ❌ She doesn't like**s** fish.\n- ✅ She doesn't **like** fish.\n\n## So'roq gap: Do / Does\n\n| Olmosh | So'roq | Misol |\n| --- | --- | --- |\n| I / you / we / they | **Do** + olmosh + fe'l? | **Do** you **speak** English? |\n| he / she / it | **Does** + olmosh + fe'l? | **Does** he **speak** English? |\n\nBu yerda ham **Does** bilan fe'lga -s qo'shilmaydi: `Does he speaks?` — xato.\n\n### Qisqa javoblar\n\n| Savol | Ha | Yo'q |\n| --- | --- | --- |\n| Do you like music? | Yes, I **do**. | No, I **don't**. |\n| Does she play chess? | Yes, she **does**. | No, she **doesn't**. |\n| Do they live here? | Yes, they **do**. | No, they **don't**. |\n\n### So'roq so'zlar bilan\n\n> **Where do** you live? — I live in Fergana.\n>\n> **What does** he do? — He is a doctor. *(U nima ish qiladi?)*\n>\n> **When do** you get up? — At 7 o'clock.\n\n## Vaqt so'zlari\n\nPresent Simple bilan ko'pincha quyidagi so'zlar ishlatiladi:\n\n| So'z | Ma'nosi |\n| --- | --- |\n| always | doim |\n| usually | odatda |\n| often | tez-tez |\n| sometimes | ba'zan |\n| never | hech qachon |\n| every day / every week | har kuni / har hafta |\n\nBu so'zlar odatda **fe'ldan oldin** turadi:\n\n> I **always** drink tea in the morning.\n>\n> She **never** eats meat.\n\n## Namuna matn\n\n> My name is Dilshod. I **live** in Samarkand. I **get up** at 6:30 every day. I **go** to school by bus. My sister Madina **studies** at university. She **likes** books and she **reads** a lot. My father **works** in a bank. He **doesn't work** on Sundays. On Sundays we **visit** our grandparents.\n\n## Keng tarqalgan xatolar\n\n1. **-s ni unutish:** `He like football.` → He **likes** football.\n2. **doesn't/does bilan -s:** `She doesn't likes.` → She doesn't **like**. `Does he plays?` → Does he **play**?\n3. **to be va boshqa fe'lni aralashtirish:** `I am play football.` → I **play** football.\n4. **Inkorda not ni o'zi:** `I not like it.` → I **don't** like it.\n5. **have/has:** `She have a cat.` → She **has** a cat.\n\n## Xulosa\n\n- Present Simple — odatlar, doimiy holatlar va faktlar uchun.\n- he / she / it bilan fe'lga **-s** qo'shiladi.\n- Inkor: **don't / doesn't** + fe'l (-s siz).\n- So'roq: **Do / Does** + olmosh + fe'l (-s siz)?\n\n**Tabriklaymiz!** Siz ingliz tilining birinchi poydevorini qo'ydingiz: alifbo, salomlashish, olmoshlar, to be, a/an, ko'plik va Present Simple. Bu bilimlar bilan o'zingiz va kundalik hayotingiz haqida oddiy gaplar tuza olasiz.\n",
  "exercises": "1. Fe'lni to'g'ri shaklda yozing: She (watch) TV every evening. They (live) in Bukhara. My brother (study) at school. He (have) two sisters. I (go) to the gym on Mondays.\n2. Inkor va so'roq shaklga o'tkazing: *He plays the piano. We like football. She speaks French.*\n3. Kun tartibingiz haqida 8 gapdan iborat matn yozing: qachon turasiz, nima yeysiz, qanday borasiz, nima qilasiz. Kamida 3 ta vaqt so'zidan foydalaning.\n4. Oila a'zolaringizdan biri haqida 5 ta gap yozing. he/she bilan **-s** qo'shishni unutmang!\n5. Fe'llarning he/she/it shaklini yozing: *play, watch, fly, have, do, read, go, wash, carry, buy*.\n6. don't yoki doesn't qo'ying: I ___ eat meat. He ___ speak French. We ___ live here. My cat ___ like milk. They ___ work on Sundays.\n7. Savol tuzing: *(you / like / music)*, *(your father / drive / a car)*, *(they / live / in Bukhara)*, *(where / she / work)*.\n8. Xatolarni tuzating: `He like football.` `I am play chess.` `Does she goes to school?` `I not like tea.` `She have a dog.`\n9. always, usually, often, sometimes, never so'zlarining har biri bilan o'zingiz haqingizda bittadan gap yozing.\n10. Ingliz tiliga tarjima qiling: *U (qiz bola) har kuni kitob o'qiydi. Biz go'sht yemaymiz. Siz ingliz tilida gapirasizmi? Otam bankda ishlaydi.*\n11. Darsdagi namuna matnni do'stingiz haqida, **he** yoki **she** bilan qayta yozing."
 },
 {
  "id": "en-present-continuous",
  "module": "ge-tenses",
  "title": "Present Continuous: hozirgi davomli zamon",
  "summary": "Hozir davom etayotgan ishlar haqida gapirishni o'rganamiz: I'm reading, she is working. Present Continuous qanday yasalishini, -ing qo'shimchasi qanday yozilishini, to'rtta asosiy ishlatilish holatini va davomli zamonda ishlatilmaydigan fe'llarni bilib olasiz.",
  "objectives": [
   "am / is / are + fe'l-ing yordamida darak, inkor va so'roq gap tuzish",
   "-ing qo'shimchasini to'g'ri yozish",
   "Present Continuous ishlatiladigan to'rtta holatni farqlash",
   "Present Simple bilan Present Continuous farqini tushunish"
  ],
  "tags": [
   "boshlang'ich",
   "present continuous",
   "tenses",
   "grammar",
   "A1",
   "A2"
  ],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 2,
  "lastReviewedAt": "2026-12-31",
  "video": "https://www.youtube.com/watch?v=fs0IzXCPnhY",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Present continuous",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-continuous"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang:",
     "options": [
      "He running very fast.",
      "He is running very fast.",
      "He is run very fast.",
      "He are running very fast."
     ],
     "correctIndex": 1,
     "explanation": "Present Continuous am / is / are va fe'lning -ing shakli bilan yasaladi. He bilan is ishlatiladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Qaysi so'z to'g'ri yozilgan?",
     "options": [
      "swiming",
      "writeing",
      "making",
      "runing"
     ],
     "correctIndex": 2,
     "explanation": "make oxiridagi e tushib qoladi: making. Qolganlarining to'g'ri shakli: swimming, writing, running."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I ___ this word.",
     "options": [
      "am understanding",
      "understand",
      "understanding",
      "is understand"
     ],
     "correctIndex": 1,
     "explanation": "understand holat fe'li, shuning uchun odatda davomli zamonda ishlatilmaydi: I understand this word."
    },
    {
     "id": "q4",
     "type": "true_false",
     "prompt": "Present Continuous kelajakdagi kelishilgan reja uchun ham ishlatiladi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Masalan: I'm meeting Aziz tomorrow. Uchrashuv oldindan kelishilgan."
    },
    {
     "id": "q5",
     "type": "multiple_choice",
     "prompt": "Qaysi gapda ish ayni paytda bo'layotgani aytilgan?",
     "options": [
      "I drink tea every morning.",
      "I'm drinking tea now.",
      "I often drink tea.",
      "I never drink tea."
     ],
     "correctIndex": 1,
     "explanation": "now so'zi va am drinking shakli ish hozir bo'layotganini bildiradi. Qolgan gaplar odat haqida."
    },
    {
     "id": "q6",
     "type": "short_answer",
     "prompt": "`lie` fe'lining -ing shaklini yozing.",
     "acceptedAnswers": [
      "lying"
     ],
     "explanation": "-ie bilan tugagan fe'llarda bu harflar o'rniga y yoziladi: lie → lying, die → dying."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: Look! It ___.",
     "options": [
      "snows",
      "are snowing",
      "snowing",
      "is snowing"
     ],
     "correctIndex": 3,
     "explanation": "Look! so'zi ish ayni paytda bo'layotganini ko'rsatadi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "`run` fe'lining -ing shakli qaysi?",
     "options": [
      "runing",
      "running",
      "runeing",
      "runs"
     ],
     "correctIndex": 1,
     "explanation": "Bitta unli va bitta undosh bilan tugagan qisqa fe'lda undosh ikkilanadi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "`They are sleeping.` gapining inkor shakli qaysi?",
     "options": [
      "They aren't sleeping.",
      "They don't sleeping.",
      "They isn't sleeping.",
      "They not are sleeping."
     ],
     "correctIndex": 0,
     "explanation": "are dan keyin not qo'shiladi: aren't."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: What ___ you doing?",
     "options": [
      "does",
      "are",
      "is",
      "do"
     ],
     "correctIndex": 1,
     "explanation": "you bilan are ishlatiladi: What are you doing?"
    },
    {
     "id": "q11",
     "type": "true_false",
     "prompt": "`I'm knowing the answer.` gapi to'g'ri.",
     "correctIndex": 1,
     "explanation": "know holat fe'li: I know the answer."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "Qaysi gap vaqtinchalik vaziyatni bildiradi?",
     "options": [
      "My cousin is living with us at the moment.",
      "My cousin lives in Bukhara.",
      "Water boils at 100°C.",
      "I get up at 7 every day."
     ],
     "correctIndex": 0,
     "explanation": "at the moment: hozircha, vaqtincha."
    },
    {
     "id": "q13",
     "type": "multiple_choice",
     "prompt": "\"Men hozir choy ichyapman\" gapining tarjimasi qaysi?",
     "options": [
      "I drinking tea now.",
      "I drink tea now every day.",
      "I'm drinking tea now.",
      "I'm drink tea now."
     ],
     "correctIndex": 2,
     "explanation": "Hozir bo'layotgan ish: am + drinking."
    },
    {
     "id": "q14",
     "type": "short_answer",
     "prompt": "`write` fe'lining -ing shaklini yozing.",
     "acceptedAnswers": [
      "writing"
     ],
     "explanation": "Oxiridagi o'qilmaydigan e tushib qoladi: writing."
    }
   ]
  },
  "content": "## Present Continuous nimani bildiradi?\n\n**Present Continuous** (hozirgi davomli zamon) ish ayni paytda davom etayotganini bildiradi. O'zbek tilida unga **qilyapman, o'qiyapman, ketyapman** kabi shakllar to'g'ri keladi.\n\n> I **am doing** my homework. *(Men uy vazifamni qilyapman.)*\n\nIsh boshlangan, lekin hali tugamagan.\n\n## Yasalishi\n\nGap uch qismdan tuziladi: **ega + am / is / are + fe'l-ing**.\n\n| Ega | Yordamchi fe'l | To'liq shakli | Qisqa shakli |\n| --- | --- | --- | --- |\n| I | **am** | I **am** reading. | I**'m** reading. |\n| he / she / it | **is** | She **is** reading. | She**'s** reading. |\n| you / we / they | **are** | They **are** reading. | They**'re** reading. |\n\n## -ing qo'shimchasining yozilishi\n\n| Qoida | Misol |\n| --- | --- |\n| O'qilmaydigan **e** tushib qoladi | write → writ**ing**, make → mak**ing** |\n| Qisqa fe'l bitta unli va bitta undosh bilan tugasa, oxirgi undosh ikkilanadi | run → ru**nn**ing, sit → si**tt**ing, swim → swi**mm**ing |\n| **ie** o'rniga **y** yoziladi | lie → l**y**ing, die → d**y**ing |\n| Boshqa fe'llar o'zgarmaydi | play → play**ing**, study → study**ing** |\n\nOxirgi undosh **w, x, y** bo'lsa, u ikkilanmaydi: snow → snowing, fix → fixing, play → playing.\n\n## Inkor gap\n\nInkor shaklida **am, is, are** dan keyin **not** qo'yiladi.\n\n> I**'m not** sleeping. *(Men uxlamayapman.)*\n>\n> He **isn't** sleeping. *(U uxlamayapti.)*\n>\n> They **aren't** sleeping. *(Ular uxlashmayapti.)*\n\n## So'roq gap\n\nSo'roq shaklida **am, is, are** eganing oldiga chiqadi.\n\n> **Is** she **working**? *(U ishlayaptimi?)*\n>\n> What **are** you **doing**? *(Siz nima qilyapsiz?)*\n\nQisqa javoblar: *Yes, I **am**. No, I**'m not**. Yes, she **is**. No, she **isn't**.*\n\n## Qachon ishlatiladi?\n\n### 1. Ayni hozir bo'layotgan ish\n\n> The baby **is sleeping**. *(Chaqaloq uxlayapti.)*\n>\n> Look, it**'s snowing**. *(Qarang, qor yog'yapti.)*\n\nBu ma'noda ko'pincha **now** (hozir), **at the moment** (ayni paytda), **look** (qarang), **listen** (tinglang) so'zlari uchraydi.\n\n### 2. Vaqtinchalik ish yoki vaziyat\n\n> I**'m reading** a great book this week. *(Bu hafta ajoyib kitob o'qiyapman.)*\n>\n> My cousin **is living** with us at the moment. *(Amakivachcham hozircha biz bilan yashayapti.)*\n\nGapirayotgan paytda kitob qo'lda bo'lmasligi mumkin, lekin o'qish hali tugamagan.\n\n### 3. Asta-sekin o'zgarayotgan vaziyat\n\n> It**'s getting** dark. *(Qorong'i tushyapti.)*\n>\n> My English **is getting** better. *(Ingliz tilim yaxshilanyapti.)*\n\n### 4. Kelajakdagi kelishilgan reja\n\n> I**'m meeting** Aziz tomorrow. *(Ertaga Aziz bilan uchrashaman.)*\n\nBu ma'noda odatda vaqt ko'rsatiladi: **tomorrow, tonight, on Sunday**.\n\n## Present Simple bilan farqi\n\n| Present Simple | Present Continuous |\n| --- | --- |\n| Odat, doimiy holat | Ayni paytdagi ish |\n| I **drink** tea every morning. | I**'m drinking** tea now. |\n| Men har kuni ertalab choy ichaman. | Men hozir choy ichyapman. |\n\n## Holat fe'llari\n\nAyrim fe'llar harakatni emas, holatni bildiradi va odatda davomli zamonda ishlatilmaydi.\n\n| Fe'l | Ma'nosi |\n| --- | --- |\n| know | bilmoq |\n| like | yoqtirmoq |\n| want | xohlamoq |\n| understand | tushunmoq |\n| need | kerak bo'lmoq |\n| believe | ishonmoq |\n\n- ✅ I **know** the answer.\n- ❌ I'm knowing the answer.\n\n## Keng tarqalgan xatolar\n\n1. **Yordamchi fe'lni unutish:** `He running very fast.` → He **is** running very fast.\n2. **Undoshni ikkilantirmaslik:** `They are swiming.` → They are swi**mm**ing.\n3. **-ing ni unutish:** `She is work now.` → She is work**ing** now.\n4. **Holat fe'liga -ing qo'shish:** `I'm wanting some water.` → I **want** some water.\n\n## Xulosa\n\n- Yasalishi: **am / is / are + fe'l-ing**.\n- Inkor: **am / is / are + not + fe'l-ing**. So'roq: **am / is / are + ega + fe'l-ing?**\n- Ishlatilishi: ayni paytdagi ish, vaqtinchalik vaziyat, o'zgarish va kelishilgan reja.\n- **know, like, want, understand, need, believe** odatda davomli zamonda ishlatilmaydi.\n",
  "exercises": "1. Fe'llarning -ing shaklini yozing: *write, run, play, lie, make, sit, study, swim*.\n2. Qavs ichidagi fe'lni Present Continuous'da yozing: Look! It (snow). They (play) football now. I (not / sleep). My sister (read) a book at the moment. What you (do)?\n3. Ingliz tiliga tarjima qiling: *Ular futbol o'ynashyapti. U (qiz bola) hozir uxlamayapti. Siz nima yeyapsiz? Men bu so'zni tushunaman.*\n4. Present Simple yoki Present Continuous'ni tanlang: I (drink) tea every morning. Be quiet, the baby (sleep). She (know) the answer. We (meet) Aziz tomorrow.\n5. Atrofingizda hozir nimalar bo'layotgani haqida beshta gap yozing. Masalan: *A man is walking.*\n6. Gaplarni so'roq shaklga o'tkazing: *She is working. They are playing football. You are reading.*\n7. Qisqa javob bering: Are you sitting now? Is it raining? Is your teacher speaking? Are your friends playing?\n8. Xatolarni tuzating: `He running.` `They are swiming.` `She is work now.` `I'm wanting some water.`\n9. Ertangi kun uchun 3 ta kelishilgan rejangizni yozing. Masalan: *I'm meeting Aziz tomorrow.*\n10. Har bir fe'l bilan ikkita gap yozing, biri odat, biri hozir haqida: *read, eat, play*."
 },
 {
  "id": "en-past-simple",
  "module": "ge-tenses",
  "title": "Past Simple: oddiy o'tgan zamon",
  "summary": "O'tmishda bo'lib, tugagan ishlar haqida gapirishni o'rganamiz: I watched a film, we moved to Tashkent. -ed qo'shimchasining yozilishi va talaffuzi, noto'g'ri fe'llar, didn't va did bilan inkor va so'roq gaplar, was / were va vaqt so'zlarini bilib olasiz.",
  "objectives": [
   "To'g'ri va noto'g'ri fe'llarning o'tgan zamon shaklini ishlatish",
   "-ed qo'shimchasini to'g'ri yozish va talaffuz qilish",
   "didn't bilan inkor, did bilan so'roq gap tuzish",
   "was va were shakllarini farqlash"
  ],
  "tags": [
   "boshlang'ich",
   "past simple",
   "irregular verbs",
   "tenses",
   "grammar",
   "A1",
   "A2"
  ],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 3,
  "lastReviewedAt": "2026-12-31",
  "video": "https://www.youtube.com/watch?v=7QGVzClq0Hk",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Past simple",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/past-simple"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang:",
     "options": [
      "She didn't went to school.",
      "She didn't go to school.",
      "She don't went to school.",
      "She not go to school."
     ],
     "correctIndex": 1,
     "explanation": "didn't dan keyin fe'l asosiy shaklda turadi: She didn't go to school."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`study` fe'lining Past Simple shakli qaysi?",
     "options": [
      "studyed",
      "studed",
      "studied",
      "study"
     ],
     "correctIndex": 2,
     "explanation": "Fe'l undosh va y bilan tugasa, y o'rniga i yoziladi: study → studied."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Qaysi so'zda -ed qo'shimchasi /id/ deb o'qiladi?",
     "options": [
      "worked",
      "played",
      "wanted",
      "watched"
     ],
     "correctIndex": 2,
     "explanation": "/id/ talaffuzi faqat t yoki d tovushi bilan tugagan fe'llarda bo'ladi: wanted, needed. worked va watched so'zlarida /t/, played so'zida /d/ eshitiladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: They ___ at home yesterday.",
     "options": [
      "was",
      "were",
      "did",
      "are"
     ],
     "correctIndex": 1,
     "explanation": "you, we va they bilan were ishlatiladi: They were at home yesterday."
    },
    {
     "id": "q5",
     "type": "true_false",
     "prompt": "`Did you saw the film?` gapi to'g'ri.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Did dan keyin fe'l asosiy shaklda turadi: Did you see the film?"
    },
    {
     "id": "q6",
     "type": "short_answer",
     "prompt": "`buy` fe'lining Past Simple shaklini yozing.",
     "acceptedAnswers": [
      "bought"
     ],
     "explanation": "buy noto'g'ri fe'l, uning o'tgan zamon shakli yod olinadi: buy → bought."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "`go` fe'lining Past Simple shakli qaysi?",
     "options": [
      "goed",
      "gone",
      "goes",
      "went"
     ],
     "correctIndex": 3,
     "explanation": "go noto'g'ri fe'l: go → went."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: We ___ to Tashkent in 2020.",
     "options": [
      "move",
      "moving",
      "were move",
      "moved"
     ],
     "correctIndex": 3,
     "explanation": "in 2020 tugagan vaqt, demak Past Simple: moved."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "`stop` fe'lining Past Simple shakli qaysi?",
     "options": [
      "stopped",
      "stoped",
      "stopt",
      "stopping"
     ],
     "correctIndex": 0,
     "explanation": "Qisqa fe'lda oxirgi undosh ikkilanadi: stopped."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: Where ___ you go yesterday?",
     "options": [
      "did",
      "were",
      "do",
      "was"
     ],
     "correctIndex": 0,
     "explanation": "Past Simple da savol did bilan yasaladi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I ___ tired last night.",
     "options": [
      "am",
      "did",
      "were",
      "was"
     ],
     "correctIndex": 3,
     "explanation": "I bilan was ishlatiladi."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "`I saw him.` gapining inkor shakli qaysi?",
     "options": [
      "I didn't see him.",
      "I not saw him.",
      "I wasn't see him.",
      "I didn't saw him."
     ],
     "correctIndex": 0,
     "explanation": "didn't dan keyin fe'l asosiy shaklda: see."
    },
    {
     "id": "q13",
     "type": "multiple_choice",
     "prompt": "`ago` so'zi qaysi birikmada to'g'ri ishlatilgan?",
     "options": [
      "in two days ago",
      "two ago days",
      "ago two days",
      "two days ago"
     ],
     "correctIndex": 3,
     "explanation": "ago vaqt ifodasidan keyin turadi."
    },
    {
     "id": "q14",
     "type": "true_false",
     "prompt": "`worked` so'zi oxirida /t/ tovushi eshitiladi.",
     "correctIndex": 0,
     "explanation": "k jarangsiz tovush, undan keyin -ed /t/ deb o'qiladi."
    },
    {
     "id": "q15",
     "type": "short_answer",
     "prompt": "`eat` fe'lining Past Simple shaklini yozing.",
     "acceptedAnswers": [
      "ate"
     ],
     "explanation": "eat → ate noto'g'ri fe'l, yod olinadi."
    }
   ]
  },
  "content": "## Past Simple nimani bildiradi?\n\n**Past Simple** (oddiy o'tgan zamon) o'tmishda bo'lib, **tugagan** ishni bildiradi.\n\n> I **watched** a film yesterday. *(Kecha men film ko'rdim.)*\n\nIsh ham, uning vaqti ham tugagan.\n\n## Yasalishi\n\nIngliz tilida fe'llar ikki guruhga bo'linadi:\n\n- **to'g'ri fe'llar** (regular verbs): o'tgan zamonda **-ed** qo'shiladi;\n- **noto'g'ri fe'llar** (irregular verbs): o'tgan zamon shakli yod olinadi.\n\nShakl barcha egalar uchun bir xil: I **worked**, he **worked**, they **worked**.\n\n### -ed qo'shimchasining yozilishi\n\n| Qoida | Misol |\n| --- | --- |\n| Odatda **-ed** | work → work**ed**, watch → watch**ed** |\n| **e** bilan tugasa, faqat **-d** | live → live**d** |\n| Undosh + y: **y** o'rniga **i** | study → stud**ied** |\n| Unli + y: o'zgarmaydi | play → play**ed** |\n| Qisqa fe'l bitta unli va bitta undosh bilan tugasa, oxirgi undosh ikkilanadi | stop → sto**pp**ed |\n\n### -ed qo'shimchasining talaffuzi\n\n| Talaffuz | Qachon | Misol |\n| --- | --- | --- |\n| /t/ | jarangsiz tovushdan keyin | worked, watched, stopped, washed |\n| /d/ | jarangli tovushdan keyin | played, lived, moved |\n| /id/ | faqat **t** yoki **d** tovushidan keyin | wanted, needed |\n\n⚠️ *worked* so'zi \"uorkid\" emas, \"uorkt\" kabi o'qiladi: ortiqcha **i** tovushi qo'shilmaydi.\n\n### Eng ko'p ishlatiladigan noto'g'ri fe'llar\n\n| Fe'l | Past Simple | Ma'nosi |\n| --- | --- | --- |\n| go | **went** | bormoq |\n| see | **saw** | ko'rmoq |\n| eat | **ate** | yemoq |\n| buy | **bought** | sotib olmoq |\n| have | **had** | ega bo'lmoq |\n| do | **did** | qilmoq |\n| come | **came** | kelmoq |\n| take | **took** | olmoq |\n| make | **made** | yasamoq |\n| get | **got** | olmoq, erishmoq |\n\n> I **went** to school. *(Men maktabga bordim.)*\n\nKuniga beshtadan yangi fe'l yodlash tavsiya etiladi.\n\n## Inkor gap: didn't\n\n**Ega + didn't + fe'lning asosiy shakli**\n\n> I **didn't watch** TV. *(Men televizor ko'rmadim.)*\n>\n> She **didn't go**. *(U bormadi.)*\n\n⚠️ **didn't** dan keyin fe'l asosiy shaklda turadi:\n\n- ❌ didn't watched, didn't went\n- ✅ didn't **watch**, didn't **go**\n\n## So'roq gap: did\n\n**Did + ega + fe'lning asosiy shakli?**\n\n> **Did** you **see** Malika? *(Siz Malikani ko'rdingizmi?)* — Yes, I **did**. / No, I **didn't**.\n\nSo'roq so'zi **did** dan oldin keladi:\n\n> **Where did** you go? *(Siz qayerga bordingiz?)*\n>\n> **What did** you eat? *(Siz nima yedingiz?)*\n\nUchta shaklni solishtiring:\n\n| Darak | Inkor | So'roq |\n| --- | --- | --- |\n| I watch**ed**. | I **didn't** watch. | **Did** you watch? |\n\n## To be: was va were\n\n| Ega | Shakl | Misol |\n| --- | --- | --- |\n| I / he / she / it | **was** | I **was** tired. *(Men charchagan edim.)* |\n| you / we / they | **were** | They **were** at home. *(Ular uyda edilar.)* |\n\n**To be** bilan **did** ishlatilmaydi:\n\n> I **wasn't** tired. **Were** you at home?\n\n## Qachon ishlatiladi?\n\n### 1. O'tmishda bir marta bo'lib tugagan ish\n\n> We **moved** to Tashkent in 2020. *(Biz 2020-yilda Toshkentga ko'chib keldik.)*\n\n### 2. Ketma-ket bo'lgan ishlar\n\n> I **got up**, **washed** my face and **had** breakfast. *(Men turdim, yuzimni yuvdim va nonushta qildim.)*\n\n### 3. O'tmishdagi odat\n\n> When I **was** little, I **played** outside every day. *(Kichkinaligimda har kuni ko'chada o'ynardim.)*\n\n## Vaqt so'zlari\n\n| So'z | Ma'nosi |\n| --- | --- |\n| yesterday | kecha |\n| last week | o'tgan hafta |\n| in 2020 | 2020-yilda |\n| two days **ago** | ikki kun oldin |\n\n**Ago** vaqt ifodasidan **keyin** qo'yiladi: two days ago.\n\n## Namuna matn\n\n> Last Sunday I **went** to the bazaar with my grandfather. We **bought** a big watermelon. It **was** very heavy. We **didn't walk** home. We **took** a taxi.\n\n*O'tgan yakshanba men bobom bilan bozorga bordim. Biz katta tarvuz sotib oldik. U juda og'ir edi. Biz uyga piyoda qaytmadik. Taksiga o'tirdik.*\n\n## Keng tarqalgan xatolar\n\n1. **didn't dan keyin o'tgan zamon shakli:** `She didn't went to school.` → She didn't **go** to school.\n2. **did dan keyin o'tgan zamon shakli:** `Did you saw the film?` → Did you **see** the film?\n3. **Noto'g'ri fe'lga -ed qo'shish:** `I goed home.` → I **went** home.\n4. **To be bilan did:** `Did you were at home?` → **Were** you at home?\n\n**read** fe'lining yozilishi o'zgarmaydi, lekin o'tgan zamonda \"red\" deb o'qiladi: I **read** a book yesterday.\n\n## Xulosa\n\n- Past Simple o'tmishda tugagan ishni bildiradi.\n- Darak: fe'lning o'tgan zamon shakli (**worked, went**).\n- Inkor: **didn't** + asosiy shakl. So'roq: **Did** + ega + asosiy shakl?\n- To be: **was / were**, did ishlatilmaydi.\n",
  "exercises": "1. Fe'llarning Past Simple shaklini yozing: *work, live, study, play, stop, go, see, buy, take, make*.\n2. -ed talaffuziga qarab uch guruhga ajrating (/t/, /d/, /id/): *worked, played, wanted, watched, needed, lived, stopped*.\n3. Inkor va so'roq shaklga o'tkazing: *She went to school. They were at home. He bought a phone.*\n4. Ingliz tiliga tarjima qiling: *Kecha men kitob o'qidim. U (o'g'il bola) kelmadi. Siz nima sotib oldingiz? Biz uyda edik.*\n5. Kechagi kuningiz haqida oltita gap yozing. Ulardan kamida bittasi inkor gap bo'lsin.\n6. was yoki were qo'ying: I ___ at home. They ___ tired. It ___ cold. You ___ late. Aziz and Laylo ___ at school.\n7. Savol tuzing: *(you / watch / a film / yesterday)*, *(where / she / go)*, *(what / they / eat)*, *(he / be / at home)*.\n8. Xatolarni tuzating: `I goed home.` `She didn't went.` `Did you saw it?` `Did you were at home?` `They was tired.`\n9. Matnni Past Simple'ga o'tkazing: *I get up at 7. I wash my face and have breakfast. I go to school. I see my friends.*\n10. Darsdagi jadvaldan 10 ta noto'g'ri fe'lni yod oling va har biri bilan bittadan gap tuzing.\n11. Vaqt so'zlaridan foydalanib 4 ta gap yozing: *yesterday, last week, in 2024, three days ago*."
 },
 {
  "id": "en-past-continuous",
  "module": "ge-tenses",
  "title": "Past Continuous: o'tgan davomli zamon",
  "summary": "O'tmishning ma'lum bir paytida davom etayotgan ishlar haqida gapirishni o'rganamiz: I was doing my homework. was / were + -ing shakli, inkor va so'roq gaplar, when va while bog'lovchilari hamda Past Simple bilan farqini bilib olasiz.",
  "objectives": [
   "was / were + fe'l-ing yordamida darak, inkor va so'roq gap tuzish",
   "Past Continuous ishlatiladigan to'rtta holatni farqlash",
   "when va while bog'lovchilarini to'g'ri ishlatish",
   "Past Simple bilan Past Continuous farqini tushunish"
  ],
  "tags": [
   "past continuous",
   "when",
   "while",
   "tenses",
   "grammar",
   "A2",
   "B1"
  ],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 4,
  "lastReviewedAt": "2026-12-31",
  "video": "https://www.youtube.com/watch?v=oRl39dPEqjk",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Past continuous",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/past-continuous"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang:",
     "options": [
      "We was playing chess.",
      "We were playing chess.",
      "We were play chess.",
      "We playing chess."
     ],
     "correctIndex": 1,
     "explanation": "we bilan were ishlatiladi, undan keyin fe'lning -ing shakli keladi: We were playing chess."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I was having a shower when the phone ___.",
     "options": [
      "rang",
      "was ringing",
      "rings",
      "ring"
     ],
     "correctIndex": 0,
     "explanation": "Telefon jiringlashi uzun ishni bo'lgan qisqa ish, shuning uchun Past Simple ishlatiladi: rang."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: ___ I was walking home, I met Jasur.",
     "options": [
      "While",
      "Until",
      "Because",
      "Before"
     ],
     "correctIndex": 0,
     "explanation": "while odatda davom etayotgan ish oldidan keladi: While I was walking home, I met Jasur."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "`When the teacher came in, we were standing.` gapining ma'nosi qaysi?",
     "options": [
      "O'qituvchi kirdi va keyin biz turdik.",
      "O'qituvchi kirganda, biz allaqachon tik turgan edik.",
      "Biz turganimizda, o'qituvchi chiqib ketdi.",
      "O'qituvchi kirganda, biz o'tirdik."
     ],
     "correctIndex": 1,
     "explanation": "were standing o'sha paytda davom etayotgan holatni bildiradi: biz u kirishidan oldin ham tik turgan edik."
    },
    {
     "id": "q5",
     "type": "true_false",
     "prompt": "`I was knowing him.` gapi to'g'ri.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. know holat fe'li, odatda davomli zamonda ishlatilmaydi: I knew him."
    },
    {
     "id": "q6",
     "type": "short_answer",
     "prompt": "Bo'sh joyni bitta so'z bilan to'ldiring: They ___ sleeping at ten o'clock last night.",
     "acceptedAnswers": [
      "were"
     ],
     "explanation": "they bilan were ishlatiladi: They were sleeping."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: She ___ dinner at seven o'clock last night.",
     "options": [
      "cooked at",
      "is cooking",
      "was cooking",
      "were cooking"
     ],
     "correctIndex": 2,
     "explanation": "O'tmishning aniq paytida davom etayotgan ish: she was cooking."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "`They were sleeping.` gapining inkor shakli qaysi?",
     "options": [
      "They wasn't sleeping.",
      "They didn't sleeping.",
      "They weren't sleeping.",
      "They not sleeping."
     ],
     "correctIndex": 2,
     "explanation": "were + not = weren't."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: We were playing football when it ___ to rain.",
     "options": [
      "was starting",
      "started",
      "starting",
      "starts"
     ],
     "correctIndex": 1,
     "explanation": "Yomg'ir boshlanishi qisqa ish, shuning uchun Past Simple."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Qaysi gapda ikki ish bir vaqtda davom etgan?",
     "options": [
      "While my mother was cooking, I was doing my homework.",
      "When the teacher came in, we stood up.",
      "I was sleeping when the phone rang.",
      "I got up and washed my face."
     ],
     "correctIndex": 0,
     "explanation": "Ikkala qismda ham Past Continuous ishlatilgan."
    },
    {
     "id": "q11",
     "type": "true_false",
     "prompt": "`when` bog'lovchisidan keyin odatda qisqa ish keladi.",
     "correctIndex": 0,
     "explanation": "I was walking home when I met Jasur: uchrashish qisqa ish."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Bo'sh joyni to'ldiring: What ___ you doing at eight o'clock? (bitta so'z)",
     "acceptedAnswers": [
      "were"
     ],
     "explanation": "you bilan were ishlatiladi."
    }
   ]
  },
  "content": "## Past Continuous nimani bildiradi?\n\n**Past Continuous** (o'tgan davomli zamon) o'tmishning ma'lum bir paytida **davom etayotgan** ishni bildiradi. O'zbek tilida unga **qilayotgan edim, o'qiyotgan edim** kabi shakllar to'g'ri keladi.\n\n> At eight o'clock last night, I **was doing** my homework. *(Kecha kechqurun soat sakkizda men uy vazifamni qilayotgan edim.)*\n\nIsh sakkizdan oldin boshlangan va o'sha paytda davom etayotgan edi.\n\n## Yasalishi\n\n**Ega + was / were + fe'l-ing**\n\n| Ega | Yordamchi fe'l | Misol |\n| --- | --- | --- |\n| I / he / she / it | **was** | I **was reading**. She **was cooking**. |\n| you / we / they | **were** | They **were sleeping**. |\n\n### Inkor gap\n\n> I **wasn't sleeping**. *(Men uxlamayotgan edim.)*\n>\n> They **weren't sleeping**. *(Ular uxlamayotgan edilar.)*\n\n### So'roq gap\n\n**was** yoki **were** eganing oldiga chiqadi.\n\n> **Were** you **sleeping**? *(Siz uxlayotganmidingiz?)* — Yes, I **was**. / No, I **wasn't**.\n>\n> What **were** you **doing** at eight o'clock? *(Siz soat sakkizda nima qilayotgan edingiz?)*\n\n## Qachon ishlatiladi?\n\n### 1. O'tmishning aniq bir paytida davom etayotgan ish\n\n> She **was reading** at five o'clock. *(Soat beshda u kitob o'qiyotgan edi.)*\n\n### 2. Davom etayotgan ish va uni bo'lgan qisqa ish\n\nUzun ish **Past Continuous** da, qisqa ish **Past Simple** da beriladi.\n\n> I **was having** a shower when the phone **rang**. *(Men dush qabul qilayotganimda telefon jiringladi.)*\n>\n> We **were playing** football when it **started** to rain. *(Biz futbol o'ynayotganimizda yomg'ir boshlandi.)*\n\nBuni sxema shaklida tasavvur qiling: uzun chiziq Past Continuous, uning ustidagi nuqta Past Simple.\n\n### 3. Bir vaqtda davom etgan ikki ish\n\n> While my mother **was cooking**, I **was doing** my homework. *(Onam ovqat pishirayotganda, men uy vazifamni qilayotgan edim.)*\n\n### 4. Hikoya boshida vaziyatni tasvirlash\n\n> It **was raining** and the wind **was blowing**. *(Yomg'ir yog'ayotgan va shamol esayotgan edi.)*\n\n## When va while\n\n| Bog'lovchi | Odatda nima oldidan keladi | Misol |\n| --- | --- | --- |\n| **while** | davom etayotgan ish | **While** I was walking home, I met Jasur. |\n| **when** | qisqa ish | I was walking home **when** I met Jasur. |\n\n## Past Simple bilan farqi\n\n| Gap | Ma'nosi |\n| --- | --- |\n| When the teacher came in, we **stood up**. | Avval o'qituvchi kirdi, keyin biz turdik. |\n| When the teacher came in, we **were standing**. | Biz u kirishidan oldin ham tik turgan edik. |\n\nFe'l shakli o'zgarsa, gapning ma'nosi ham o'zgaradi.\n\n## Holat fe'llari\n\n**know, want, like, understand** kabi fe'llar odatda davomli zamonda ishlatilmaydi.\n\n- ✅ I **knew** him. *(Men uni tanir edim.)*\n- ❌ I was knowing him.\n\n## Namuna matn\n\n> Last night I **was sleeping** when I **heard** a strange noise. I **went** to the kitchen. My brother **was looking** for some water.\n\n*Kecha tunda uxlayotganimda g'alati ovoz eshitdim. Oshxonaga bordim. Ukam suv qidirayotgan edi.*\n\n**was sleeping, was looking** davom etayotgan ishlar. **heard, went** esa qisqa, tugagan ishlar.\n\n## Keng tarqalgan xatolar\n\n1. **was va were ni almashtirish:** `We was playing chess.` → We **were** playing chess.\n2. **Qisqa ishni davomli zamonda berish:** `I was watching TV when the light was going out.` → I was watching TV when the light **went out**.\n3. **-ing ni unutish:** `She was read a book.` → She was **reading** a book.\n4. **Holat fe'liga -ing qo'shish:** `I was knowing him.` → I **knew** him.\n\n## Xulosa\n\n- Yasalishi: **was / were + fe'l-ing**.\n- Davom etayotgan uzun ish Past Continuous da, unda bo'lgan qisqa ish Past Simple da beriladi.\n- **while** odatda uzun ish, **when** esa qisqa ish oldidan keladi.\n",
  "exercises": "1. was yoki were qo'ying: I ___ reading. They ___ playing. She ___ cooking. We ___ watching TV. It ___ raining.\n2. Fe'llarni to'g'ri zamonda yozing: I (have) dinner when the phone (ring). While she (walk) home, she (see) an old friend. They (play) football when it (start) to rain.\n3. Inkor va so'roq shaklga o'tkazing: *He was sleeping. They were listening to music.*\n4. Ingliz tiliga tarjima qiling: *Soat beshda u (qiz bola) kitob o'qiyotgan edi. Ular uxlamayotgan edilar. Men uyga ketayotganimda yomg'ir boshlandi.*\n5. Kecha soat yettida oila a'zolaringiz nima qilayotgani haqida to'rtta gap yozing.\n6. while yoki when qo'ying: I was reading ___ the light went out. ___ we were walking, we saw Aziz. She was sleeping ___ I called.\n7. Xatolarni tuzating: `We was playing chess.` `She was read a book.` `I was knowing him.` `They were sleep.`\n8. Qisqa javob bering: Were you sleeping at ten o'clock last night? Was it raining yesterday evening? Were your friends playing at five?\n9. Ikki gapni bitta gapga birlashtiring: *I was cooking. The phone rang.* / *They were playing. It started to rain.* / *I was walking home. I met my teacher.*\n10. Hikoyaning birinchi 4 gapini yozing. Avval vaziyatni Past Continuous bilan tasvirlang, keyin nima bo'lganini Past Simple bilan ayting."
 },
 {
  "id": "en-present-perfect",
  "module": "ge-tenses",
  "title": "Present Perfect Simple: o'tmish va hozir bog'langan zamon",
  "summary": "O'tmishda bo'lgan, lekin hozirgi vaqt bilan bog'liq ishlar haqida gapirishni o'rganamiz: I have lost my keys. have / has + fe'lning uchinchi shakli, ever va never, been va gone, for va since, just, already, yet hamda Past Simple bilan farqini bilib olasiz.",
  "objectives": [
   "have / has va fe'lning uchinchi shakli bilan gap tuzish",
   "Present Perfect ishlatiladigan to'rtta holatni farqlash",
   "for, since, just, already, yet so'zlarini to'g'ri ishlatish",
   "Present Perfect bilan Past Simple farqini tushunish"
  ],
  "tags": [
   "present perfect",
   "for",
   "since",
   "tenses",
   "grammar",
   "A2",
   "B1"
  ],
  "difficulty": "beginner",
  "minutes": 35,
  "order": 5,
  "lastReviewedAt": "2026-12-31",
  "video": "https://www.youtube.com/watch?v=Pf44s7-CVSE",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Present perfect",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang:",
     "options": [
      "She has went home.",
      "She has gone home.",
      "She have gone home.",
      "She has go home."
     ],
     "correctIndex": 1,
     "explanation": "has dan keyin fe'lning uchinchi shakli kerak: go, went, gone. She has gone home."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I have lived here ___ 2015.",
     "options": [
      "for",
      "since",
      "ago",
      "yet"
     ],
     "correctIndex": 1,
     "explanation": "since boshlanish vaqtini bildiradi: since 2015. for esa davomiylikni bildiradi: for ten years."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Qaysi gap to'g'ri?",
     "options": [
      "I have seen Malika yesterday.",
      "I saw Malika yesterday.",
      "I have saw Malika yesterday.",
      "I seen Malika yesterday."
     ],
     "correctIndex": 1,
     "explanation": "yesterday aniq o'tgan vaqt, shuning uchun Past Simple ishlatiladi: I saw Malika yesterday."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "`He has gone to London.` gapining ma'nosi qaysi?",
     "options": [
      "U Londonga borib, qaytib kelgan.",
      "U Londonga ketgan va hali qaytmagan.",
      "U Londonga bormoqchi.",
      "U hech qachon Londonda bo'lmagan."
     ],
     "correctIndex": 1,
     "explanation": "gone: ketgan, hali qaytmagan. Borib qaytgan bo'lsa, been ishlatiladi: He has been to London."
    },
    {
     "id": "q5",
     "type": "true_false",
     "prompt": "never bilan bir gapda haven't ham ishlatiladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. never o'zi inkor ma'nosini beradi: I have never seen the sea."
    },
    {
     "id": "q6",
     "type": "short_answer",
     "prompt": "`write` fe'lining uchinchi shaklini yozing.",
     "acceptedAnswers": [
      "written"
     ],
     "explanation": "write, wrote, written."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: She ___ her homework.",
     "options": [
      "is finish",
      "have finished",
      "has finish",
      "has finished"
     ],
     "correctIndex": 3,
     "explanation": "she bilan has va fe'lning uchinchi shakli: has finished."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: We have known Aziz ___ five years.",
     "options": [
      "ago",
      "yet",
      "since",
      "for"
     ],
     "correctIndex": 3,
     "explanation": "five years davomiylik, shuning uchun for."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "`see` fe'lining uchinchi shakli qaysi?",
     "options": [
      "seen",
      "saw",
      "sawn",
      "seed"
     ],
     "correctIndex": 0,
     "explanation": "see, saw, seen."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: Have you ___ eaten sushi?",
     "options": [
      "since",
      "ever",
      "yet",
      "ago"
     ],
     "correctIndex": 1,
     "explanation": "ever: \"biror marta, umuman\" degani, tajriba haqidagi savolda ishlatiladi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "`I have lost my keys.` gapidan nima tushuniladi?",
     "options": [
      "Kalitlar ertaga yo'qoladi",
      "Kalitlar hozir ham yo'q",
      "Kalitlar topilgan",
      "Kalitlar hech qachon bo'lmagan"
     ],
     "correctIndex": 1,
     "explanation": "Present Perfect hozirgi natijani bildiradi."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "`yet` so'zi qaysi gapda to'g'ri ishlatilgan?",
     "options": [
      "Yet I finished have.",
      "I yet haven't finished.",
      "I have yet finished it.",
      "I haven't finished yet."
     ],
     "correctIndex": 3,
     "explanation": "yet inkor va so'roqda, gap oxirida turadi."
    },
    {
     "id": "q13",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: When ___ you go to Bukhara?",
     "options": [
      "did",
      "has",
      "are",
      "have"
     ],
     "correctIndex": 0,
     "explanation": "When aniq vaqtni so'raydi, demak Past Simple: did."
    },
    {
     "id": "q14",
     "type": "true_false",
     "prompt": "`He has been to London.` gapi u Londonga borib qaytganini bildiradi.",
     "correctIndex": 0,
     "explanation": "Hali qaytmagan bo'lsa, has gone deyiladi."
    },
    {
     "id": "q15",
     "type": "short_answer",
     "prompt": "`do` fe'lining uchinchi shaklini yozing.",
     "acceptedAnswers": [
      "done"
     ],
     "explanation": "do, did, done."
    }
   ]
  },
  "content": "## Present Perfect Simple nimani bildiradi?\n\nO'zbek tilida bu zamonga to'liq mos keladigan yagona shakl yo'q, shuning uchun uning ma'nosini misollar orqali tushunish muhim.\n\n**Present Perfect Simple** o'tmishda bo'lgan, lekin **hozirgi vaqt bilan bog'liq** ishni bildiradi.\n\n> I **have lost** my keys. *(Men kalitlarimni yo'qotib qo'ydim.)*\n\nBu gapda ish qachon bo'lgani emas, uning hozirgi natijasi muhim: hozir kalit yo'q.\n\n## Yasalishi\n\n**Ega + have / has + fe'lning uchinchi shakli**\n\n| Ega | Yordamchi fe'l | To'liq shakli | Qisqa shakli |\n| --- | --- | --- | --- |\n| I / you / we / they | **have** | I **have finished**. | I**'ve** finished. |\n| he / she / it | **has** | She **has finished**. | She**'s** finished. |\n\nBu yerda **she's** shakli **she has** degan ma'noni bildiradi.\n\n### Fe'lning uchinchi shakli\n\nTo'g'ri fe'llarda u **-ed** bilan yasaladi: work, worked, **worked**. Noto'g'ri fe'llarniki yod olinadi:\n\n| 1-shakl | 2-shakl | 3-shakl | Ma'nosi |\n| --- | --- | --- | --- |\n| go | went | **gone** | bormoq |\n| see | saw | **seen** | ko'rmoq |\n| eat | ate | **eaten** | yemoq |\n| do | did | **done** | qilmoq |\n| write | wrote | **written** | yozmoq |\n| be | was / were | **been** | bo'lmoq |\n| lose | lost | **lost** | yo'qotmoq |\n\n### Inkor va so'roq gap\n\n> I **haven't finished**. *(Men tugatmadim.)*\n>\n> She **hasn't called**. *(U qo'ng'iroq qilmadi.)*\n>\n> **Have** you **finished**? *(Siz tugatdingizmi?)* — Yes, I **have**. / No, I **haven't**.\n\n## Qachon ishlatiladi?\n\n### 1. Natijasi hozir sezilib turgan ish\n\n> She **has broken** her arm. *(U qo'lini sindirib olgan. Qo'li hozir ham singan.)*\n>\n> I **have done** my homework. *(Men uy vazifamni bajarib bo'ldim. Vazifa hozir tayyor.)*\n\n### 2. Hayotiy tajriba\n\nBunda ishning aniq vaqti aytilmaydi.\n\n> I **have been** to Samarkand. *(Men Samarqandda bo'lganman.)*\n>\n> **Have** you **ever eaten** sushi? *(Siz hech sushi yeb ko'rganmisiz?)*\n>\n> I **have never seen** the sea. *(Men dengizni hech qachon ko'rmaganman.)*\n\n**never** o'zi inkor ma'nosini beradi, shuning uchun u bilan **not** ishlatilmaydi.\n\n#### Been va gone\n\n| Gap | Ma'nosi |\n| --- | --- |\n| He has **been** to London. | U Londonga borib, qaytib kelgan. |\n| He has **gone** to London. | U Londonga ketgan va hali qaytmagan. |\n\n### 3. O'tmishda boshlanib, hozirgacha davom etayotgan holat\n\n> I **have lived** here for ten years. *(Men bu yerda o'n yildan beri yashayman.)*\n\n| So'z | Nimani bildiradi | Misol |\n| --- | --- | --- |\n| **for** | davomiylik | for ten years, for two hours |\n| **since** | boshlanish vaqti | since 2015, since Monday |\n\n### 4. Just, already, yet\n\n| So'z | Ma'nosi | Misol |\n| --- | --- | --- |\n| **just** | hozirgina | I have **just** eaten. |\n| **already** | allaqachon | I have **already** seen this film. |\n| **yet** | hali (inkor va so'roqda) | I haven't finished **yet**. Have you finished **yet**? |\n\n**just** va **already** odatda have / has dan keyin, **yet** esa gap oxirida turadi.\n\n## Past Simple bilan farqi\n\nIshning o'tmishdagi **aniq vaqti** aytilsa, Present Perfect ishlatilmaydi.\n\n- ❌ I have seen Malika yesterday.\n- ✅ I **saw** Malika **yesterday**.\n\n**yesterday, last week, in 2020, two days ago** kabi so'zlar Past Simple bilan ishlatiladi.\n\n| Gap | Ma'nosi |\n| --- | --- |\n| I **have lost** my keys. | Kalitlar hozir ham yo'q. |\n| I **lost** my keys yesterday. | Bu kecha bo'lgan voqea haqidagi xabar. |\n\n## Namuna suhbat\n\n> — **Have** you ever **been** to Bukhara? *(Siz Buxoroda bo'lganmisiz?)*\n>\n> — Yes, I **have**. *(Ha, bo'lganman.)*\n>\n> — When **did** you **go**? *(Qachon borgansiz?)*\n>\n> — I **went** there last summer. *(O'tgan yozda borganman.)*\n\nBirinchi savol tajriba haqida, shuning uchun Present Perfect ishlatildi. Keyingi savol aniq vaqt haqida, shuning uchun Past Simple ishlatildi.\n\n## Keng tarqalgan xatolar\n\n1. **Hozirgacha davom etayotgan holatga Present Simple:** `I live here since 2015.` → I **have lived** here since 2015.\n2. **Uchinchi shakl o'rniga ikkinchisi:** `She has went home.` → She has **gone** home.\n3. **Aniq o'tgan vaqt bilan Present Perfect:** `I have seen him yesterday.` → I **saw** him yesterday.\n4. **for va since ni almashtirish:** `since ten years` → **for** ten years.\n\n## Xulosa\n\n- Yasalishi: **have / has + fe'lning uchinchi shakli**.\n- Hozirgi natija, hayotiy tajriba va hozirgacha davom etayotgan holatni bildiradi.\n- Aniq o'tgan vaqt aytilsa, **Past Simple** ishlatiladi.\n",
  "exercises": "1. Fe'llarning uchinchi shaklini yozing: *go, see, eat, do, write, be, lose, work, finish*.\n2. for yoki since qo'ying: ___ Monday, ___ three years, ___ 2018, ___ two hours, ___ last summer.\n3. Present Perfect yoki Past Simple'ni tanlang: I (see) this film yesterday. She (just / eat). We (know) Aziz for five years. They (go) to Bukhara last week.\n4. Ingliz tiliga tarjima qiling: *Men hozirgina non sotib oldim. U (o'g'il bola) hali kelmadi. Biz Azizni besh yildan beri taniymiz. Men kecha film ko'rdim.*\n5. Hayotingizda qilib ko'rgan uchta ish va hech qachon qilmagan uchta ish haqida gap yozing.\n6. just, already yoki yet qo'ying: I have ___ eaten (hozirgina). She hasn't called ___. We have ___ seen this film. Have you finished ___?\n7. been yoki gone qo'ying: Aziz isn't here, he has ___ to the shop. I have ___ to Khiva twice. They have ___ home, the room is empty.\n8. Inkor va so'roq shaklga o'tkazing: *She has written a letter. They have arrived. You have done your homework.*\n9. Xatolarni tuzating: `She has went home.` `I live here since 2015.` `I have seen him yesterday.` `since ten years`\n10. Do'stingizga beradigan `Have you ever ...?` bilan boshlanadigan 5 ta savol yozing.\n11. 3 ta gapni juft qilib yozing: avval Present Perfect, keyin Past Simple. Masalan: *I have been to Bukhara. I went there last summer.*"
 },
 {
  "id": "en-past-perfect",
  "module": "ge-tenses",
  "title": "Past Perfect Simple: o'tmishdagi ikki ishdan oldingisi",
  "summary": "O'tmishdagi ikki ishdan qaysi biri oldin bo'lganini ko'rsatishni o'rganamiz: When I got to the station, the train had left. had + fe'lning uchinchi shakli, vaqt chizig'i, before, after, by the time hamda Past Simple va Present Perfect bilan farqini bilib olasiz.",
  "objectives": [
   "had va fe'lning uchinchi shakli bilan darak, inkor va so'roq gap tuzish",
   "O'tmishdagi ikki ishning tartibini to'g'ri ifodalash",
   "already, just, never, before, after, by the time so'zlarini ishlatish",
   "Past Perfect'ni Past Simple va Present Perfect'dan farqlash"
  ],
  "tags": [
   "past perfect",
   "past simple",
   "by the time",
   "tenses",
   "grammar",
   "B1"
  ],
  "difficulty": "beginner",
  "minutes": 35,
  "order": 6,
  "lastReviewedAt": "2027-01-02",
  "video": "https://www.youtube.com/watch?v=ArjPYppP8fQ",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Past perfect",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/past-perfect"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang:",
     "options": [
      "She had went home before I came.",
      "She has gone home before I came.",
      "She had gone home before I came.",
      "She had go home before I came."
     ],
     "correctIndex": 2,
     "explanation": "had dan keyin fe'lning uchinchi shakli kerak: go, went, gone. She had gone home before I came."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`When I got to the station, the train had left.` Qaysi ish oldin bo'lgan?",
     "options": [
      "Men vokzalga yetib kelganman.",
      "Poyezd ketgan.",
      "Ikkalasi bir vaqtda bo'lgan.",
      "Gapdan bilib bo'lmaydi."
     ],
     "correctIndex": 1,
     "explanation": "Past Perfect dagi ish oldin bo'lgan: avval poyezd ketgan, keyin men yetib kelganman."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I couldn't open the door because I ___ my key.",
     "options": [
      "had lost",
      "have lost",
      "lose",
      "had lose"
     ],
     "correctIndex": 0,
     "explanation": "Kalit eshikni ochishdan oldin yo'qolgan, ikkala ish ham o'tmishda. Shuning uchun had lost ishlatiladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "`When we arrived, the film had started.` gapining ma'nosi qaysi?",
     "options": [
      "Biz yetib keldik va film boshlandi.",
      "Biz yetib kelganimizda film boshlanib bo'lgan edi.",
      "Biz yetib kelganimizda film tugagan edi.",
      "Film boshlanishidan oldin keldik."
     ],
     "correctIndex": 1,
     "explanation": "had started oldin bo'lgan ishni bildiradi: film biz kelishimizdan oldin boshlangan."
    },
    {
     "id": "q5",
     "type": "true_false",
     "prompt": "he, she, it bilan had o'rniga has ishlatiladi: She has left before I came.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Past Perfect da had barcha egalar uchun bir xil: She had left before I came."
    },
    {
     "id": "q6",
     "type": "short_answer",
     "prompt": "`forget` fe'lining uchinchi shaklini yozing.",
     "acceptedAnswers": [
      "forgotten"
     ],
     "explanation": "forget, forgot, forgotten."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: By the time I woke up, everyone ___.",
     "options": [
      "has left",
      "leaves",
      "had left",
      "had leave"
     ],
     "correctIndex": 2,
     "explanation": "Hamma men uyg'onishimdan oldin ketgan, shuning uchun had left."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "`eat` fe'lining uchinchi shakli qaysi?",
     "options": [
      "ate",
      "eated",
      "eating",
      "eaten"
     ],
     "correctIndex": 3,
     "explanation": "eat, ate, eaten."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I was hungry because I ___ breakfast.",
     "options": [
      "hadn't had",
      "haven't had",
      "hadn't have",
      "don't have"
     ],
     "correctIndex": 0,
     "explanation": "hadn't had: birinchi had yordamchi fe'l, ikkinchisi have fe'lining uchinchi shakli."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "To'g'ri so'roq gapni tanlang:",
     "options": [
      "Did they had left?",
      "Had left they?",
      "Have they leave?",
      "Had they left?"
     ],
     "correctIndex": 3,
     "explanation": "So'roq gapda had egadan oldinga chiqadi: Had they left?"
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "`she'd left` qisqa shaklining to'liq shakli qaysi?",
     "options": [
      "she did left",
      "she had left",
      "she has left",
      "she would left"
     ],
     "correctIndex": 1,
     "explanation": "Fe'lning uchinchi shakli oldida 'd had degan ma'noni beradi: she had left."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "Qaysi gapda Past Perfect kerak emas?",
     "options": [
      "When I got home, they (already / go) to bed.",
      "I (get up), (have) breakfast and (go) to school.",
      "I (never / fly) before that day.",
      "He was sad because he (lose) his phone."
     ],
     "correctIndex": 1,
     "explanation": "Ishlar sodir bo'lish tartibida aytilgan, shuning uchun Past Simple yetarli: I got up, had breakfast and went to school."
    },
    {
     "id": "q13",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I ___ snow before.",
     "options": [
      "had never seen",
      "had never saw",
      "never had see",
      "hadn't never seen"
     ],
     "correctIndex": 0,
     "explanation": "never had dan keyin turadi va o'zi inkor ma'nosini beradi: I had never seen snow before."
    },
    {
     "id": "q14",
     "type": "true_false",
     "prompt": "`After she finished her homework, she went out.` gapi ham to'g'ri.",
     "correctIndex": 0,
     "explanation": "To'g'ri. After tartibni aniq ko'rsatadi, shuning uchun Past Simple ham, Past Perfect ham ishlatilishi mumkin."
    },
    {
     "id": "q15",
     "type": "short_answer",
     "prompt": "Bo'sh joyga bitta so'z yozing: When we got there, the shop ___ closed. (do'kon biz kelishimizdan oldin yopilgan)",
     "acceptedAnswers": [
      "had"
     ],
     "explanation": "Past Perfect: had + uchinchi shakl. The shop had closed."
    }
   ]
  },
  "content": "## Past Perfect Simple nimani bildiradi?\n\n**Past Perfect Simple** o'tmishdagi ikki ishdan **qaysi biri oldin bo'lganini** ko'rsatadi.\n\n> When I **got** to the station, the train **had left**. *(Men vokzalga yetib kelganimda, poyezd ketib bo'lgan edi.)*\n\nBu gapda ikkita ish bor:\n\n| Tartib | Ish | Zamon |\n| --- | --- | --- |\n| 1. Oldin | poyezd ketgan | Past Perfect: **had left** |\n| 2. Keyin | men yetib kelganman | Past Simple: **got** |\n\n## Yasalishi\n\n**Ega + had + fe'lning uchinchi shakli**\n\n**had** barcha egalar uchun bir xil.\n\n| To'liq shakli | Qisqa shakli |\n| --- | --- |\n| I **had left**. | I**'d left**. |\n| She **had left**. | She**'d left**. |\n| They **had left**. | They**'d left**. |\n\n### Fe'lning uchinchi shakli\n\nTo'g'ri fe'llarda u **-ed** bilan yasaladi: finish, finished, **finished**. Noto'g'ri fe'llarniki yod olinadi:\n\n| 1-shakl | 2-shakl | 3-shakl | Ma'nosi |\n| --- | --- | --- | --- |\n| go | went | **gone** | bormoq |\n| see | saw | **seen** | ko'rmoq |\n| eat | ate | **eaten** | yemoq |\n| leave | left | **left** | ketmoq, qoldirmoq |\n| forget | forgot | **forgotten** | unutmoq |\n\n### Inkor va so'roq gap\n\n> I **hadn't eaten**. *(Men ovqatlanmagan edim.)*\n>\n> **Had** they **left**? *(Ular ketib bo'lgan edilarmi?)* — Yes, they **had**. / No, they **hadn't**.\n\n## Vaqt chizig'i\n\n```text\npast perfect           past simple            hozir\n─────●──────────────────────●───────────────────●────▶\n  had left                 got\n  (1-ish)                (2-ish)\n```\n\n## Sababni tushuntirish\n\nPast Perfect ko'pincha o'tmishdagi vaziyatning **sababini** tushuntiradi.\n\n> I was hungry because I **hadn't had** breakfast. *(Men och edim, chunki nonushta qilmagan edim.)*\n>\n> She couldn't pay because she **had forgotten** her purse. *(U to'lay olmadi, chunki hamyonini unutib qoldirgan edi.)*\n\n**hadn't had** birikmasida birinchi **had** yordamchi fe'l, ikkinchisi esa **have** fe'lining uchinchi shakli.\n\n## Past Simple bilan farqi\n\n| Gap | Ma'nosi |\n| --- | --- |\n| When we arrived, the film **started**. | Biz yetib keldik va film boshlandi. Filmni boshidan ko'rdik. |\n| When we arrived, the film **had started**. | Biz yetib kelganimizda film boshlanib bo'lgan edi. Boshini ko'rmadik. |\n\n## Ko'p ishlatiladigan so'zlar\n\n| So'z | Ma'nosi |\n| --- | --- |\n| **already** | allaqachon |\n| **just** | hozirgina |\n| **never** | hech qachon |\n| **before** | oldin |\n| **after** | keyin |\n| **by the time** | biror ish bo'lgunga qadar |\n\n> **By the time** I woke up, everyone **had left**. *(Men uyg'ongunimga qadar hamma ketib bo'lgan edi.)*\n>\n> I **had never flown** before. *(Men undan oldin hech qachon samolyotda uchmagan edim.)*\n>\n> **After** she **had finished** her homework, she went out. *(U uy vazifasini tugatgandan keyin tashqariga chiqdi.)*\n\n## Qachon kerak emas?\n\nIshlar **sodir bo'lish tartibida** aytilsa, Past Simple yetarli.\n\n> I **got up**, **had** breakfast and **went** to school. *(Men turdim, nonushta qildim va maktabga ketdim.)*\n\n**Before** va **after** ishlatilganda ham tartib aniq bo'ladi, shuning uchun ikkala variant ham to'g'ri:\n\n- ✅ After she **finished** her homework, she went out.\n- ✅ After she **had finished** her homework, she went out.\n\n## Present Perfect bilan farqi\n\n| Gap | Ma'nosi |\n| --- | --- |\n| I **have lost** my key. | Natija hozirga tegishli: hozir kalit yo'q. |\n| I couldn't open the door because I **had lost** my key. | Natija o'tmishga tegishli: o'shanda kalit yo'q edi. |\n\n**have** hozirgi vaqt bilan, **had** esa o'tmishdagi boshqa ish bilan bog'lanadi.\n\n## Namuna matn\n\n> Yesterday I came home late. The house was dark. Everyone **had gone** to bed. My mother **had left** some food for me on the table.\n\n*Kecha men uyga kech keldim. Uy qorong'i edi. Hamma uxlagani yotib bo'lgan edi. Onam men uchun stol ustida ovqat qoldirgan edi.*\n\nIkkala ish ham (**had gone**, **had left**) men kelishimdan oldin bo'lgan.\n\n## Keng tarqalgan xatolar\n\n1. **had o'rniga has:** `When we got there, the shop has closed.` → When we got there, the shop **had closed**.\n2. **Uchinchi shakl o'rniga ikkinchisi:** `She had went home before I came.` → She had **gone** home before I came.\n3. **Ikkala ishga ham Past Perfect:** `When I had got there, the train had left.` → When I **got** there, the train **had left**.\n\n## Xulosa\n\n- Yasalishi: **had + fe'lning uchinchi shakli**, barcha egalar uchun bir xil.\n- O'tmishdagi ikki ishdan **oldin** bo'lgani Past Perfect da, **keyin** bo'lgani Past Simple da beriladi.\n- Ishlar o'z tartibida aytilsa, Past Simple yetarli.\n",
  "exercises": "1. Fe'llarning uchinchi shaklini yozing: *go, see, eat, leave, forget, finish, start, lose*.\n2. Qavsdagi fe'lni Past Perfect ga qo'ying: The shop (close) when we got there. I (never / see) snow before. She was tired because she (not / sleep) well.\n3. Past Simple yoki Past Perfect'ni tanlang: When I (get) home, my family (already / eat) dinner. He (pass) the exam because he (study) a lot. I (get up), (have) breakfast and (go) to work.\n4. Ingliz tiliga tarjima qiling: *Men yetib kelganimda, u (qiz bola) ketib bo'lgan edi. Biz kelganimizda film boshlanib bo'lgan edi. U (o'g'il bola) kalitini yo'qotib qo'ygan edi.*\n5. *When I got home* so'zlari bilan boshlanadigan uchta gap yozing va ularda Past Perfect ishlating.\n6. Inkor va so'roq shaklga o'tkazing: *They had left. She had finished her homework. The film had started.*\n7. Har bir gapda qaysi ish oldin, qaysisi keyin bo'lganini ayting: *When I got to the station, the train had left. She couldn't pay because she had forgotten her purse. After he had eaten, he went to bed.*\n8. because yordamida bitta gapga birlashtiring va Past Perfect ishlating: *I was tired. I didn't sleep well. / He was happy. He passed the exam. / We were late. We missed the bus.*\n9. Xatolarni tuzating: `She had went home.` `When we got there, the shop has closed.` `Had they leave?` `I hadn't never seen snow before.`\n10. have yoki had qo'ying: I ___ lost my key, I can't open the door now. I couldn't open the door because I ___ lost my key. She ___ never flown before that day.\n11. Ikkita gapning ma'no farqini o'zbekcha tushuntiring: *When I came, she cooked dinner. When I came, she had cooked dinner.*"
 },
 {
  "id": "en-future-simple",
  "module": "ge-tenses",
  "title": "Future Simple: will yordamida kelasi zamon",
  "summary": "will yordamida kelasi zamonni ifodalashni o'rganamiz: I'll open the door. Yasalishi, won't, beshta asosiy holat (qaror, taxmin, fakt, va'da, taklif va iltimos), shall hamda will ishlatilmaydigan holatlarni bilib olasiz.",
  "objectives": [
   "will bilan darak, inkor va so'roq gap tuzish",
   "will ishlatiladigan beshta holatni farqlash",
   "Taklif uchun shall ishlatish",
   "when, if, before, after, as soon as dan keyin present simple qo'llash"
  ],
  "tags": [
   "future simple",
   "will",
   "shall",
   "tenses",
   "grammar",
   "A2",
   "B1"
  ],
  "difficulty": "beginner",
  "minutes": 35,
  "order": 7,
  "lastReviewedAt": "2027-01-02",
  "video": "https://www.youtube.com/watch?v=MQffN1Ep8cM",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Talking about the future",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/talking-about-future"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang:",
     "options": [
      "She will to call you.",
      "She will calls you.",
      "She will call you.",
      "She will calling you."
     ],
     "correctIndex": 2,
     "explanation": "will dan keyin fe'lning asosiy shakli keladi, to, s yoki ing qo'shilmaydi: She will call you."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "`will not` ning qisqa shakli qaysi?",
     "options": [
      "won't",
      "willn't",
      "want",
      "wouldn't"
     ],
     "correctIndex": 0,
     "explanation": "will not = won't. want esa \"xohlamoq\" degan boshqa so'z."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Eshik taqilladi. Siz nima deysiz?",
     "options": [
      "I open the door.",
      "I'm opening the door every day.",
      "I opened the door.",
      "I'll open the door."
     ],
     "correctIndex": 3,
     "explanation": "Bu gapirish paytida qabul qilingan qaror, shuning uchun will: I'll open the door."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: If it ___, we'll stay at home.",
     "options": [
      "will rain",
      "rains",
      "rain",
      "raining"
     ],
     "correctIndex": 1,
     "explanation": "if bilan boshlangan qismda present simple ishlatiladi: If it rains."
    },
    {
     "id": "q5",
     "type": "multiple_choice",
     "prompt": "Taklif qilayotgan gapni tanlang:",
     "options": [
      "Will I help you?",
      "Do I help you?",
      "Shall I help you?",
      "Am I help you?"
     ],
     "correctIndex": 2,
     "explanation": "Taklif savol shaklida aytilsa, I va we bilan shall ishlatiladi: Shall I help you?"
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: She ___ come. (U kelmasa kerak.)",
     "options": [
      "probably won't",
      "won't probably to",
      "will probably not to",
      "probably don't"
     ],
     "correctIndex": 0,
     "explanation": "Inkor gapda probably won't dan oldin keladi: She probably won't come."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "`I'll call you tonight.` gapi nimani bildiradi?",
     "options": [
      "odatni",
      "va'dani",
      "o'tgan ishni",
      "hozir bo'layotgan ishni"
     ],
     "correctIndex": 1,
     "explanation": "Gapiruvchi bugun kechqurun qo'ng'iroq qilishga va'da bermoqda."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Aziz bilan soat beshda uchrashishga kelishib qo'ygansiz. Qaysi gap mos?",
     "options": [
      "I meet Aziz yesterday.",
      "I met Aziz at five tomorrow.",
      "I'll to meet Aziz at five.",
      "I'm meeting Aziz at five."
     ],
     "correctIndex": 3,
     "explanation": "Kelishilgan reja uchun present continuous ishlatiladi: I'm meeting Aziz at five."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Kompyuter olishni oldindan niyat qilgansiz. Qaysi gap mos?",
     "options": [
      "I'm going to buy a computer.",
      "I will to buy a computer.",
      "I going buy a computer.",
      "I bought a computer tomorrow."
     ],
     "correctIndex": 0,
     "explanation": "Oldindan qilingan niyat uchun be going to ishlatiladi."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I'll text you when I ___ home.",
     "options": [
      "will get",
      "getting",
      "get",
      "got to"
     ],
     "correctIndex": 2,
     "explanation": "when dan keyin kelajak ma'nosida present simple ishlatiladi: when I get home."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: I ___ it will rain tomorrow.",
     "options": [
      "do",
      "think",
      "am",
      "will"
     ],
     "correctIndex": 1,
     "explanation": "I think taxmin bildiradigan gaplarda ko'p ishlatiladi: I think it will rain tomorrow."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "Iltimosni bildiradigan gapni tanlang:",
     "options": [
      "I'll carry your bag.",
      "You'll pass the exam.",
      "My brother will be eighteen in May.",
      "Will you open the door, please?"
     ],
     "correctIndex": 3,
     "explanation": "Will you ...? iltimos qilish uchun ishlatiladi."
    },
    {
     "id": "q13",
     "type": "true_false",
     "prompt": "will barcha egalar bilan bir xil shaklda ishlatiladi.",
     "correctIndex": 0,
     "explanation": "To'g'ri: I will go, he will go, they will go."
    },
    {
     "id": "q14",
     "type": "true_false",
     "prompt": "`When I will come home, I'll call you.` gapi to'g'ri.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. To'g'risi: When I come home, I'll call you."
    },
    {
     "id": "q15",
     "type": "short_answer",
     "prompt": "`they will` ning qisqa shaklini yozing.",
     "acceptedAnswers": [
      "they'll"
     ],
     "explanation": "they will = they'll."
    }
   ]
  },
  "content": "## Future Simple nimani bildiradi?\n\n**Future Simple** kelajakdagi ishni **will** yordamida ifodalaydi. U ko'pincha gapirish paytida qabul qilingan qaror, taxmin va va'dalarda ishlatiladi.\n\n> I**'ll open** the door. *(Men eshikni ochaman.)*\n\n## Yasalishi\n\n**Ega + will + fe'lning asosiy shakli**\n\n**will** barcha egalar uchun bir xil: I **will go**, he **will go**, they **will go**.\n\nUndan keyin fe'lga **s** yoki **ing** qo'shilmaydi, **to** ham qo'yilmaydi:\n\n- ❌ He will goes. / He will to go.\n- ✅ He **will go**.\n\n| To'liq shakli | Qisqa shakli |\n| --- | --- |\n| I will | **I'll** |\n| you will | **you'll** |\n| he will / she will | **he'll / she'll** |\n| we will | **we'll** |\n| they will | **they'll** |\n\n### Inkor va so'roq gap\n\nInkor shakli **will not**, qisqa shakli **won't**.\n\n> I **won't tell** anyone. *(Men hech kimga aytmayman.)*\n>\n> **Will** you **help** me? *(Siz menga yordam berasizmi?)* — Yes, I **will**. / No, I **won't**.\n\n## Will qachon ishlatiladi?\n\n### 1. Gapirish paytida qabul qilingan qaror\n\n> *(Eshik taqilladi.)* I**'ll open** the door. *(Men eshikni ochaman.)*\n>\n> *(Kafeda.)* I**'ll have** the soup, please. *(Men sho'rva olaman.)*\n\nBu qaror oldindan rejalashtirilmagan.\n\n### 2. Fikrga asoslangan taxmin\n\n> I think it **will rain** tomorrow. *(Menimcha, ertaga yomg'ir yog'adi.)*\n>\n> You**'ll pass** the exam. *(Siz imtihondan o'tasiz.)*\n\nBu ma'noda **I think, I'm sure, probably, maybe** so'zlari ko'p ishlatiladi. **probably** ning o'rniga e'tibor bering:\n\n| Gap turi | probably ning o'rni | Misol |\n| --- | --- | --- |\n| Darak | will dan **keyin** | She'll **probably** be late. *(U kechiksa kerak.)* |\n| Inkor | won't dan **oldin** | She **probably** won't come. *(U kelmasa kerak.)* |\n\n### 3. Kelajakdagi fakt\n\n> My brother **will be** eighteen in May. *(Ukam may oyida o'n sakkiz yoshga to'ladi.)*\n\n### 4. Va'da\n\n> I**'ll call** you tonight. *(Sizga bugun kechqurun qo'ng'iroq qilaman.)*\n>\n> I **won't be** late. *(Men kechikmayman.)*\n\n### 5. Taklif va iltimos\n\n> I**'ll carry** your bag. *(Sumkangizni ko'tarib beraman.)* — taklif\n>\n> **Will** you **open** the door, please? *(Iltimos, eshikni ochib yuborasizmi?)* — iltimos\n\n## Shall\n\nTaklif savol shaklida aytilsa, **I** va **we** bilan **shall** ishlatiladi.\n\n> **Shall** I help you? *(Sizga yordam beraymi?)*\n>\n> **Shall** we go? *(Ketdikmi?)*\n\nBu ma'noda *Will I help you?* deyilmaydi.\n\n## Will ishlatilmaydigan holatlar\n\n| Holat | Nima ishlatiladi | Misol |\n| --- | --- | --- |\n| Kelishilgan reja | present continuous | I**'m meeting** Aziz at five. |\n| Oldindan qilingan niyat | be going to | I**'m going to buy** a computer. |\n| when, if, before, after, as soon as dan keyin | present simple | When I **come** home, I'll call you. |\n\nUchinchi holatga alohida e'tibor bering:\n\n- ❌ When I will come home, I'll call you.\n- ✅ When I **come** home, I'll call you. *(Uyga kelganimda sizga qo'ng'iroq qilaman.)*\n- ❌ If it will rain, we'll stay at home.\n- ✅ If it **rains**, we'll stay at home. *(Yomg'ir yog'sa, uyda qolamiz.)*\n\n## Namuna suhbat\n\n> — I'm hungry. *(Qornim och.)*\n>\n> — I**'ll make** some sandwiches. *(Men buterbrod tayyorlayman.)* **Shall** I make some tea? *(Choy damlaymi?)*\n>\n> — Do you think Jasur **will come**? *(Sizningcha, Jasur keladimi?)*\n>\n> — If he **finishes** his work, he**'ll come**. *(Ishini tugatsa, keladi.)*\n\n## Keng tarqalgan xatolar\n\n1. **will dan keyin to:** `She will to call you.` → She will **call** you.\n2. **if yoki when dan keyin will:** `If you will study, you will pass.` → If you **study**, you will pass.\n3. **Taklifda shall o'rniga will:** `Will I open the window?` → **Shall** I open the window?\n4. **won't va want ni adashtirish:** `I want tell anyone.` → I **won't** tell anyone.\n\n## Xulosa\n\n- Yasalishi: **will + fe'lning asosiy shakli**, barcha egalar uchun bir xil.\n- Tezkor qaror, taxmin, kelajakdagi fakt, va'da, taklif va iltimos uchun ishlatiladi.\n- **when** va **if** bilan boshlangan qismda **present simple** qo'llanadi.\n",
  "exercises": "1. Qisqa shaklda yozing: *I will, you will, he will, she will, we will, they will, will not*.\n2. Inkor va so'roq shaklga o'tkazing: *She will come tomorrow. They will win. You will help me.*\n3. Har bir gap qaysi holatni bildirishini yozing (qaror, taxmin, fakt, va'da, taklif, iltimos): *I'll carry your bag. I think they'll win. My sister will be ten in June. I won't be late. Will you close the window, please?*\n4. Qavsdagi fe'lni to'g'ri shaklda yozing: If it (rain), we (stay) at home. When I (get) home, I (text) you. I (call) you as soon as I (finish) work.\n5. Ingliz tiliga tarjima qiling: *Menimcha, ular yutadi. Men hech kimga aytmayman. Derazani ochaymi? Uyga borganimda sizga yozaman.*\n6. probably so'zini to'g'ri joyga qo'ying: *She will be late. He won't come. They will win. It won't rain.*\n7. Shall yoki Will qo'ying: ___ I help you? ___ you open the door, please? ___ we go? ___ you call me tonight?\n8. will, present continuous yoki be going to'ni tanlang: *(Telefon jiringladi)* I (answer) it. I (meet) Aziz at five, we agreed yesterday. I have saved money, I (buy) a computer.\n9. Xatolarni tuzating: `He will goes.` `She will to call you.` `If you will study, you will pass.` `When I will come home, I'll call you.`\n10. Vaziyatga mos gap yozing: do'stingiz og'ir sumka ko'tarib kelyapti; xona juda issiq; sizdan sirni aytmaslikni so'rashdi.\n11. O'zingizga uchta va'da yozing. Ularda *will* va *won't* ishlating."
 },
 {
  "id": "en-be-going-to",
  "module": "ge-tenses",
  "title": "Be going to: niyat va taxmin",
  "summary": "Kelajakdagi niyat va taxminlarni ifodalashni o'rganamiz: I'm going to learn English. It's going to rain. Yasalishi, inkor va so'roq shakllari, gonna hamda will va present continuous bilan farqini bilib olasiz.",
  "objectives": [
   "am / is / are + going to + fe'l bilan darak, inkor va so'roq gap tuzish",
   "Niyat va dalili ko'rinib turgan taxminni ifodalash",
   "be going to ni will va present continuous'dan farqlash",
   "going to dan keyin joy yoki fe'l kelganini ajratish"
  ],
  "tags": [
   "be going to",
   "future",
   "will",
   "tenses",
   "grammar",
   "A2",
   "B1"
  ],
  "difficulty": "beginner",
  "minutes": 35,
  "order": 8,
  "lastReviewedAt": "2027-01-02",
  "video": "https://www.youtube.com/watch?v=VCCnd4xBx_M",
  "resources": [
   {
    "title": "British Council LearnEnglish — boshlovchilar uchun materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "British Council LearnEnglish — Talking about the future",
    "url": "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/talking-about-future"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "To'g'ri gapni tanlang:",
     "options": [
      "I going to study tonight.",
      "I'm going study tonight.",
      "I'm going to study tonight.",
      "I'm going to studying tonight."
     ],
     "correctIndex": 2,
     "explanation": "Ega + am / is / are + going to + fe'lning asosiy shakli: I'm going to study tonight."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: She ___ buy a dress.",
     "options": [
      "is going to",
      "are going to",
      "am going to",
      "going to"
     ],
     "correctIndex": 0,
     "explanation": "she bilan is ishlatiladi: She is going to buy a dress."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: They are going to ___ football.",
     "options": [
      "playing",
      "plays",
      "played",
      "play"
     ],
     "correctIndex": 3,
     "explanation": "going to dan keyin fe'lning asosiy shakli keladi: play."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Osmonda qora bulutlar bor. Qaysi gap eng mos?",
     "options": [
      "It rained tomorrow.",
      "It's going to rain.",
      "It rains yesterday.",
      "It going rain."
     ],
     "correctIndex": 1,
     "explanation": "Taxminning dalili ko'rinib turibdi, shuning uchun be going to: It's going to rain."
    },
    {
     "id": "q5",
     "type": "multiple_choice",
     "prompt": "`He isn't going to come.` gapining tarjimasi qaysi?",
     "options": [
      "U kelyapti.",
      "U kelgan edi.",
      "U kelmoqchi emas.",
      "U har doim keladi."
     ],
     "correctIndex": 2,
     "explanation": "isn't going to: niyat yo'qligini bildiradi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "To'g'ri so'roq gapni tanlang:",
     "options": [
      "Are you going to travel?",
      "Do you going to travel?",
      "You are going travel?",
      "Is you going to travel?"
     ],
     "correctIndex": 0,
     "explanation": "So'roq gapda am, is, are gap boshiga chiqadi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Do'stingiz: \"There's no milk.\" Siz shu zahoti qaror qildingiz. Qaysi gap mos?",
     "options": [
      "I bought some yesterday.",
      "I'm buying milk every day.",
      "I going to buy some.",
      "Oh, I'll buy some."
     ],
     "correctIndex": 3,
     "explanation": "Qaror gapirish paytida qabul qilindi, shuning uchun will ishlatiladi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Qaysi gapda going fe'li \"bormoq\" ma'nosida kelgan?",
     "options": [
      "I'm going to play in the park.",
      "I'm going to the park.",
      "I'm going to learn English.",
      "I'm going to be a doctor."
     ],
     "correctIndex": 1,
     "explanation": "going to dan keyin joy nomi (the park) kelgan, demak going bormoq ma'nosida."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "Bo'sh joyni to'ldiring: What ___ you going to do this summer?",
     "options": [
      "do",
      "is",
      "are",
      "will"
     ],
     "correctIndex": 2,
     "explanation": "you bilan are ishlatiladi: What are you going to do?"
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Kelishilgan va vaqti aniq rejani bildiradigan gap qaysi?",
     "options": [
      "I'm visiting my grandmother on Saturday.",
      "I think I'll visit her.",
      "I visited my grandmother.",
      "Maybe I'll visit her one day."
     ],
     "correctIndex": 0,
     "explanation": "Kelishilgan, vaqti aniq reja uchun present continuous ishlatiladi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "`gonna` haqida qaysi fikr to'g'ri?",
     "options": [
      "Faqat imtihonda yoziladi.",
      "going to ning norasmiy talaffuzi.",
      "went ning boshqa shakli.",
      "Inkor shakli."
     ],
     "correctIndex": 1,
     "explanation": "gonna og'zaki nutqda uchraydi. Yozma ishda va imtihonda going to yoziladi."
    },
    {
     "id": "q12",
     "type": "multiple_choice",
     "prompt": "Stakan stolning chetida turibdi. Qaysi gap mos?",
     "options": [
      "It falls yesterday.",
      "It fell tomorrow.",
      "It going to fall.",
      "It's going to fall."
     ],
     "correctIndex": 3,
     "explanation": "Dalili ko'rinib turgan taxmin: It's going to fall."
    },
    {
     "id": "q13",
     "type": "true_false",
     "prompt": "going to dan keyingi fe'lga -ing qo'shiladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. going to dan keyin fe'lning asosiy shakli keladi: going to play."
    },
    {
     "id": "q14",
     "type": "true_false",
     "prompt": "be going to oldindan o'ylangan niyatni bildiradi.",
     "correctIndex": 0,
     "explanation": "To'g'ri: I'm going to be a doctor. Qaror gapirishdan oldin qabul qilingan."
    },
    {
     "id": "q15",
     "type": "short_answer",
     "prompt": "Bo'sh joyga bitta so'z yozing: We ___ going to sell the car. (darak gap)",
     "acceptedAnswers": [
      "are"
     ],
     "explanation": "we bilan are ishlatiladi: We are going to sell the car."
    }
   ]
  },
  "content": "## Be going to nimani bildiradi?\n\n**Be going to** kelajakdagi **niyat** va **taxminlarni** ifodalaydi. O'zbek tilida unga ko'pincha *bormoqchiman, o'rganmoqchiman* kabi shakllar to'g'ri keladi.\n\n> I**'m going to learn** English. *(Men ingliz tilini o'rganmoqchiman.)*\n\n## Yasalishi\n\n**Ega + am / is / are + going to + fe'lning asosiy shakli**\n\n| Ega | am / is / are | going to | Fe'l |\n| --- | --- | --- | --- |\n| I | **am** ('m) | going to | learn English |\n| She | **is** ('s) | going to | buy a dress |\n| They | **are** ('re) | going to | move |\n\nEgaga qarab faqat **am, is, are** o'zgaradi. **Going to** dan keyingi fe'lga hech qanday qo'shimcha qo'shilmaydi.\n\n### Inkor gap\n\n**am, is, are** dan keyin **not** qo'yiladi.\n\n> I**'m not** going to wait. *(Men kutmoqchi emasman.)*\n>\n> He **isn't** going to come. *(U kelmoqchi emas.)*\n>\n> We **aren't** going to sell the car. *(Biz mashinani sotmoqchi emasmiz.)*\n\n### So'roq gap\n\n**am, is, are** gap boshiga chiqadi.\n\n> **Are** you going to travel? *(Siz sayohat qilmoqchimisiz?)* — Yes, I **am**. / No, I**'m not**.\n>\n> What **are** you going to do? *(Siz nima qilmoqchisiz?)*\n\n### Gonna\n\nOg'zaki nutqda **gonna** shaklini eshitishingiz mumkin. Bu **going to** ning norasmiy talaffuzi. Yozma ishda va imtihonda to'liq **going to** shaklini ishlating.\n\n## Qachon ishlatiladi?\n\n### 1. Oldindan o'ylangan niyat\n\n> I**'m going to be** a doctor. *(Men shifokor bo'lmoqchiman.)*\n>\n> We**'re going to paint** the kitchen this summer. *(Biz bu yozda oshxonani bo'yamoqchimiz.)*\n\nBu holatda qaror gapirishdan **oldin** qabul qilingan bo'ladi.\n\n### 2. Dalili ko'rinib turgan taxmin\n\n> Look at those clouds. It**'s going to rain**. *(Bulutlarga qarang. Yomg'ir yog'adi.)*\n>\n> The glass is on the edge of the table. It**'s going to fall**. *(Stakan stolning chetida turibdi. U tushib ketadi.)*\n\n## Will bilan farqi\n\n| | will | be going to |\n| --- | --- | --- |\n| Qaror | hozir qabul qilindi: There's no milk. Oh, I**'ll buy** some. | oldindan qabul qilingan: I**'m going to buy** some milk. |\n| Taxmin | shaxsiy fikr: I think it **will rain** tomorrow. | ko'rinib turgan dalil: Look at the sky. It**'s going to rain**. |\n\n## Present continuous bilan farqi\n\n| Gap | Ma'nosi |\n| --- | --- |\n| I**'m going to visit** my grandmother. | Niyat: buvimnikiga bormoqchiman. |\n| I**'m visiting** my grandmother on Saturday. | Kelishilgan va vaqti aniq reja: shanba kuni buvimnikiga boraman. |\n\nBu farq har doim ham keskin emas. Ko'p vaziyatda ikkala shakl ham to'g'ri bo'ladi.\n\n## Going to dan keyin: joy yoki fe'l?\n\n| Gap | going to dan keyin | Ma'nosi |\n| --- | --- | --- |\n| I'm going to **the park**. | joy nomi | Men parkka ketyapman. (going = bormoq) |\n| I'm going to **play** in the park. | fe'l | Men parkda o'ynamoqchiman. (niyat) |\n\n## Namuna suhbat\n\n> — What **are** you **going to do** this summer? *(Siz bu yozda nima qilmoqchisiz?)*\n>\n> — I**'m going to learn** to swim. *(Men suzishni o'rganmoqchiman.)*\n>\n> — **Is** your brother **going to learn** too? *(Ukangiz ham o'rganmoqchimi?)*\n>\n> — No, he **isn't**. He**'s going to take** a computer course. *(Yo'q. U kompyuter kursida o'qimoqchi.)*\n\n## Keng tarqalgan xatolar\n\n1. **am, is, are tushib qoladi:** `I going to study tonight.` → I**'m** going to study tonight.\n2. **going to dan keyin -ing:** `They are going to playing football.` → They are going to **play** football.\n3. **to tushib qoladi:** `She is going buy a dress.` → She is going **to** buy a dress.\n4. **So'roqda do ishlatish:** `Do you going to travel?` → **Are** you going to travel?\n\n## Xulosa\n\n- Yasalishi: **am / is / are + going to + fe'lning asosiy shakli**.\n- Oldindan o'ylangan **niyat** va dalili ko'rinib turgan **taxmin** uchun ishlatiladi.\n- Shu zahoti qabul qilingan qaror uchun **will**, kelishilgan reja uchun **present continuous** mos keladi.\n",
  "exercises": "1. am, is yoki are qo'ying: I ___ going to cook. She ___ going to read. They ___ going to win. We ___ going to travel. It ___ going to snow.\n2. Inkor va so'roq shaklga o'tkazing: *He is going to come. They are going to move. You are going to buy a car.*\n3. So'zlardan gap tuzing: *going / I / learn / am / Python / to. / to / is / What / she / do / going? / aren't / We / to / wait / going.*\n4. Ingliz tiliga tarjima qiling: *Men Python o'rganmoqchiman. U (o'g'il bola) kelmoqchi emas. Siz nima sotib olmoqchisiz? Qarang, yomg'ir yog'adi.*\n5. Har bir gap niyatni yoki taxminni bildirishini yozing: *I'm going to be a doctor. Look! The glass is going to fall. We're going to paint the kitchen. It's going to rain.*\n6. will yoki be going to'ni tanlang: *(Telefon jiringladi)* I (answer) it. Look at the sky! It (snow). I have a plan: I (learn) Korean this year. I think they (win).\n7. going to dan keyin joy yoki fe'l kelganini aniqlang va tarjima qiling: *I'm going to school. I'm going to study. She's going to the shop. She's going to buy bread.*\n8. Xatolarni tuzating: `I going to study tonight.` `They are going to playing football.` `She is going buy a dress.` `Do you going to travel?`\n9. Ikkita gapning ma'no farqini o'zbekcha tushuntiring: *I'm going to visit my grandmother. I'm visiting my grandmother on Saturday.*\n10. Do'stingizga bu yozgi rejalari haqida be going to bilan 4 ta savol yozing.\n11. Shu hafta qilmoqchi bo'lgan uchta ish va qilmoqchi bo'lmagan ikkita ish haqida gap yozing."
 },
 {
  "id": "gl-what-is-studying-abroad",
  "module": "sa-choosing",
  "title": "Xorijda o'qish nima? Ta'lim bosqichlari bilan tanishuv",
  "summary": "Xorijda o'qish haqida hech narsa bilmasangiz, shu darsdan boshlang. Bakalavr, magistratura va doktorantura nima ekanini, \"abituriyent\", \"universitet\", \"kollej\", \"Foundation\" kabi so'zlarning ma'nosini va xorijda o'qishning afzallik hamda qiyinchiliklarini oddiy tilda tushuntiramiz.",
  "objectives": [
   "Oliy ta'lim bosqichlarini (bakalavr, magistr, PhD) farqlash",
   "Admission sohasidagi asosiy atamalarni tushunish",
   "Xorijda o'qishning afzallik va qiyinchiliklarini xolis baholash",
   "Ma'lumot davlat va universitetga qarab farq qilishini tushunish"
  ],
  "tags": [
   "boshlang'ich",
   "xorijda o'qish",
   "admission",
   "bakalavr"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=Fw6dJDaKpjo",
  "resources": [
   {
    "title": "EducationUSA — AQShda o'qish bo'yicha rasmiy maslahat tarmog'i",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "Study UK (British Council) — Buyuk Britaniyada o'qish",
    "url": "https://study-uk.britishcouncil.org/"
   },
   {
    "title": "DAAD — Germaniyada o'qish",
    "url": "https://www.daad.de/en/"
   }
  ],
  "references": [
   {
    "title": "EducationUSA",
    "url": "https://educationusa.state.gov/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Maktabni tugatgandan keyin oliy ta'limning birinchi bosqichi qaysi?",
     "options": [
      "Magistratura",
      "Bakalavriat",
      "Doktorantura (PhD)",
      "Rezidentura"
     ],
     "correctIndex": 1,
     "explanation": "Maktabdan keyin bakalavriatga kiriladi. Magistratura — bakalavrdan keyin, PhD — odatda magistrdan keyin."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "\"Abituriyent\" kim?",
     "options": [
      "Universitetni tugatgan odam",
      "Universitetga kirishga hujjat topshirayotgan odam",
      "Universitet o'qituvchisi",
      "Faqat magistrant"
     ],
     "correctIndex": 1,
     "explanation": "Abituriyent — o'quv yurtiga kirish uchun ariza topshirayotgan yoki tayyorlanayotgan shaxs."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Bakalavriat barcha davlatlarda aynan 4 yil davom etadi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Davomiyligi davlat, universitet va yo'nalishga qarab farq qiladi. Aniq muddatni har doim universitetning rasmiy saytidan tekshiring."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Ko'pchilik universitetlarda \"Major\" so'zi nimani bildiradi?",
     "options": [
      "Universitet rektori",
      "Asosiy mutaxassislik (yo'nalish)",
      "Yotoqxona",
      "Kirish imtihoni"
     ],
     "correctIndex": 1,
     "explanation": "Major — talabaning asosiy o'qish yo'nalishi, masalan Computer Science yoki Economics."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Bakalavr darajasi ingliz tilida qanday ataladi? (... degree)",
     "acceptedAnswers": [
      "Bachelor",
      "Bachelor's",
      "Bachelor's degree",
      "Bachelor degree"
     ],
     "explanation": "Bachelor's degree — bakalavr darajasi. Master's degree — magistr darajasi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Ariza topshirishning oxirgi muddati qaysi atama bilan ataladi?",
     "options": [
      "Deadline",
      "Tuition fee",
      "Foundation year",
      "Major"
     ],
     "correctIndex": 0,
     "explanation": "Deadline: oxirgi muddat. Tuition fee esa o'qish to'lovi."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "\"Tuition fee\" nima?",
     "options": [
      "Kirish imtihoni",
      "Viza turi",
      "O'qish uchun to'lov (kontrakt)",
      "Yotoqxona ijarasi"
     ],
     "correctIndex": 2,
     "explanation": "Tuition fee faqat o'qish to'lovi, yashash xarajatlari alohida."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Xorijda o'qishning qiyinchiliklariga qaysi biri kiradi?",
     "options": [
      "Mustaqil hayotga o'rganish",
      "Yangi til va madaniyatga moslashish",
      "Xalqaro do'stlar orttirish",
      "Chet tilini chuqur o'rganish"
     ],
     "correctIndex": 1,
     "explanation": "Moslashish vaqt va sabr talab qiladi. Qolganlari afzalliklar."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "\"Foundation year\" har bir universitetda majburiy.",
     "correctIndex": 1,
     "explanation": "Bu ba'zi davlatlardagi tayyorlov yili. U har bir universitetda bo'lmaydi va talablari turlicha."
    },
    {
     "id": "q10",
     "type": "short_answer",
     "prompt": "\"O'quv yurtiga qabul jarayoni\" ingliz tilida qanday ataladi? (bitta so'z)",
     "acceptedAnswers": [
      "admission",
      "admissions"
     ],
     "explanation": "Admission: qabul jarayoni. Application esa arizaning o'zi."
    }
   ]
  },
  "content": "## Xorijda o'qish nima?\n\n**Xorijda o'qish** — o'z davlatingizdan tashqaridagi o'quv yurtida ta'lim olish. Bu universitetda to'liq daraja olish, bir semestrlik almashinuv dasturi yoki qisqa yozgi maktab bo'lishi mumkin.\n\nBu bo'limda asosan **maktabdan keyin xorijiy universitetga kirish**, ya'ni **admission** haqida gaplashamiz.\n\n## Oliy ta'lim bosqichlari\n\n| Bosqich | Inglizcha | Qachon? | Natija |\n| --- | --- | --- | --- |\n| Bakalavriat | Undergraduate | Maktabdan keyin | Bakalavr darajasi (Bachelor's degree) |\n| Magistratura | Graduate / Postgraduate | Bakalavrdan keyin | Magistr darajasi (Master's degree) |\n| Doktorantura | Doctoral | Odatda magistrdan keyin | Fan doktori (PhD) |\n\nHar bir bosqich qancha davom etishi **davlat, universitet va yo'nalishga qarab farq qiladi**. Masalan, bakalavriat ba'zi davlatlarda 3 yil, boshqalarida 4 yil va undan ko'p bo'lishi mumkin. Aniq muddatni har doim tanlagan dasturingizning rasmiy sahifasidan tekshiring.\n\n## Asosiy atamalar lug'ati\n\n| Atama | Ma'nosi |\n| --- | --- |\n| **Admission** | O'quv yurtiga qabul jarayoni |\n| **Abituriyent (applicant)** | Kirish uchun ariza topshirayotgan shaxs |\n| **University** | Universitet — odatda bakalavr, magistr va PhD dasturlariga ega oliy o'quv yurti |\n| **College** | Davlatga qarab turli ma'noda ishlatiladi: AQShda ko'pincha universitet bilan bir xil ma'noda, boshqa joylarda universitet ichidagi bo'linma yoki alohida o'quv yurti |\n| **Major** | Asosiy mutaxassislik: Computer Science, Medicine, Economics |\n| **Program** | Muayyan yo'nalishdagi o'quv dasturi |\n| **Foundation year** | Ba'zi davlatlarda universitetga tayyorlov yili. U har bir universitetda bo'lmaydi va talablari turlicha |\n| **Application** | Ariza: universitetga yuboriladigan hujjatlar to'plami |\n| **Deadline** | Ariza topshirishning oxirgi muddati |\n| **Scholarship** | Grant yoki stipendiya: o'qish xarajatlarini qisman yoki to'liq qoplaydigan yordam |\n| **Tuition fee** | O'qish uchun to'lov (kontrakt) |\n\n## Afzalliklari\n\n- Xalqaro darajadagi ta'lim va tadqiqot imkoniyatlari.\n- Chet tilini kundalik hayotda chuqur o'rganish.\n- Turli davlatlardan kelgan odamlar bilan tanishish va xalqaro tarmoq (networking).\n- Mustaqil hayotga o'rganish: pul, vaqt va o'qishni o'zi boshqarish.\n\n## Qiyinchiliklari (ularni ham bilish kerak)\n\n- **Xarajatlar.** O'qish va yashash ancha qimmat bo'lishi mumkin. Grantlar bor, lekin ular kafolatlanmagan va raqobat yuqori.\n- **Tayyorgarlik vaqti.** Hujjatlar, testlar va arizalar uchun ko'pincha bir-ikki yil oldin tayyorlanishni boshlash kerak.\n- **Moslashish.** Yangi til, iqlim, ovqat va madaniyat. Oiladan uzoqda yashash.\n- **Hujjatlar va qoidalar.** Viza, tibbiy sug'urta, ro'yxatdan o'tish kabi masalalar.\n\nXorijda o'qish — **yagona to'g'ri yo'l emas**. O'zbekistonda ham kuchli universitetlar va xalqaro dasturlar mavjud. Muhimi — o'zingizga mos maqsadni ongli tanlash.\n\n## Muhim tamoyil: talablar har xil\n\nBu kursda biz **aniq talab, ball yoki muddatlarni yozmaymiz**. Sababi:\n\n- talablar har bir davlat, universitet va hatto dasturda farq qiladi;\n- ular har yili o'zgarishi mumkin;\n- eskirgan ma'lumot asosida qaror qabul qilish xavfli.\n\nBiz sizga **qanday o'ylash va qayerdan tekshirishni** o'rgatamiz. Aniq ma'lumotni esa doim **rasmiy manbadan** oling. Bu haqda alohida dars bor.\n\n## Xulosa\n\n- Oliy ta'lim bosqichlari: bakalavriat → magistratura → doktorantura.\n- Admission — qabul jarayoni, application — ariza, deadline — oxirgi muddat.\n- Xorijda o'qishning afzalliklari ham, qiyinchiliklari ham bor.\n- Aniq talablar har xil va o'zgarib turadi, ularni har doim rasmiy saytdan tekshiring.\n",
  "exercises": "1. Yuqoridagi lug'atdan 10 ta atamani yodlang va har biriga o'z so'zlaringiz bilan izoh yozing.\n2. Sizni qaysi yo'nalish (major) qiziqtiradi? 2–3 ta variantni yozing va nima uchun qiziqtirishini tushuntiring.\n3. Xorijda o'qishning siz uchun eng muhim 3 ta afzalligi va eng katta 3 ta qiyinchiligini yozing.\n4. Oila a'zolaringiz bilan suhbatlashing: ular sizning rejangiz haqida nima deb o'ylashadi?\n5. Oliy ta'limning uch bosqichini tartib bilan, o'zbekcha va inglizcha nomi bilan yozing.\n6. Quyidagi juftliklarning farqini bir gapdan tushuntiring: admission va application, major va program, tuition fee va scholarship.\n7. Bitta davlatni tanlang va o'sha yerdagi biror universitetda bakalavriat necha yil davom etishini rasmiy saytdan toping. Havola va sanani yozing.\n8. O'zbekistondagi va xorijdagi o'qishni o'zingiz uchun 4 ta belgi bo'yicha solishtiring, masalan til, xarajat, masofa, yo'nalish.\n9. Xorijda o'qiyotgan yoki o'qib kelgan tanishingizga beradigan 5 ta savol tayyorlang.\n10. Nega bu kursda aniq ball va muddatlar yozilmaydi? O'z so'zlaringiz bilan 2–3 gapda tushuntiring."
 },
 {
  "id": "gl-application-roadmap",
  "module": "sa-choosing",
  "title": "Universitetga hujjat topshirish: umumiy yo'l xaritasi",
  "summary": "Xorijiy universitetga kirish jarayoni qanday bosqichlardan iborat? Maqsad tanlashdan tortib natija olish va o'qishga jo'nashgacha bo'lgan umumiy yo'lni bosqichma-bosqich ko'rib chiqamiz. Har bir universitetning aniq talablari farq qiladi, bu dars sizga umumiy xaritani beradi.",
  "objectives": [
   "Admission jarayonining asosiy bosqichlarini tartib bilan sanash",
   "Ariza paketida odatda qanday hujjatlar bo'lishini bilish",
   "Nega tayyorgarlikni erta boshlash kerakligini tushunish",
   "Shaxsiy tayyorgarlik jadvalini tuzishni boshlash"
  ],
  "tags": [
   "boshlang'ich",
   "admission",
   "ariza",
   "hujjatlar",
   "reja"
  ],
  "difficulty": "beginner",
  "minutes": 20,
  "order": 2,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=tXy3vwKqrz4",
  "resources": [
   {
    "title": "EducationUSA — AQShda o'qish bo'yicha rasmiy maslahat tarmog'i",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "Study UK (British Council)",
    "url": "https://study-uk.britishcouncil.org/"
   },
   {
    "title": "DAAD — Germaniyada o'qish",
    "url": "https://www.daad.de/en/"
   }
  ],
  "references": [
   {
    "title": "EducationUSA",
    "url": "https://educationusa.state.gov/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Admission jarayonining eng birinchi qadami qaysi?",
     "options": [
      "Vizaga hujjat topshirish",
      "Maqsadni aniqlash va universitetlarni o'rganish",
      "Chipta sotib olish",
      "Natijani kutish"
     ],
     "correctIndex": 1,
     "explanation": "Avval nima o'qimoqchi ekaningizni va qayerga topshirishni aniqlash kerak. Qolgan qadamlar shunga bog'liq."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Transkript (transcript) nima?",
     "options": [
      "Pasportning nusxasi",
      "O'qigan fanlaringiz va baholaringiz ro'yxati",
      "Motivatsion xat",
      "Bank hisobvarag'i"
     ],
     "correctIndex": 1,
     "explanation": "Transkript — maktab yoki universitetda o'qigan fanlar va olingan baholarni ko'rsatuvchi rasmiy hujjat."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Barcha universitetlar aynan bir xil hujjatlar ro'yxatini talab qiladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Hujjatlar ro'yxati universitet, dastur va davlatga qarab farq qiladi. Har doim aynan o'sha dasturning rasmiy sahifasini o'qing."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Nega tayyorgarlikni oldindan boshlash tavsiya etiladi?",
     "options": [
      "Chunki universitetlar erta kelganlarni yaxshi ko'radi",
      "Chunki testlar, hujjatlar va esselarga ko'p vaqt kerak",
      "Chunki ariza faqat yozda qabul qilinadi",
      "Sababi yo'q"
     ],
     "correctIndex": 1,
     "explanation": "Til testiga tayyorlanish, hujjatlarni yig'ish, tarjima qildirish va esse yozish ko'p vaqt oladi. Shoshilishda xato qilish oson."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Ariza topshirishning oxirgi muddati ingliz tilida qanday ataladi? (bitta so'z)",
     "acceptedAnswers": [
      "deadline"
     ],
     "explanation": "Deadline — oxirgi muddat. Undan kechiktirilgan arizalar odatda ko'rib chiqilmaydi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Talabalik vizasiga qachon hujjat topshiriladi?",
     "options": [
      "Universitet tanlashdan oldin",
      "Universitetga qabul qilingandan keyin",
      "Til testidan oldin",
      "Birinchi semestrdan keyin"
     ],
     "correctIndex": 1,
     "explanation": "Avval universitetdan qabul javobi kelishi kerak, viza undan keyingi bosqich."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Tavsiyanomani kim yozadi?",
     "options": [
      "Sizni biladigan o'qituvchi",
      "Test markazi",
      "Abituriyentning o'zi",
      "Elchixona xodimi"
     ],
     "correctIndex": 0,
     "explanation": "Tavsiyanoma siz haqingizda boshqa odam, odatda o'qituvchi yozadigan xat."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Motivatsion xatda asosan nima haqida yoziladi?",
     "options": [
      "Nega shu yo'nalish va universitetni tanlaganingiz haqida",
      "Chipta va yotoqxona haqida",
      "Oilangizning daromadi haqida",
      "Barcha fanlardan olgan baholaringiz haqida"
     ],
     "correctIndex": 0,
     "explanation": "Baholar transkriptda bo'ladi. Motivatsion xat sizning sababingiz va maqsadingizni ko'rsatadi."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "Abituriyent odatda faqat bitta universitetga ariza topshirishi kerak.",
     "correctIndex": 1,
     "explanation": "Tajribali abituriyentlar odatda bir nechta universitetga topshiradi, chunki har birining qabul ehtimoli har xil."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Universitet arizaga qanday javob berishi mumkin?",
     "options": [
      "Faqat qabul yoki grant",
      "Qabul, rad yoki kutish ro'yxati",
      "Viza yoki chipta",
      "Faqat suhbatga taklif"
     ],
     "correctIndex": 1,
     "explanation": "Natija uch xil bo'lishi mumkin. Ba'zi universitetlar suhbat ham o'tkazadi."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Quyidagi bosqichlarning to'g'ri tartibi qaysi?",
     "options": [
      "Talablar → viza → maqsad → ariza",
      "Ariza → maqsad → viza → talablar",
      "Maqsad → talablar → ariza → viza",
      "Viza → ariza → maqsad → talablar"
     ],
     "correctIndex": 2,
     "explanation": "Umumiy yo'l: maqsad, tadqiqot, talablar, testlar, ariza, natija, viza, jo'nash."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Yutuqlar, loyihalar va tajriba yoziladigan hujjatning inglizcha qisqartmasini yozing (2 harf).",
     "acceptedAnswers": [
      "CV"
     ],
     "explanation": "CV da yutuqlar, olimpiadalar, loyihalar va ko'ngillilik yoziladi."
    }
   ]
  },
  "content": "## Umumiy yo'l xaritasi\n\nHar bir davlat va universitetning o'z qoidalari bor. Lekin ko'p hollarda jarayon taxminan quyidagi bosqichlardan iborat:\n\n```text\n1. Maqsad  →  2. Tadqiqot  →  3. Talablarni o'qish  →  4. Testlar\n                                                           ↓\n8. Jo'nash ←  7. Viza  ←  6. Natija  ←  5. Ariza va hujjatlar\n```\n\nKeling, har birini ko'rib chiqamiz.\n\n## 1. Maqsadni aniqlash\n\nO'zingizga savol bering:\n\n- Qaysi yo'nalish qiziqtiradi? (major)\n- Nima uchun xorijda o'qimoqchiman?\n- Qaysi davlatlar menga mos keladi: til, iqlim, madaniyat, masofa jihatidan?\n- Oilam qanday imkoniyatga ega? Grant kerakmi?\n\nBu savollarga aniq javob bo'lmasa ham, ular haqida o'ylashni boshlang. Fikringiz vaqt o'tib o'zgarishi mumkin, bu normal.\n\n## 2. Universitetlarni o'rganish\n\nBir nechta universitet va dasturni tanlab, ular haqida ma'lumot yig'ing:\n\n- dastur qaysi tilda o'qitiladi;\n- o'qish va yashash taxminan qancha turadi;\n- xalqaro talabalar uchun grantlar bormi;\n- qanday hujjatlar va testlar talab qilinadi.\n\nTajribali abituriyentlar odatda bir emas, **bir nechta universitetga** topshiradi: ba'zilari qiyinroq, ba'zilari ehtimoli yuqoriroq.\n\n## 3. Talablarni rasmiy saytdan o'qish\n\nHar bir dasturning rasmiy sahifasida odatda **\"Admission\"**, **\"Entry requirements\"**, **\"How to apply\"** yoki **\"International students\"** bo'limlari bo'ladi. U yerda:\n\n- akademik talablar;\n- til talablari;\n- kerakli hujjatlar;\n- muddatlar (deadlines);\n- ariza to'lovi bor-yo'qligi\n\nyozilgan bo'ladi. Buni qanday to'g'ri o'qishni alohida darsda o'rganamiz.\n\n## 4. Testlar\n\nKo'pincha **til sertifikati** kerak bo'ladi: IELTS, TOEFL, Duolingo English Test yoki boshqasi. Ba'zi universitetlar qo'shimcha testlar so'raydi, masalan SAT yoki o'zining kirish imtihoni. Qaysi test va qancha ball kerakligi har bir dasturda turlicha.\n\n## 5. Ariza va hujjatlar\n\nAriza paketida ko'pincha quyidagilar bo'ladi. Bu umumiy ro'yxat, aniq talab dasturga bog'liq:\n\n| Hujjat | Nima u? |\n| --- | --- |\n| **Attestat / diplom** | Maktabni tugatganlik haqidagi hujjat |\n| **Transkript** | O'qigan fanlar va baholar ro'yxati |\n| **Til sertifikati** | IELTS, TOEFL, DET va boshqalar natijasi |\n| **Motivatsion xat / esse** | Nima uchun aynan shu yo'nalish va universitetni tanlaganingiz haqida yozma ish |\n| **Tavsiyanoma** | O'qituvchingiz yozgan, siz haqingizdagi xat |\n| **CV / faoliyatlar ro'yxati** | Yutuqlar, olimpiadalar, loyihalar, ko'ngillilik |\n| **Pasport** | Xalqaro pasport nusxasi |\n\nKo'p hujjatlar **ingliz tiliga tarjima** qilinishi va ba'zan rasman tasdiqlanishi kerak bo'ladi. Bu ham vaqt oladi.\n\nBugungi kunda arizalar ko'pincha **onlayn** topshiriladi: universitetning o'z portali yoki umumiy tizim orqali.\n\n## 6. Natija\n\nUniversitet arizani ko'rib chiqib, javob beradi: qabul qilindi, rad etildi yoki kutish ro'yxatiga qo'shildi. Ba'zi universitetlar suhbat (interview) ham o'tkazadi. Qabul bilan birga grant haqida ma'lumot ham kelishi mumkin.\n\n## 7. Viza\n\nQabul qilingandan keyin talabalik vizasiga hujjat topshiriladi. Viza talablari har bir davlatning **rasmiy elchixonasi** yoki immigratsiya sayti orqali tekshiriladi.\n\n## 8. Jo'nash\n\nYashash joyi, chipta, tibbiy sug'urta va boshqa tayyorgarliklar.\n\n## Vaqt nima uchun muhim?\n\nBu bosqichlar ko'pincha **bir yildan ko'proq** vaqt oladi. Masalan, til testiga tayyorlanish bir necha oy, esse yozish bir necha hafta davom etishi mumkin. Shuning uchun:\n\n- **erta boshlang**: 9–10-sinfdan ma'lumot yig'ishni boshlash yaxshi;\n- **jadval tuzing**: har bir universitet uchun muddatlarni yozib boring;\n- **zaxira vaqt qoldiring**: hujjat tayyorlash kutilganidan uzoqroq cho'zilishi mumkin.\n\n## Xulosa\n\n- Umumiy yo'l: maqsad → tadqiqot → talablar → testlar → ariza → natija → viza → jo'nash.\n- Odatiy hujjatlar: attestat, transkript, til sertifikati, esse, tavsiyanoma, CV, pasport.\n- Hujjatlar ro'yxati va muddatlar har bir dasturda farq qiladi.\n- Erta boshlang va jadval tuzing.\n",
  "exercises": "1. Yuqoridagi 8 bosqichni yodingizdan tartib bilan yozing.\n2. O'zingizni qiziqtirgan bitta xorijiy universitet saytiga kiring va \"Admission\" yoki \"How to apply\" bo'limini toping. U yerda qanday hujjatlar so'ralgan? Ro'yxatini yozing va sahifani qaysi sanada ko'rganingizni belgilang.\n3. Hozir qo'lingizda qaysi hujjatlar bor (pasport, baholar, sertifikatlar) va qaysilari hali yo'q? Ro'yxat tuzing.\n4. O'zingiz uchun oddiy jadval tuzing: keyingi 6 oyda admission bo'yicha qaysi ishlarni qilasiz?\n5. Ariza paketidagi 7 ta hujjatni yozing va har biri nima uchun kerakligini bir gapda tushuntiring.\n6. Qaysi hujjatlarni tayyorlash uchun boshqa odam yoki tashkilot kerak bo'ladi? Ro'yxat tuzing.\n7. Ikki universitetning hujjatlar ro'yxatini solishtiring: qaysi hujjatlar bir xil, qaysilari farq qiladi? Havola va sanani yozing.\n8. Tavsiyanoma so'ramoqchi bo'lgan o'qituvchingizni tanlang va undan qanday so'rashingizni yozing.\n9. Motivatsion xat uchun uch savolga 2–3 gapdan javob yozing: nega shu soha, nega shu universitet, keyin nima qilmoqchisiz?\n10. Arizaning oxirgi muddati 15-yanvar deb tasavvur qiling. Ortga sanab, qaysi oyda nima qilishingizni yozing."
 },
 {
  "id": "gl-language-certificates",
  "module": "sa-requirements",
  "title": "Til sertifikatlari: IELTS, TOEFL va Duolingo nima, ular nega kerak?",
  "summary": "Xorijiy universitetlar ko'pincha ingliz tilini bilishingizni rasmiy sertifikat bilan isbotlashni so'raydi. Eng mashhur testlar bilan umumiy tanishasiz, ular nimani tekshirishini bilib olasiz va qaysi biri kerakligini qanday aniqlashni o'rganasiz.",
  "objectives": [
   "Til sertifikati nima uchun kerakligini tushunish",
   "IELTS, TOEFL va Duolingo English Test haqida umumiy tasavvurga ega bo'lish",
   "To'rt ko'nikma — Listening, Reading, Writing, Speaking — nimani anglatishini bilish",
   "Kerakli test va ballni universitet saytidan aniqlashni o'rganish"
  ],
  "tags": [
   "boshlang'ich",
   "ielts",
   "toefl",
   "duolingo",
   "til sertifikati"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=wUBzQ-vnpr4",
  "resources": [
   {
    "title": "IELTS rasmiy sayti",
    "url": "https://ielts.org/"
   },
   {
    "title": "TOEFL (ETS) rasmiy sayti",
    "url": "https://www.ets.org/toefl.html"
   },
   {
    "title": "Duolingo English Test rasmiy sayti",
    "url": "https://englishtest.duolingo.com/"
   }
  ],
  "references": [
   {
    "title": "IELTS — rasmiy sayt",
    "url": "https://ielts.org/"
   },
   {
    "title": "ETS — TOEFL",
    "url": "https://www.ets.org/toefl.html"
   },
   {
    "title": "Duolingo English Test",
    "url": "https://englishtest.duolingo.com/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Til sertifikati universitetga nima uchun kerak?",
     "options": [
      "Pasport o'rniga",
      "Dars tilini tushuna olishingizni isbotlash uchun",
      "Viza to'lovi uchun",
      "Yotoqxonaga joylashish uchun"
     ],
     "correctIndex": 1,
     "explanation": "Universitet darslar, kitoblar va imtihonlarni tushuna olishingizga ishonch hosil qilishi kerak. Sertifikat buni rasmiy tasdiqlaydi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Til testlaridagi to'rt asosiy ko'nikma qaysilar?",
     "options": [
      "Matematika, fizika, kimyo, biologiya",
      "Listening, Reading, Writing, Speaking",
      "Grammatika, lug'at, imlo, tarjima",
      "Faqat Speaking"
     ],
     "correctIndex": 1,
     "explanation": "Tinglab tushunish, o'qib tushunish, yozish va gapirish — to'rt asosiy ko'nikma."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Barcha universitetlar aynan bir xil test va bir xil ballni talab qiladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Qaysi testlar qabul qilinishi va qancha ball kerakligi har bir universitet va dasturda farq qiladi."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Kerakli ballni bilish uchun eng ishonchli manba qaysi?",
     "options": [
      "Do'stingizning aytgani",
      "Ijtimoiy tarmoqdagi post",
      "Universitet dasturining rasmiy sahifasi",
      "Bir necha yil oldingi maqola"
     ],
     "correctIndex": 2,
     "explanation": "Talablar o'zgarib turadi. Faqat universitetning rasmiy, joriy sahifasiga tayaning."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "IELTS natijasi qanday shkalada beriladi? (0 dan nechagacha — sonni yozing)",
     "acceptedAnswers": [
      "9"
     ],
     "explanation": "IELTS natijasi 0 dan 9 gacha bo'lgan \"band\" shkalasida beriladi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Universitetga kirish uchun odatda IELTS ning qaysi turi kerak bo'ladi?",
     "options": [
      "IELTS Academic",
      "IELTS General Training",
      "IELTS Writing",
      "IELTS Listening"
     ],
     "correctIndex": 0,
     "explanation": "Odatda Academic turi so'raladi. Aniq talabni universitet saytidan tekshiring."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Duolingo English Test \"adaptiv\" degani nima?",
     "options": [
      "Testni faqat markazda topshirish mumkin",
      "Testda faqat gapirish tekshiriladi",
      "Savollar hamma uchun bir xil bo'ladi",
      "Savollar javobingizga qarab qiyinlashadi yoki osonlashadi"
     ],
     "correctIndex": 3,
     "explanation": "Adaptiv testda keyingi savol oldingi javoblaringizga bog'liq."
    },
    {
     "id": "q8",
     "type": "true_false",
     "prompt": "Til sertifikatini juda erta olib qo'ysangiz, ariza vaqtida muddati o'tib qolishi mumkin.",
     "correctIndex": 0,
     "explanation": "Ko'p muassasalar natijani faqat cheklangan muddat, ko'pincha bir-ikki yil qabul qiladi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "\"Testsiz sertifikat beramiz\" degan taklif nimaning belgisi?",
     "options": [
      "Firibgarlik",
      "Grant dasturi",
      "Yangi test turi",
      "Rasmiy chegirma"
     ],
     "correctIndex": 0,
     "explanation": "Rasmiy test faqat rasmiy markazlarda yoki rasmiy platformada topshiriladi."
    },
    {
     "id": "q10",
     "type": "short_answer",
     "prompt": "\"Tinglab tushunish\" ko'nikmasi inglizcha qanday ataladi?",
     "acceptedAnswers": [
      "Listening"
     ],
     "explanation": "To'rt ko'nikma: Listening, Reading, Writing, Speaking."
    }
   ]
  },
  "content": "## Nega til sertifikati kerak?\n\nAgar xorijda ingliz tilida o'qimoqchi bo'lsangiz, universitet bir narsaga ishonch hosil qilishi kerak: **siz ma'ruzalarni tushunasiz, kitoblarni o'qiysiz, esse yozasiz va muhokamalarda qatnasha olasiz**.\n\nBuning eng keng tarqalgan isboti — xalqaro **til sertifikati**.\n\n## To'rt ko'nikma\n\nDeyarli barcha jiddiy til testlari to'rt ko'nikmani tekshiradi:\n\n| Ko'nikma | Ma'nosi | Misol topshiriq |\n| --- | --- | --- |\n| **Listening** | Tinglab tushunish | Audio yozuvni tinglab, savollarga javob berish |\n| **Reading** | O'qib tushunish | Matnni o'qib, savollarga javob berish |\n| **Writing** | Yozish | Berilgan mavzuda kichik insho yozish |\n| **Speaking** | Gapirish | Savollarga og'zaki javob berish |\n\nShuning uchun faqat grammatika yoki so'z yodlash yetarli emas: to'rt ko'nikmani ham rivojlantirish kerak.\n\n## Eng mashhur testlar\n\n### IELTS\n\n- Xalqaro miqyosda keng tan olingan testlardan biri.\n- Universitetga kirish uchun odatda **IELTS Academic** turi kerak bo'ladi. **General Training** turi esa boshqa maqsadlarda ishlatiladi. Qaysi biri kerakligini universitet saytidan tekshiring.\n- Natija **0 dan 9 gacha** bo'lgan **band** shkalasida beriladi.\n\n### TOEFL\n\n- AQShdagi ETS tashkiloti tomonidan o'tkaziladi.\n- Universitetlar uchun asosan **TOEFL iBT** varianti ishlatiladi.\n- Format va ballar tizimi vaqti-vaqti bilan yangilanadi, shuning uchun eng so'nggi ma'lumotni ETS rasmiy saytidan oling.\n\n### Duolingo English Test (DET)\n\n- Onlayn, uydan kompyuter orqali topshiriladi.\n- **Adaptiv** test: savollar javoblaringizga qarab qiyinlashadi yoki osonlashadi.\n- Hamma universitetlar ham DET ni qabul qilavermaydi. Buni albatta tekshiring.\n\nBoshqa testlar ham bor, masalan PTE Academic va Cambridge imtihonlari. Ba'zi universitetlar ma'lum shartlarda sertifikatsiz qabul qilishi ham mumkin. Bularning hammasi **har bir universitetning o'z qarori**.\n\n## Qaysi biri kerakligini qanday bilaman?\n\nBuni siz emas, **universitet** belgilaydi. Quyidagicha harakat qiling:\n\n1. Tanlagan dasturingizning rasmiy sahifasini oching.\n2. **\"English language requirements\"** yoki **\"Entry requirements\"** bo'limini toping.\n3. Quyidagilarni yozib oling:\n   - qaysi testlar qabul qilinadi;\n   - umumiy ball va har bir ko'nikma bo'yicha minimal ball;\n   - natija qancha muddat amal qiladi;\n   - sahifani **qaysi sanada** ko'rganingiz.\n4. Bir nechta universitet uchun shunday jadval tuzing va ularni solishtiring.\n\nKo'p muassasalar natijani faqat **cheklangan muddat** davomida, ko'pincha bir-ikki yil, qabul qiladi. Shuning uchun testni juda erta topshirib qo'ysangiz, ariza vaqtida muddati o'tib qolishi mumkin.\n\n## Tayyorgarlikni qayerdan boshlash kerak?\n\n1. **Avval umumiy ingliz tili.** Agar hozir boshlang'ich darajada bo'lsangiz, darhol test strategiyalariga o'tmang. Avval asosni mustahkamlang: bu platformadagi **English** akademiyasi aynan shunga mo'ljallangan.\n2. **Darajangizni biling.** CEFR darajalari (A1, A2, B1, B2, C1, C2) qayerdaligingizni tushunishga yordam beradi.\n3. **Test formati bilan tanishing.** Rasmiy saytlarda bepul namuna topshiriqlar bor.\n4. **Muntazam mashq qiling.** Kuniga oz-ozdan, lekin har kuni.\n\n⚠️ **Ehtiyot bo'ling:** \"kafolatlangan ball\", \"testsiz sertifikat\" yoki \"tayyor javoblar\" va'da qiladigan xizmatlar — firibgarlik belgisi. Rasmiy test faqat rasmiy markazlarda yoki rasmiy platformada topshiriladi.\n\n## Xulosa\n\n- Til sertifikati dars tilini bilishingizni rasmiy isbotlaydi.\n- Testlar to'rt ko'nikmani tekshiradi: Listening, Reading, Writing, Speaking.\n- Mashhur testlar: IELTS, TOEFL, Duolingo English Test va boshqalar.\n- Qaysi test va qancha ball kerakligini **faqat universitetning rasmiy sahifasidan** bilib oling.\n",
  "exercises": "1. To'rt ko'nikmadan qaysi biri sizda eng kuchli va qaysi biri eng zaif? Har biri uchun bitta sabab yozing.\n2. Bitta xorijiy universitetning \"English language requirements\" sahifasini toping. Qaysi testlar qabul qilinadi? Sahifani ko'rgan sanangizni yozing.\n3. IELTS va Duolingo English Test rasmiy saytlarida namuna topshiriqlarni toping va bittasini sinab ko'ring.\n4. Ingliz tilini o'rganish uchun haftalik reja tuzing: har kuni 20–30 daqiqa, to'rt ko'nikmani navbatma-navbat mashq qiling.\n5. To'rt ko'nikmaning har biri uchun uyda bajarsa bo'ladigan bittadan mashq yozing.\n6. IELTS, TOEFL va DET ni jadvalda solishtiring: kim o'tkazadi, qayerda topshiriladi, natija shkalasi. Ma'lumotni rasmiy saytlardan oling.\n7. 3 ta universitet DET ni qabul qiladimi? Har biri uchun javob, havola va sanani yozing.\n8. CEFR bo'yicha hozirgi darajangizni taxmin qiling va nega shunday deb o'ylaganingizni yozing.\n9. Internetda \"kafolatlangan ball\" va'da qilgan e'lonni ko'rdingiz. Uning shubhali ekanini ko'rsatadigan 3 ta belgini yozing.\n10. Arizani kelasi yil topshirmoqchisiz. Testni qaysi oyda topshirish qulay? Natijaning amal qilish muddatini ham hisobga olib tushuntiring."
 },
 {
  "id": "gl-what-is-scholarship",
  "module": "sfa-basics",
  "title": "Grant (stipendiya) nima? Turlari oddiy tilda",
  "summary": "Xorijda o'qishning eng ko'p beriladigan savoli — \"Grant bilan o'qish mumkinmi?\". Grant nima ekanini, uning qanday turlari borligini (iqtidorga ko'ra, moliyaviy ehtiyojga ko'ra, to'liq va qisman), kim tomonidan berilishini hamda grant bilan bog'liq firibgarliklardan qanday saqlanishni o'rganasiz.",
  "objectives": [
   "Grant, stipendiya va moliyaviy yordam tushunchalarini farqlash",
   "Merit-based va need-based grantlar farqini bilish",
   "To'liq va qisman grant nimani qoplashini tushunish",
   "Grant firibgarligi belgilarini tanib olish"
  ],
  "tags": [
   "boshlang'ich",
   "grant",
   "scholarship",
   "moliyaviy yordam"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 1,
  "lastReviewedAt": "2026-12-12",
  "resources": [
   {
    "title": "EducationUSA — moliyaviy yordam bo'yicha ma'lumotlar",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "DAAD — grantlar bazasi (Germaniya)",
    "url": "https://www.daad.de/en/"
   },
   {
    "title": "El-yurt umidi jamg'armasi — rasmiy sayt",
    "url": "https://eyuf.uz/"
   }
  ],
  "references": [
   {
    "title": "EducationUSA",
    "url": "https://educationusa.state.gov/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Merit-based (iqtidorga ko'ra) grant nimaga asoslanib beriladi?",
     "options": [
      "Oilaning moliyaviy holatiga",
      "O'quvchining yutuqlari va qobiliyatiga",
      "Tasodifiy tanlovga",
      "Faqat yoshga"
     ],
     "correctIndex": 1,
     "explanation": "Merit-based grant — baholar, olimpiadalar, iste'dod va boshqa yutuqlar uchun beriladi."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Need-based grant nimaga asoslanadi?",
     "options": [
      "Oilaning to'lov imkoniyatiga",
      "Sport natijalariga",
      "Faqat baholarga",
      "Universitet reytingiga"
     ],
     "correctIndex": 0,
     "explanation": "Need-based — moliyaviy ehtiyojga ko'ra: oila qancha to'lay olishi hisobga olinadi."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "\"Full tuition\" grant har doim yashash, ovqat va chipta xarajatlarini ham qoplaydi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Full tuition odatda faqat o'qish to'lovini qoplaydi. Yashash va boshqa xarajatlar alohida bo'lishi mumkin. Grant shartlarini diqqat bilan o'qing."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Quyidagilardan qaysi biri firibgarlik belgisi?",
     "options": [
      "Grant shartlari universitetning rasmiy saytida e'lon qilingan",
      "\"Grantni kafolatlaymiz, faqat oldindan pul to'lang\" degan taklif",
      "Grant tanlov asosida beriladi",
      "Arizada esse so'ralgan"
     ],
     "correctIndex": 1,
     "explanation": "Grantni hech kim kafolatlay olmaydi. \"Grant uchun oldindan to'lov\" talab qilish — firibgarlikning klassik belgisi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Grant (stipendiya) ingliz tilida qanday ataladi? (bitta so'z)",
     "acceptedAnswers": [
      "scholarship",
      "grant"
     ],
     "explanation": "Scholarship — grant yoki stipendiya. Ba'zan grant so'zi ham ishlatiladi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Grant va ta'lim kreditining asosiy farqi nima?",
     "options": [
      "Ular orasida farq yo'q",
      "Grant doim foizi bilan qaytariladi",
      "Kredit faqat xorijliklarga beriladi",
      "Grant odatda qaytarilmaydi, kredit qaytariladi"
     ],
     "correctIndex": 3,
     "explanation": "Kredit ko'pincha foizi bilan qaytariladi. Grantning ham shartlari bo'lishi mumkin, ularni o'qish kerak."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "O'qish to'lovi va yashash xarajatlarining katta qismini yoki hammasini qoplaydigan grant qanday ataladi?",
     "options": [
      "Full ride / fully funded",
      "Full tuition",
      "Partial",
      "Need-based"
     ],
     "correctIndex": 0,
     "explanation": "Full tuition faqat o'qish to'lovini, full ride esa yashash xarajatlarini ham qamrab oladi."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Abituriyentlar ko'pincha qaysi xarajatni hisobga olishni unutadi?",
     "options": [
      "Yashash xarajatlari",
      "Ariza topshirish muddati",
      "Kontrakt summasi",
      "O'qish to'lovi"
     ],
     "correctIndex": 0,
     "explanation": "Yashash joyi, ovqat va sug'urta ham katta summa bo'lishi mumkin."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "Ba'zi grantlarda baholarni saqlab turish yoki vatanga qaytib ishlash kabi majburiyatlar bo'ladi.",
     "correctIndex": 0,
     "explanation": "Shuning uchun grant shartlarini oxirigacha o'qish kerak."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Grant haqidagi e'lonni qayerdan tekshirish kerak?",
     "options": [
      "E'lon ostidagi izohlardan",
      "E'londagi rasm sifatidan",
      "Kanal obunachilari sonidan",
      "Grant beruvchining rasmiy saytidan"
     ],
     "correctIndex": 3,
     "explanation": "Faqat rasmiy sayt ishonchli. Izoh va obunachilar sonini soxtalashtirish mumkin."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "O'quvchi olimpiada g'olibi va bahosi yuqori bo'lgani uchun grant oldi. Bu qaysi tur?",
     "options": [
      "Loan",
      "Merit-based",
      "Full ride",
      "Need-based"
     ],
     "correctIndex": 1,
     "explanation": "Merit-based yutuqlar asosida beriladi."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Moliyaviy ehtiyojga ko'ra beriladigan grant turini yozing (... -based).",
     "acceptedAnswers": [
      "need-based",
      "need",
      "need based"
     ],
     "explanation": "Need-based: oilaning moliyaviy imkoniyati hisobga olinadi."
    }
   ]
  },
  "content": "## Grant nima?\n\n**Grant** (ingl. *scholarship*, ba'zan *grant*) — o'qish xarajatlarini **qisman yoki to'liq** qoplaydigan, odatda **qaytarilmaydigan** moliyaviy yordam.\n\nGrantni kreditdan farqlash kerak:\n\n| | Grant (scholarship) | Ta'lim krediti (loan) |\n| --- | --- | --- |\n| Qaytariladimi? | Odatda yo'q | Ha, ko'pincha foizi bilan |\n| Kim oladi? | Tanlovdan o'tganlar yoki shartga mos kelganlar | Shartlarga mos kelganlar |\n\nBa'zi grantlarning **majburiyatlari** bo'ladi: masalan, ma'lum baholarni saqlab turish yoki o'qishdan keyin vatanga qaytib ishlash. Shuning uchun shartlarni oxirigacha o'qing.\n\n## O'qish xarajatlari nimalardan iborat?\n\nGrantni tushunish uchun avval xarajatlarni bilish kerak:\n\n- **Tuition fee** — o'qish uchun to'lov (kontrakt);\n- **Yashash joyi** — yotoqxona yoki ijara;\n- **Ovqat va kundalik xarajatlar**;\n- **Tibbiy sug'urta**;\n- **Kitoblar va o'quv materiallari**;\n- **Yo'l xarajatlari** — chipta va transport;\n- **Viza va hujjatlar** uchun to'lovlar.\n\nKo'p abituriyentlar faqat o'qish to'lovini hisoblaydi va yashash xarajatlarini unutadi. Aslida yashash xarajatlari ham juda katta bo'lishi mumkin.\n\n## Grant turlari\n\n### Nima asosida beriladi?\n\n| Turi | Inglizcha | Asosi |\n| --- | --- | --- |\n| Iqtidorga ko'ra | **Merit-based** | Baholar, olimpiadalar, iste'dod, yetakchilik, yutuqlar |\n| Ehtiyojga ko'ra | **Need-based** | Oilaning moliyaviy imkoniyati |\n\nBa'zi grantlar ikkalasini ham hisobga oladi.\n\n### Qancha qoplaydi?\n\n| Turi | Odatda nimani anglatadi |\n| --- | --- |\n| **Partial (qisman)** | Xarajatlarning bir qismi, masalan o'qish to'lovining bir qismi |\n| **Full tuition** | O'qish to'lovini to'liq qoplaydi, lekin yashash xarajatlarini emas |\n| **Full ride / fully funded** | O'qish to'lovi va yashash xarajatlarining katta qismini yoki hammasini qoplaydi |\n\n⚠️ Bu atamalarning aniq ma'nosi har bir grantda farq qilishi mumkin. \"Full\" degan so'zni ko'rib xursand bo'lishdan oldin, **aynan nimalar qoplanishini** rasmiy shartlardan o'qing.\n\n### Kim beradi?\n\n- **Universitetlar** — o'z talabalariga;\n- **Davlatlar** — o'z fuqarolariga yoki xorijlik talabalarga. Masalan, O'zbekistonda **El-yurt umidi** jamg'armasi faoliyat yuritadi, tanlov shartlari uning rasmiy saytida e'lon qilinadi;\n- **Xalqaro tashkilotlar va fondlar**;\n- **Kompaniyalar va xayriya tashkilotlari**.\n\n## Grant olish oson emas, lekin imkonsiz ham emas\n\nRostini aytish kerak: yaxshi grantlar uchun **raqobat yuqori**. Grant odatda quyidagilarni ko'rsatgan abituriyentlarga beriladi:\n\n- yuqori va barqaror baholar;\n- yaxshi til darajasi;\n- o'z sohasiga chuqur qiziqish: olimpiadalar, loyihalar, tadqiqotlar;\n- jamiyatga foyda: ko'ngillilik, tashabbuslar;\n- kuchli va samimiy esse.\n\nBularning hammasi **vaqt** talab qiladi. Shuning uchun grant haqida o'ylayotgan bo'lsangiz, tayyorgarlikni erta boshlang.\n\n## Firibgarlikdan ehtiyot bo'ling!\n\nGrant mavzusida firibgarlar ko'p. Quyidagi belgilarni ko'rsangiz, to'xtang:\n\n- 🚩 **\"Grantni kafolatlaymiz\"** — hech kim grantni kafolatlay olmaydi, qarorni faqat grant beruvchi tashkilot qabul qiladi.\n- 🚩 **\"Grant uchun oldindan to'lov qiling\"** — haqiqiy grantlar odatda grant olish uchun pul talab qilmaydi.\n- 🚩 **Rasmiy saytda hech qanday ma'lumot yo'q**, faqat ijtimoiy tarmoqdagi post bor.\n- 🚩 **\"Tezroq qaror qiling, joy kam qoldi!\"** degan bosim.\n- 🚩 Pasport, karta ma'lumotlari yoki parolni noma'lum shaxslarga yuborishni so'rash.\n\n**Qoida:** har qanday grant haqidagi ma'lumotni **grant beruvchining rasmiy saytidan** tekshiring.\n\n## Xulosa\n\n- Grant — odatda qaytarilmaydigan moliyaviy yordam, kredit esa qaytariladi.\n- Merit-based — yutuqlar uchun, need-based — moliyaviy ehtiyojga ko'ra.\n- Partial, full tuition va full ride — har xil darajada qoplaydi, shartlarni o'qing.\n- Grantni hech kim kafolatlay olmaydi. Oldindan pul so'rash — firibgarlik belgisi.\n",
  "exercises": "1. Xorijda bir yil o'qish uchun qanday xarajatlar bo'lishini ro'yxat qilib yozing (kamida 6 ta band).\n2. Merit-based va need-based grantlar farqini do'stingizga 2–3 gapda tushuntiring.\n3. Bitta universitetning grantlar sahifasini toping: unda qanday grantlar bor va ular nimalarni qoplaydi? Sahifani ko'rgan sanangizni yozing.\n4. Ijtimoiy tarmoqda \"100% grant kafolati\" degan e'lonni ko'rdingiz. Uning ishonchli yoki ishonchsiz ekanini qanday tekshirasiz? Qadamlarni yozing.\n5. Partial, full tuition va full ride grantlarini jadvalda solishtiring: har biri nimani qoplaydi?\n6. O'zingizning merit-based grant uchun kuchli tomonlaringizni yozing. Qaysi birini kuchaytirish kerak?\n7. El-yurt umidi jamg'armasining rasmiy saytini toping. Hozir qaysi dasturlar e'lon qilingan? Sanani yozing.\n8. Bitta grant shartlarini o'qing va undagi majburiyatlarni ajratib yozing.\n9. Darsdagi firibgarlik belgilaridan foydalanib, do'stlaringiz uchun 5 banddan iborat eslatma tuzing.\n10. Grant qoplamaydigan xarajatlar uchun qanday yechimlar bo'lishi mumkin? Kamida 3 ta fikr yozing."
 },
 {
  "id": "gl-official-sources",
  "module": "sa-requirements",
  "title": "Rasmiy ma'lumotni qanday topish va tekshirish kerak?",
  "summary": "Admission'da eng qimmat xato — eskirgan yoki noto'g'ri ma'lumot asosida harakat qilish. Universitetning rasmiy saytini qanday topish, talablar sahifasini qanday o'qish, muddatlarni vaqt mintaqasi bilan qanday hisoblash va ishonchsiz manbalarni qanday ajratishni o'rganasiz.",
  "objectives": [
   "Rasmiy va norasmiy manbalarni farqlash",
   "Universitet saytida talablar, muddatlar va hujjatlar sahifasini topish",
   "Ma'lumotni sanasi bilan yozib borish odatini shakllantirish",
   "Soxta saytlar va ishonchsiz vositachilardan ehtiyot bo'lish"
  ],
  "tags": [
   "boshlang'ich",
   "admission",
   "rasmiy manba",
   "xavfsizlik"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 2,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=RqTPwrM4j90",
  "resources": [
   {
    "title": "EducationUSA — AQShda o'qish bo'yicha rasmiy maslahat",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "Study UK (British Council)",
    "url": "https://study-uk.britishcouncil.org/"
   },
   {
    "title": "El-yurt umidi jamg'armasi — rasmiy sayt",
    "url": "https://eyuf.uz/"
   }
  ],
  "references": [
   {
    "title": "EducationUSA",
    "url": "https://educationusa.state.gov/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "Universitet talablari haqida eng ishonchli manba qaysi?",
     "options": [
      "Telegram kanaldagi post",
      "Universitetning rasmiy sayti",
      "Tanishingizning tajribasi",
      "Forumdagi izoh"
     ],
     "correctIndex": 1,
     "explanation": "Talablar faqat universitetning rasmiy saytida eng aniq va dolzarb holda bo'ladi. Boshqa manbalar foydali bo'lishi mumkin, lekin ular rasmiy saytda tekshirilishi kerak."
    },
    {
     "id": "q2",
     "type": "multiple_choice",
     "prompt": "Deadline \"15 January, 11:59 PM EST\" deb yozilgan. Nimaga e'tibor berish kerak?",
     "options": [
      "Faqat sanaga",
      "Sana bilan birga vaqt mintaqasiga (EST)",
      "Hech narsaga, bu muhim emas",
      "Faqat soatga"
     ],
     "correctIndex": 1,
     "explanation": "EST — AQSh sharqiy vaqti. Toshkent vaqti bilan bu boshqa kun va soatga to'g'ri kelishi mumkin. Oxirgi kunga qoldirmang."
    },
    {
     "id": "q3",
     "type": "true_false",
     "prompt": "Bir yil oldin o'qigan talablar bu yil ham albatta o'zgarmagan bo'ladi.",
     "correctIndex": 1,
     "explanation": "Noto'g'ri. Talablar, muddatlar va to'lovlar har yili o'zgarishi mumkin. Har safar joriy yil sahifasini tekshiring."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Ma'lumotni yozib olganda nimani ham qo'shib yozish foydali?",
     "options": [
      "Sahifa havolasi va uni ko'rgan sana",
      "Faqat universitet nomi",
      "Hech narsa",
      "Faqat rasmlar"
     ],
     "correctIndex": 0,
     "explanation": "Havola va sana keyinroq ma'lumot yangilanganmi yoki yo'qligini tekshirishga yordam beradi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Talablar sahifasi ko'pincha qanday nomlanadi? (... requirements)",
     "acceptedAnswers": [
      "Entry requirements",
      "Entry",
      "Admission requirements",
      "Admission",
      "Admissions requirements"
     ],
     "explanation": "\"Entry requirements\" yoki \"Admission requirements\" — kirish talablari sahifasi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "AQSh universitetlarining saytlari ko'pincha qaysi domen bilan tugaydi?",
     "options": [
      ".net",
      ".com",
      ".edu",
      ".ac.uk"
     ],
     "correctIndex": 2,
     "explanation": ".ac.uk Buyuk Britaniyaga xos. Bu qoida hamma davlatda bir xil emas."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Universitet saytida grantlar haqida ma'lumot odatda qaysi bo'limda bo'ladi?",
     "options": [
      "Key dates",
      "Campus map",
      "Scholarships / Financial aid",
      "Entry requirements"
     ],
     "correctIndex": 2,
     "explanation": "Entry requirements kirish talablari, Key dates esa muddatlar uchun."
    },
    {
     "id": "q8",
     "type": "multiple_choice",
     "prompt": "Norasmiy manbadan olingan muddat bilan nima qilish kerak?",
     "options": [
      "Umuman e'tibor bermaslik",
      "Do'stlarga tarqatish",
      "Rasmiy saytda tekshirish",
      "Darhol ishonish"
     ],
     "correctIndex": 2,
     "explanation": "Norasmiy manba foydali bo'lishi mumkin, lekin har bir fakt rasmiy manbada tekshiriladi."
    },
    {
     "id": "q9",
     "type": "true_false",
     "prompt": "Firibgarlar haqiqiy universitetnikiga o'xshash soxta sayt yaratishi mumkin.",
     "correctIndex": 0,
     "explanation": "Shuning uchun domen nomidagi kichik farqlarga ham e'tibor bering."
    },
    {
     "id": "q10",
     "type": "multiple_choice",
     "prompt": "Vositachi (agent) bilan ishlaganda qaysi ish XATO?",
     "options": [
      "Universitetga o'zi ham yozish",
      "Shaxsiy kabinet parolini unga berish",
      "Arizani o'zi ham nazorat qilish",
      "Shartnomani diqqat bilan o'qish"
     ],
     "correctIndex": 1,
     "explanation": "Parolni hech kimga bermang, arizangizni o'zingiz nazorat qiling."
    },
    {
     "id": "q11",
     "type": "multiple_choice",
     "prompt": "Nega arizani oxirgi kunga qoldirmaslik kerak?",
     "options": [
      "Sayt sekinlashishi yoki hujjat yuklanmay qolishi mumkin",
      "Oxirgi kunda viza berilmaydi",
      "Oxirgi kunda faqat grant beriladi",
      "Oxirgi kunda to'lov ikki baravar oshadi"
     ],
     "correctIndex": 0,
     "explanation": "Texnik muammo chiqsa, tuzatishga vaqt qolmaydi."
    },
    {
     "id": "q12",
     "type": "short_answer",
     "prompt": "Universitet saytida ko'p beriladigan savollar bo'limi qanday qisqartma bilan yoziladi? (3 harf)",
     "acceptedAnswers": [
      "FAQ"
     ],
     "explanation": "FAQ: Frequently Asked Questions."
    }
   ]
  },
  "content": "## Nega bu juda muhim?\n\nAdmission'da bitta xato ma'lumot butun yilingizga ta'sir qilishi mumkin:\n\n- muddatni noto'g'ri bilib, arizani kech topshirish;\n- kerakli hujjatni yoki testni o'tkazib yuborish;\n- mavjud bo'lmagan grantga umid bog'lash;\n- firibgarlarga pul berib qo'yish.\n\nShuning uchun eng muhim ko'nikma — **ma'lumotni to'g'ri manbadan olish va tekshirish**.\n\n## Rasmiy va norasmiy manbalar\n\n| Rasmiy manbalar ✅ | Norasmiy manbalar ⚠️ |\n| --- | --- |\n| Universitetning rasmiy sayti | Telegram kanallar, ijtimoiy tarmoqlar |\n| Test tashkilotlarining saytlari (IELTS, ETS, Duolingo) | Forumlar va izohlar |\n| Davlat va elchixona saytlari | Tanishlarning tajribasi |\n| Grant beruvchi tashkilotning sayti | Eski maqolalar va videolar |\n| Rasmiy maslahat markazlari (masalan, EducationUSA) | \"Kafolat\" beradigan vositachilar |\n\nNorasmiy manbalar **foydali bo'lishi mumkin**: ular tajriba, maslahat va motivatsiya beradi. Lekin ulardagi har qanday **fakt** — muddat, ball, to'lov, talab — rasmiy manbada **tekshirilishi** kerak.\n\n## Rasmiy saytni qanday topish mumkin?\n\n1. Universitet nomini to'liq va to'g'ri yozib qidiring.\n2. Domenga e'tibor bering. Ko'p davlatlarda universitet saytlari maxsus domenlarda bo'ladi: AQShda **.edu**, Buyuk Britaniyada **.ac.uk** va hokazo. Lekin bu qoida hamma davlatda bir xil emas.\n3. Reklama ko'rinishidagi birinchi natijalarni emas, universitetning haqiqiy saytini oching.\n4. Shubha bo'lsa, universitet nomini Vikipediya kabi umumiy manbalarda ham tekshirib, rasmiy sayt havolasini solishtiring.\n\n⚠️ Firibgarlar haqiqiy universitetga o'xshash nom va dizayndagi **soxta saytlar** yaratishi mumkin. Domen nomidagi kichik farqlarga ham e'tibor bering.\n\n## Universitet saytida nimani qidirish kerak?\n\nOdatda kerakli ma'lumot quyidagi bo'limlarda bo'ladi:\n\n| Bo'lim nomi | Unda nima bor |\n| --- | --- |\n| **Admissions / Apply** | Ariza topshirish jarayoni |\n| **Entry requirements** | Akademik va til talablari |\n| **International students** | Xorijlik abituriyentlar uchun maxsus ma'lumot |\n| **Deadlines / Key dates** | Muddatlar |\n| **Tuition fees / Costs** | To'lovlar va xarajatlar |\n| **Scholarships / Financial aid** | Grantlar va moliyaviy yordam |\n| **FAQ** | Ko'p beriladigan savollar |\n\nBa'zan ma'lumot **umumiy universitet sahifasida** emas, aniq **dastur (program) sahifasida** bo'ladi. Ikkalasini ham ko'ring.\n\n## Muddatlarni to'g'ri hisoblash\n\nMuddatlar ko'pincha shunday yoziladi: **\"Deadline: 15 January, 11:59 PM (EST)\"**.\n\n- **Sana va soatga** e'tibor bering.\n- **Vaqt mintaqasiga** e'tibor bering: EST, GMT, CET va boshqalar. Toshkent vaqti bilan bu boshqa kun va soat bo'lishi mumkin.\n- **Oxirgi kunga qoldirmang.** Saytlar oxirgi soatlarda sekinlashishi, hujjat yuklashda muammo chiqishi mumkin.\n\n## Ma'lumotni yozib borish odati\n\nHar bir universitet uchun oddiy jadval yuriting:\n\n| Universitet / dastur | Talab | Muddat | Havola | Tekshirilgan sana |\n| --- | --- | --- | --- | --- |\n| ... | ... | ... | ... | ... |\n\n**\"Tekshirilgan sana\"** ustuni juda muhim. Ma'lumot bir necha oy oldin yozilgan bo'lsa, ariza topshirishdan oldin uni **qaytadan tekshiring**.\n\nBu platformadagi darslarda ham faktlar yonida tekshirilgan sana ko'rsatiladi. Lekin har doim rasmiy manbaga qaytib tekshirish odatini saqlang.\n\n## Vositachilar (agentlar) haqida\n\nBa'zi abituriyentlar konsalting kompaniyalari xizmatidan foydalanadi. Bu o'z-o'zidan yomon emas, lekin:\n\n- hech kim **qabulni yoki grantni kafolatlay olmaydi**;\n- shartnoma va to'lovlarni diqqat bilan o'qing;\n- parol va shaxsiy kabinetingizni boshqalarga bermang, arizani o'zingiz nazorat qiling;\n- universitet bilan to'g'ridan-to'g'ri, rasmiy elektron pochta orqali ham bog'lanish mumkin.\n\n## Xulosa\n\n- Faktlarni faqat rasmiy manbalardan oling: universitet, test tashkiloti, davlat saytlari.\n- Universitet saytida Admissions, Entry requirements, Deadlines va Fees bo'limlarini qidiring.\n- Muddatda sana, soat va vaqt mintaqasiga e'tibor bering.\n- Ma'lumotni havolasi va tekshirilgan sanasi bilan yozib boring.\n",
  "exercises": "1. Bitta xorijiy universitetning rasmiy saytini toping. Domeni qanday? Uni qanday qilib rasmiy sayt deb aniqladingiz?\n2. O'sha saytda \"Entry requirements\" va \"Deadlines\" bo'limlarini toping va yuqoridagi jadvalga o'xshash jadval to'ldiring.\n3. \"15 January, 11:59 PM EST\" Toshkent vaqti bilan qaysi kun va soatga to'g'ri keladi? Vaqt mintaqalari farqini internetdan tekshirib hisoblang.\n4. Telegramda ko'rgan bitta admission haqidagi xabarni tanlang va undagi faktni rasmiy saytda tekshiring. Mos keldimi?\n5. Quyidagilarni rasmiy va norasmiy manbaga ajrating: elchixona sayti, Telegram kanal, ETS sayti, forum, universitet sayti, tanishning maslahati.\n6. Ikki universitet saytida \"International students\" bo'limini toping. Xorijlik abituriyentlar uchun qanday alohida ma'lumot bor?\n7. Bitta universitetning umumiy sahifasidagi va aniq dastur sahifasidagi talablarni solishtiring. Farq bormi?\n8. GMT, EST va CET vaqt mintaqalarining Toshkent vaqtidan farqini toping va jadval tuzing.\n9. Universitetga savol yuborish uchun qisqa va xushmuomala elektron xat yozing. Savol bitta va aniq bo'lsin.\n10. Bir oy oldin yozib olgan ma'lumotingizni qayta tekshiring: nimadir o'zgarganmi? Yozuvingiz bo'lmasa, bugundan boshlang."
 },
 {
  "id": "gl-school-preparation-plan",
  "module": "sa-choosing",
  "title": "Maktabda o'qib turib tayyorgarlik: 6 ta asosiy yo'nalish",
  "summary": "Xorijda o'qishni orzu qilyapsizu, qayerdan boshlashni bilmayapsizmi? Maktab yillarida hozirdanoq qila oladigan ishlar: baholar, ingliz tili, sevimli fanga chuqur kirish, faoliyatlar, hujjatlar va oila bilan reja. Har bir yo'nalish bo'yicha aniq kichik qadamlarni ko'rib chiqamiz.",
  "objectives": [
   "Tayyorgarlikning asosiy yo'nalishlarini bilish",
   "Ekstrakurikulyar faoliyat nima ekanini tushunish",
   "O'z holatingizni baholab, birinchi qadamlarni belgilash",
   "Uzoq muddatli maqsadni kichik haftalik vazifalarga bo'lish"
  ],
  "tags": [
   "boshlang'ich",
   "admission",
   "reja",
   "maktab",
   "faoliyat"
  ],
  "difficulty": "beginner",
  "minutes": 15,
  "order": 3,
  "lastReviewedAt": "2026-12-12",
  "video": "https://www.youtube.com/watch?v=FcORMa_mUJA",
  "resources": [
   {
    "title": "EducationUSA — AQShda o'qish bo'yicha rasmiy maslahat",
    "url": "https://educationusa.state.gov/"
   },
   {
    "title": "British Council LearnEnglish — ingliz tili uchun bepul materiallar",
    "url": "https://learnenglish.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "EducationUSA",
    "url": "https://educationusa.state.gov/"
   }
  ],
  "quiz": {
   "passingScore": 60,
   "questions": [
    {
     "id": "q1",
     "type": "multiple_choice",
     "prompt": "\"Ekstrakurikulyar faoliyat\" (extracurricular activities) nima?",
     "options": [
      "Faqat maktab darslari",
      "Darsdan tashqari faoliyatlar: to'garaklar, loyihalar, sport, ko'ngillilik",
      "Uy vazifasi",
      "Imtihon natijalari"
     ],
     "correctIndex": 1,
     "explanation": "Ekstrakurikulyar — darsdan tashqari faoliyat. U sizning qiziqishlaringiz va shaxsiyatingizni ko'rsatadi."
    },
    {
     "id": "q2",
     "type": "true_false",
     "prompt": "Universitetlar ko'pincha faqat oxirgi sinf baholariga emas, bir necha yillik baholarga ham qaraydi.",
     "correctIndex": 0,
     "explanation": "To'g'ri. Ko'p universitetlar bir necha yillik transkriptni so'raydi. Shuning uchun baholarni oldindan barqaror saqlash muhim. Aniq talab har bir universitetda farq qiladi."
    },
    {
     "id": "q3",
     "type": "multiple_choice",
     "prompt": "Faoliyatlarni tanlashda eng to'g'ri yondashuv qaysi?",
     "options": [
      "Imkon qadar ko'p to'garakka yozilib, hech birida chuqur ishlamaslik",
      "O'zingizni haqiqatan qiziqtirgan bir nechta sohada uzoq va chuqur ishlash",
      "Faqat sertifikat uchun qatnashish",
      "Hech narsa qilmaslik"
     ],
     "correctIndex": 1,
     "explanation": "Chuqurlik va samimiy qiziqish ko'p sonli yuzaki faoliyatdan qimmatliroq."
    },
    {
     "id": "q4",
     "type": "multiple_choice",
     "prompt": "Katta maqsadni amalga oshirishning eng samarali usuli qaysi?",
     "options": [
      "Hammasini oxirgi oyga qoldirish",
      "Maqsadni kichik haftalik vazifalarga bo'lib, muntazam bajarish",
      "Faqat motivatsion videolar ko'rish",
      "Boshqalarning rejasini aynan ko'chirish"
     ],
     "correctIndex": 1,
     "explanation": "Kichik va muntazam qadamlar vaqt o'tib katta natija beradi."
    },
    {
     "id": "q5",
     "type": "short_answer",
     "prompt": "Xorijga chiqish uchun kerak bo'ladigan asosiy shaxsiy hujjatni yozing (bitta so'z).",
     "acceptedAnswers": [
      "pasport",
      "passport",
      "xalqaro pasport"
     ],
     "explanation": "Xalqaro pasport ariza, test va viza uchun kerak bo'ladi. Uni oldindan tayyorlab qo'yish yaxshi."
    },
    {
     "id": "q6",
     "type": "multiple_choice",
     "prompt": "Computer Science yo'nalishi uchun ayniqsa qaysi maktab fanlari muhim?",
     "options": [
      "Biologiya va kimyo",
      "Musiqa va mehnat",
      "Tarix va geografiya",
      "Matematika va informatika"
     ],
     "correctIndex": 3,
     "explanation": "Kelajakdagi yo'nalishga yaqin fanlarga alohida e'tibor bering."
    },
    {
     "id": "q7",
     "type": "multiple_choice",
     "prompt": "Ariza uchun qaysi elektron pochta manzili mosroq?",
     "options": [
      "superstar777@...",
      "ism.familiya@...",
      "kotyonok2010@...",
      "gamerpro@..."
     ],
     "correctIndex": 1,
     "explanation": "Rasmiy yozishmalarda jiddiy ko'rinishdagi manzil yaxshi taassurot qoldiradi."
    },
    {
     "id": "q8",
     "type": "true_false",
     "prompt": "Oilaviy mas'uliyat yoki ish ham faoliyat sifatida inobatga olinishi mumkin.",
     "correctIndex": 0,
     "explanation": "Faoliyat faqat to'garak emas: ish va oilaviy mas'uliyat ham sizning tajribangizni ko'rsatadi."
    },
    {
     "id": "q9",
     "type": "multiple_choice",
     "prompt": "\"Universitetlarni o'rganish\" maqsadi uchun eng mos haftalik qadam qaysi?",
     "options": [
      "Eng mashhurini tanlab, boshqasiga qaramaslik",
      "Shu hafta viza olish",
      "Dunyodagi barcha universitetlarni yodlash",
      "2 ta universitet saytini ko'rib, jadvalga yozish"
     ],
     "correctIndex": 3,
     "explanation": "Haftalik qadam kichik, aniq va bajarsa bo'ladigan bo'lishi kerak."
    },
    {
     "id": "q10",
     "type": "short_answer",
     "prompt": "O'quvchilar fan bo'yicha bilimini sinaydigan musobaqa qanday ataladi? (bitta so'z)",
     "acceptedAnswers": [
      "olimpiada",
      "olimpiyada",
      "olympiad"
     ],
     "explanation": "Olimpiadada natija muhim, lekin orttirilgan tajriba undan ham muhimroq."
    }
   ]
  },
  "content": "## Qachon boshlash kerak?\n\nQisqa javob: **qanchalik erta, shunchalik yaxshi**. Lekin kech qoldim deb o'ylamang: hozir qaysi sinfda bo'lsangiz ham, bugundan boshlash mumkin.\n\nQuyida tayyorgarlikning 6 ta asosiy yo'nalishi berilgan. Ular hamma universitetlar uchun bir xil \"talab\" emas, ko'p hollarda foydali bo'ladigan **umumiy poydevor**.\n\n## 1. Baholar\n\nKo'p universitetlar bir necha yillik baholaringizni ko'radi. Shuning uchun:\n\n- baholarni **barqaror** yuqori saqlashga harakat qiling;\n- ayniqsa kelajakdagi yo'nalishingizga yaqin fanlarga e'tibor bering. Masalan, Computer Science uchun matematika va informatika muhim;\n- qiyin fanni tashlab qo'ymang, o'qituvchidan yordam so'rang.\n\n## 2. Ingliz tili\n\nIngliz tilida o'qitiladigan dasturlar uchun ingliz tili — **asosiy kalit**.\n\n- Har kuni oz bo'lsa ham shug'ullaning: 20–30 daqiqa ham yaxshi natija beradi.\n- To'rt ko'nikmani rivojlantiring: tinglash, o'qish, yozish, gapirish.\n- Agar boshlang'ich darajada bo'lsangiz, bu platformadagi **English** akademiyasidan boshlang.\n\n## 3. Sevimli fanga chuqur kirish\n\nUniversitetlar sizning **qiziqishingiz haqiqiy** ekanini ko'rishni xohlaydi:\n\n- maktab dasturidan tashqari o'qing: kitoblar, onlayn kurslar;\n- olimpiadalarda qatnashing, natija muhim, lekin tajriba undan ham muhimroq;\n- o'z loyihangizni boshlang: kichik dastur, tadqiqot, blog, video kanal.\n\nMasalan, dasturlash qiziqtirsa, bu platformadagi **Competitive Programming** va **Computer Science** akademiyalari yaxshi boshlanish bo'ladi.\n\n## 4. Ekstrakurikulyar faoliyat\n\n**Ekstrakurikulyar faoliyat** (extracurricular activities) — darsdan tashqari faoliyat:\n\n- fan to'garaklari va klublar;\n- sport, musiqa, san'at;\n- ko'ngillilik: mahallada yordam, ekologik tadbirlar, kichiklarga dars berish;\n- yetakchilik: maktab tadbirlarini tashkil qilish, klub ochish;\n- ish yoki oilaviy mas'uliyatlar ham inobatga olinishi mumkin.\n\n**Muhim:** ko'p narsada yuzaki qatnashishdan ko'ra, bir nechta sohada **uzoq va chuqur** ishlash qimmatliroq. Sertifikat yig'ish uchun emas, haqiqiy qiziqish uchun tanlang.\n\nFaoliyatlaringizni hozirdan **yozib boring**: nima qildingiz, qachon, qancha vaqt va natijasi nima bo'ldi. Keyin CV va esse yozishda bu juda asqotadi.\n\n## 5. Hujjatlar\n\nBa'zi hujjatlarni tayyorlash vaqt oladi:\n\n- **xalqaro pasport** — testlar, ariza va viza uchun kerak;\n- **baholar va sertifikatlar** nusxalarini tartib bilan saqlang: olimpiada diplomlari, kurs sertifikatlari;\n- elektron pochta: o'zingiz uchun **jiddiy ko'rinishdagi** manzil oching, masalan ism.familiya@...\n\n## 6. Oila bilan reja\n\nXorijda o'qish — butun oila uchun muhim qaror:\n\n- maqsadingiz haqida oilangiz bilan ochiq gaplashing;\n- moliyaviy imkoniyatlarni birga muhokama qiling: grant kerakmi, qancha xarajat qila olasiz;\n- turli variantlarni ko'rib chiqing: turli davlatlar, O'zbekistondagi xalqaro universitetlar, grantli dasturlar.\n\n## Katta maqsadni kichik qadamlarga bo'lish\n\n\"Xorijda o'qiyman\" — katta va qo'rqinchli maqsad. Uni kichik qismlarga bo'ling:\n\n| Katta maqsad | Bu hafta qiladigan kichik qadam |\n| --- | --- |\n| Ingliz tilini yaxshilash | Har kuni 20 daqiqa: 10 ta yangi so'z va 1 ta qisqa audio |\n| Universitetlarni o'rganish | 2 ta universitet saytini ko'rib, jadvalga yozish |\n| Faoliyat | Maktabdagi bitta to'garakka yozilish |\n| Hujjatlar | Barcha sertifikatlarni bitta papkaga yig'ish |\n\nKichik qadamlar muntazam bajarilsa, bir yilda katta natija beradi.\n\n## Xulosa\n\n- Tayyorgarlikning 6 yo'nalishi: baholar, ingliz tili, fan bo'yicha chuqur bilim, faoliyatlar, hujjatlar va oila bilan reja.\n- Chuqurlik va samimiy qiziqish ko'p sonli yuzaki faoliyatdan muhimroq.\n- Faoliyat va yutuqlaringizni hozirdan yozib boring.\n- Katta maqsadni kichik haftalik qadamlarga bo'ling.\n",
  "exercises": "1. 6 ta yo'nalishning har biri bo'yicha o'zingizga 1 dan 5 gacha baho bering. Qaysi biri eng zaif?\n2. Hozirgacha qatnashgan barcha faoliyatlaringizni yozing: nima, qachon, qancha vaqt, natijasi.\n3. Eng zaif yo'nalishingiz uchun keyingi 4 hafta davomida bajariladigan 4 ta kichik vazifa yozing.\n4. Oilangiz bilan xorijda yoki O'zbekistondagi xalqaro universitetda o'qish rejangiz haqida gaplashing va asosiy fikrlarni yozib qo'ying.\n5. Sevimli faningiz bo'yicha maktab dasturidan tashqari o'rganadigan 3 ta manba (kitob, kurs yoki sayt) yozing.\n6. Faoliyatlar daftarini boshlang: nom, sana, qancha vaqt, natija ustunlari bo'lgan jadval tuzing va kamida bitta qator to'ldiring.\n7. Kichik loyiha o'ylab toping: nima qilasiz, kimga foydasi bor, birinchi qadam qaysi?\n8. Hujjatlaringizni bitta papkaga yig'ing va nima yetishmayotganini ro'yxat qiling.\n9. \"Xorijda o'qiyman\" maqsadini 5 ta kichik haftalik qadamga bo'ling.\n10. Ko'p to'garakda yuzaki qatnashish bilan ikki sohada chuqur ishlashni solishtiring. Qaysi biri sizga mos va nega?"
 }
];
