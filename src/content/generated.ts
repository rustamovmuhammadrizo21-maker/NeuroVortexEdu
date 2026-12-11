// AVTOMATIK YARATILGAN — tahrirlamang. Manba: content/lessons/**/*.md (npm run content)
import type { RawLesson } from "./rawLesson";
export const LESSONS: RawLesson[] = [
 {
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
    "url": "https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015e7d:digital-information"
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
    "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"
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
    "url": "https://dictionary.cambridge.org/grammar/british-grammar/present-simple-i-work"
   },
   {
    "title": "Cambridge Grammar: Present continuous",
    "url": "https://dictionary.cambridge.org/grammar/british-grammar/present-continuous-i-am-working"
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
    "url": "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/articles-a-an-the"
   }
  ],
  "references": [
   {
    "title": "Cambridge Grammar: Articles",
    "url": "https://dictionary.cambridge.org/grammar/british-grammar/articles-a-an-the"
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
    "url": "https://takeielts.britishcouncil.org/take-ielts/test-format"
   },
   {
    "title": "IDP IELTS: tayyorgarlik materiallari",
    "url": "https://ielts.idp.com/prepare"
   }
  ],
  "references": [
   {
    "title": "British Council — Understand the test format",
    "url": "https://takeielts.britishcouncil.org/prepare-test/understand-test-format"
   },
   {
    "title": "Cambridge English — IELTS test format",
    "url": "https://www.cambridgeenglish.org/exams-and-tests/ielts/test-format/"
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
    "url": "https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale"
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
    "url": "https://satsuite.collegeboard.org/in-school-assessments/sat-school-day/structure"
   },
   {
    "title": "College Board — How scores are calculated",
    "url": "https://satsuite.collegeboard.org/sat/scores/understanding-scores/how-scores-are-calculated"
   },
   {
    "title": "College Board International — Format, content and scoring",
    "url": "https://international.collegeboard.org/toolkit/sat-policy/understanding-sat/format-digital-content-scoring"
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
    "url": "https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies"
   },
   {
    "title": "Study in the UK — British Council",
    "url": "https://study-uk.britishcouncil.org/"
   }
  ],
  "references": [
   {
    "title": "U.S. Department of Education — Cost of Attendance tushunchasi",
    "url": "https://studentaid.gov/help-center/answers/article/what-does-cost-of-attendance-mean"
   },
   {
    "title": "EducationUSA — Finance your studies",
    "url": "https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies"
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
   },
   {
    "title": "my.gov.uz — Davlat ta'lim grantlari (ma'lumot sahifasi)",
    "url": "https://my.gov.uz/en/life-situations/535"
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
 }
];
