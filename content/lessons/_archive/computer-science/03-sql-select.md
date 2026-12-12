---json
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
  "tags": ["sql", "databases", "select", "relational"],
  "difficulty": "beginner",
  "minutes": 30,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "SQLite Online — brauzerda SQL mashq qilish", "url": "https://sqliteonline.com/" },
    { "title": "SQLBolt — interaktiv SQL darslari", "url": "https://sqlbolt.com/" }
  ],
  "references": [
    { "title": "SQLite Documentation — SELECT", "url": "https://www.sqlite.org/lang_select.html" },
    { "title": "PostgreSQL Tutorial (rasmiy hujjat)", "url": "https://www.postgresql.org/docs/current/tutorial-sql.html" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Jadvaldagi har bir qatorni yagona aniqlaydigan ustun nima deyiladi?", "options": ["Foreign key", "Primary key", "Index", "View"], "correctIndex": 1, "explanation": "Primary key — har bir qator uchun takrorlanmas identifikator." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Bahosi 80 dan yuqori talabalarni tanlash uchun qaysi qism ishlatiladi?", "options": ["ORDER BY", "WHERE", "GROUP BY", "LIMIT"], "correctIndex": 1, "explanation": "WHERE qatorlarni shart bo'yicha filtrlaydi: WHERE score > 80." },
      { "id": "q3", "type": "short_answer", "prompt": "Jadvaldagi qatorlar sonini qaytaradigan agregat funksiya nomini yozing.", "acceptedAnswers": ["COUNT", "count", "COUNT(*)"], "explanation": "SELECT COUNT(*) FROM students; — qatorlar sonini qaytaradi." },
      { "id": "q4", "type": "true_false", "prompt": "ORDER BY score DESC natijani kamayish tartibida saralaydi.", "correctIndex": 0, "explanation": "DESC — kamayish, ASC (sukut bo'yicha) — o'sish tartibi." }
    ]
  }
}
---
## Ta'rif

- **Ma'lumotlar bazasi (database)** — tartiblangan ma'lumotlar to'plami.
- **Relyatsion baza** — ma'lumotlar o'zaro bog'langan **jadvallarda** saqlanadi.
- **SQL (Structured Query Language)** — relyatsion bazalar bilan ishlash uchun standart til.

## Jadval tuzilishi

`students` jadvali:

| id | name | city | score |
| --- | --- | --- | --- |
| 1 | Aziza | Toshkent | 92 |
| 2 | Bekzod | Samarqand | 78 |
| 3 | Dilnoza | Toshkent | 85 |
| 4 | Jasur | Buxoro | 64 |

- **Ustun (column)** — bitta xususiyat: `name`, `score`.
- **Qator (row)** — bitta yozuv: bitta talaba.
- **Primary key** — har bir qatorni yagona aniqlaydigan ustun: `id`.

Jadvalni yaratish:

```sql
CREATE TABLE students (
  id     INTEGER PRIMARY KEY,
  name   TEXT NOT NULL,
  city   TEXT,
  score  INTEGER
);

INSERT INTO students (id, name, city, score) VALUES
  (1, 'Aziza', 'Toshkent', 92),
  (2, 'Bekzod', 'Samarqand', 78),
  (3, 'Dilnoza', 'Toshkent', 85),
  (4, 'Jasur', 'Buxoro', 64);
```

## SELECT — ma'lumot o'qish

```sql
SELECT name, score FROM students;      -- tanlangan ustunlar
SELECT * FROM students;                -- barcha ustunlar
```

### WHERE — filtrlash

```sql
SELECT name, score
FROM students
WHERE city = 'Toshkent' AND score >= 85;
```

Natija: Aziza (92), Dilnoza (85).

### ORDER BY va LIMIT — saralash va cheklash

```sql
SELECT name, score
FROM students
ORDER BY score DESC
LIMIT 3;                -- eng yuqori 3 ta natija
```

## Agregat funksiyalar va GROUP BY

| Funksiya | Vazifasi |
| --- | --- |
| `COUNT(*)` | Qatorlar soni |
| `AVG(col)` | O'rtacha qiymat |
| `MAX(col)` / `MIN(col)` | Eng katta / kichik |
| `SUM(col)` | Yig'indi |

```sql
SELECT COUNT(*) AS jami, AVG(score) AS ortacha FROM students;
-- jami: 4, ortacha: 79.75

SELECT city, COUNT(*) AS talabalar, MAX(score) AS eng_yuqori
FROM students
GROUP BY city;
```

| city | talabalar | eng_yuqori |
| --- | --- | --- |
| Buxoro | 1 | 64 |
| Samarqand | 1 | 78 |
| Toshkent | 2 | 92 |

## JOIN — jadvallarni bog'lash (kirish)

Ikkinchi jadval `courses` va ular orasidagi bog'lanish `enrollments` bo'lsin. `enrollments.student_id` — **foreign key**, u `students.id` ga ishora qiladi:

```sql
SELECT s.name, c.title
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses  c ON c.id = e.course_id;
```

Bu so'rov qaysi talaba qaysi kursga yozilganini ko'rsatadi. JOIN keyingi darslarda batafsil o'rganiladi.

## Keng tarqalgan xatolar

1. **Matnni qo'shtirnoqsiz yozish:** `WHERE city = Toshkent` ❌ → `WHERE city = 'Toshkent'` ✅
2. **GROUP BY siz agregat bilan oddiy ustunni aralashtirish:** `SELECT city, COUNT(*) FROM students;` — ko'p bazalarda xato yoki kutilmagan natija beradi.
3. **`= NULL` yozish:** NULL ni tekshirish uchun `IS NULL` ishlating.
4. **WHERE siz UPDATE/DELETE** — barcha qatorlar o'zgaradi! Har doim avval SELECT bilan tekshiring.

## Xulosa

SQL so'rovining asosiy tuzilishi: `SELECT ustunlar FROM jadval WHERE shart GROUP BY … ORDER BY … LIMIT …`. Agregat funksiyalar ma'lumotlarni umumlashtiradi, JOIN esa bog'langan jadvallarni birlashtiradi.

<!-- exercises -->
[SQLite Online](https://sqliteonline.com/) da yuqoridagi jadvalni yarating va quyidagi so'rovlarni yozing:

1. Bahosi 70 dan past bo'lgan talabalar ismlari.
2. Talabalarni ism bo'yicha alifbo tartibida chiqaring.
3. Har bir shahar bo'yicha o'rtacha ball.
4. Eng yuqori ball olgan talabaning ismi (ikki usulda: `ORDER BY … LIMIT 1` va `MAX` bilan ichki so'rov).
5. `courses` va `enrollments` jadvallarini yarating, ma'lumot qo'shing va JOIN so'rovini ishga tushiring.
