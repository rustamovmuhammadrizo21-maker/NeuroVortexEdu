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
 },
 {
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
 }
];
