import { visitUrl } from "../src/lib/visitUrl";
import { explainError, floatRepr } from "../src/lib/python";
import { androidBrowserUrl, detectInApp } from "../src/lib/inAppBrowser";
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildVideoInfo, extractYouTubeId } from "../src/lib/youtube";
import { gradeQuiz, normalizeAnswer } from "../src/lib/grading";
import { collectionSchemas } from "../src/lib/schemas";
import { buildSeed } from "../src/content/seed";
import { COURSES } from "../src/content/structure";

// ---------------- YouTube ----------------
test("YouTube: qo'llab-quvvatlanadigan uch format", () => {
  const id = "dQw4w9WgXcQ";
  assert.equal(extractYouTubeId(`https://www.youtube.com/watch?v=${id}`), id);
  assert.equal(extractYouTubeId(`https://youtu.be/${id}`), id);
  assert.equal(extractYouTubeId(`https://www.youtube.com/embed/${id}`), id);
});

test("YouTube: qo'shimcha parametrlar va variantlar", () => {
  const id = "dQw4w9WgXcQ";
  assert.equal(extractYouTubeId(`https://www.youtube.com/watch?v=${id}&t=42s&list=PL123`), id);
  assert.equal(extractYouTubeId(`https://youtu.be/${id}?si=abc`), id);
  assert.equal(extractYouTubeId(`https://m.youtube.com/watch?v=${id}`), id);
  assert.equal(extractYouTubeId(`https://www.youtube-nocookie.com/embed/${id}`), id);
  assert.equal(extractYouTubeId(`  https://youtube.com/shorts/${id}  `), id);
});

test("YouTube: noto'g'ri havolalar rad etiladi", () => {
  for (const bad of [
    "",
    "salom",
    "https://vimeo.com/123456",
    "https://www.youtube.com/watch?v=short",
    "https://evil.com/watch?v=dQw4w9WgXcQ",
    "https://youtube.com.evil.com/watch?v=dQw4w9WgXcQ",
    "javascript:alert(1)",
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ<script>",
  ]) {
    assert.equal(extractYouTubeId(bad), null, bad);
  }
});

test("YouTube: embed, muqova va havola yaratiladi", () => {
  const v = buildVideoInfo("https://youtu.be/dQw4w9WgXcQ")!;
  assert.equal(v.videoId, "dQw4w9WgXcQ");
  assert.equal(v.url, "https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  assert.equal(v.embedUrl, "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
  assert.equal(v.thumbnailUrl, "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg");
  assert.ok(collectionSchemas.lessons.shape.video.safeParse(v).success);
});

// ---------------- Baholash ----------------
test("Test baholash: barcha savol turlari", () => {
  const questions = [
    { id: "a", type: "multiple_choice" as const, prompt: "", options: ["x", "y", "z"] },
    { id: "b", type: "true_false" as const, prompt: "", options: ["To'g'ri", "Noto'g'ri"] },
    { id: "c", type: "short_answer" as const, prompt: "", options: [] },
    { id: "d", type: "multiple_choice" as const, prompt: "", options: ["x", "y"] },
  ];
  const keys = {
    a: { correctIndex: 2, explanation: "z" },
    b: { correctIndex: 0, explanation: "" },
    c: { acceptedAnswers: ["He doesn't play football."], explanation: "" },
    d: { correctIndex: 1, explanation: "" },
  };
  const r = gradeQuiz(questions, keys, { a: 2, b: 1, c: "  he DOESN’T play   football ", d: "1" });
  assert.deepEqual(r.results.map((x) => x.correct), [true, false, true, false]);
  assert.equal(r.score, 2);
  assert.equal(r.percent, 50);
  assert.equal(r.results[1].correctAnswer, "To'g'ri");
});

test("Test baholash: bo'sh qisqa javob to'g'ri hisoblanmaydi", () => {
  const r = gradeQuiz([{ id: "c", type: "short_answer", prompt: "", options: [] }], { c: { acceptedAnswers: ["5"], explanation: "" } }, { c: "   " });
  assert.equal(r.score, 0);
  assert.equal(normalizeAnswer("O‘zbekiston"), normalizeAnswer("o'zbekiston"));
});

test("Test baholash: belgidan iborat javoblar aynan solishtiriladi", () => {
  const grade = (answer: string, given: string) =>
    gradeQuiz([{ id: "c", type: "short_answer", prompt: "", options: [] }], { c: { acceptedAnswers: [answer], explanation: "" } }, { c: given }).score;
  assert.equal(grade("!=", "!="), 1);
  assert.equal(grade("!=", " `!=` "), 1);
  assert.equal(grade("!=", "=="), 0);
  assert.equal(grade("#", "#"), 1);
  assert.equal(grade("#", "@"), 0);
  assert.equal(grade("#", "izoh"), 0);
});

test("Python muharriri: kasr yozuvi va xato izohlari", () => {
  assert.equal(floatRepr(10 / 3), "3.3333333333333335");
  assert.equal(floatRepr(3), "3.0");
  assert.equal(floatRepr(1e-5), "1e-05");
  assert.equal(floatRepr(1e16), "1e+16");
  assert.match(explainError("SyntaxError: bad input", 'print("Salom)'), /1-qator: qo'shtirnoq/);
  assert.match(explainError("SyntaxError: bad input", "x = 5\nif x > 3\n    print(x)"), /2-qator: oxirida/);
  assert.match(explainError("SyntaxError: bad input", "if True:\nprint(1)"), /1-qator: ikki nuqtadan keyingi/);
  assert.match(explainError("SyntaxError: bad input", "x = 5\nif x = 5:\n    print(x)"), /`==`/);
  assert.match(explainError("SyntaxError: EOF", "print((1 + 2)"), /qavslar/);
  assert.match(explainError("NameError: name 'y' is not defined"), /nom topilmadi/);
});

test("Ilova ichidagi brauzer: Google kirish bloklanadigan joylar aniqlanadi", () => {
  const ig = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22A Instagram 350.0.0";
  assert.deepEqual(detectInApp(ig), { app: "Instagram", android: false });
  assert.equal(detectInApp("Mozilla/5.0 (Linux; Android 14; SM-A515F; wv) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36")?.android, true);
  assert.equal(detectInApp("Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36"), null);
  assert.equal(detectInApp("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"), null);
  assert.match(androidBrowserUrl("https://www.neurovortexedu.com/register?next=%2Flessons%2Fa"), /^intent:\/\/www\.neurovortexedu\.com\/register\?next=%2Flessons%2Fa#Intent;scheme=https;/);
});

test("Tashrif statistikasi: shaxsiy sahifalar va so'rov kodlari yuborilmaydi", () => {
  const o = "https://www.neurovortexedu.com";
  assert.equal(visitUrl(`${o}/admin/users`), null);
  assert.equal(visitUrl(`${o}/dashboard`), null);
  assert.equal(visitUrl(`${o}/register?next=%2Flessons%2Fa&oobCode=x&utm_source=instagram#a`), `${o}/register?utm_source=instagram`);
  assert.equal(visitUrl(`${o}/lessons/cp-loops`), `${o}/lessons/cp-loops`);
});

// ---------------- Boshlang'ich kontent ----------------
test("Kontent: har bir nashr qilingan darsda kamida 10 ta savol va 10 ta mashq bor", () => {
  const seed = buildSeed();
  for (const l of seed.lessons.filter((x) => x.status === "published")) {
    const quiz = seed.quizzes.find((q) => q.data.lessonId === l.id);
    const questions = (quiz?.data.questions ?? []) as { id: string; prompt: string; explanation: string; options: string[] }[];
    const tasks = (l.data.exercises as string).match(/^\d+\. /gm) ?? [];
    assert.ok(questions.length >= 10, `${l.id}: ${questions.length} ta savol`);
    assert.ok(tasks.length >= 10, `${l.id}: ${tasks.length} ta mashq`);
    assert.equal(new Set(questions.map((q) => q.id)).size, questions.length, `${l.id}: takroriy savol id`);
    for (const q of questions) {
      assert.ok(q.explanation, `${l.id}/${q.id}: izoh yo'q`);
      assert.equal(new Set(q.options ?? []).size, (q.options ?? []).length, `${l.id}/${q.id}: takroriy variant`);
    }
  }
});

test("Seed: barcha hujjatlar Zod sxemalaridan o'tadi", () => {
  const seed = buildSeed();
  const map = {
    academies: seed.academies,
    courses: seed.courses,
    modules: seed.modules,
    lessons: seed.lessons,
    quizzes: seed.quizzes,
    resources: seed.resources,
    announcements: seed.announcements,
  } as const;
  for (const [col, items] of Object.entries(map)) {
    const schema = collectionSchemas[col as keyof typeof collectionSchemas];
    const ids = new Set<string>();
    for (const it of items) {
      assert.match(it.id, /^[a-z0-9][a-z0-9-]{1,80}$/, `${col}/${it.id} ID formati`);
      assert.ok(!ids.has(it.id), `${col}/${it.id} takrorlangan`);
      ids.add(it.id);
      const r = schema.safeParse(it.data);
      assert.ok(r.success, `${col}/${it.id}: ${r.success ? "" : JSON.stringify(r.error.issues)}`);
    }
  }
});

test("Seed: bog'lanishlar to'g'ri va bo'sh nashrlar yo'q", () => {
  const s = buildSeed();
  const academyIds = new Set(s.academies.map((a) => a.id));
  const courseIds = new Set(s.courses.map((c) => c.id));
  const moduleIds = new Set(s.modules.map((m) => m.id));
  const lessonIds = new Set(s.lessons.map((l) => l.id));
  s.courses.forEach((c) => assert.ok(academyIds.has(c.data.academyId as string), c.id));
  s.modules.forEach((m) => assert.ok(courseIds.has(m.data.courseId as string), m.id));
  s.lessons.forEach((l) => assert.ok(moduleIds.has(l.data.moduleId as string), `${l.id} → ${l.data.moduleId}`));
  s.quizzes.forEach((q) => {
    assert.ok(lessonIds.has(q.data.lessonId as string), q.id);
    assert.ok(courseIds.has(q.data.courseId as string), q.id);
  });

  // Har bir nashr etilgan dars kamida 200 belgili matn va kirishga ega (server ham shuni talab qiladi)
  for (const l of s.lessons.filter((x) => x.status === "published")) {
    assert.ok((l.data.content as string).length > 1500, `${l.id} matni juda qisqa`);
    assert.ok((l.data.summary as string).length > 50, `${l.id} kirishi yo'q`);
    assert.ok((l.data.exercises as string).length > 50, `${l.id} mashqlari yo'q`);
    assert.ok((l.data.references as unknown[]).length > 0, `${l.id} manbasi yo'q`);
  }

  // Nashr etilgan har bir kurs va modulda kamida bitta nashr etilgan dars bor
  const pubLessons = s.lessons.filter((l) => l.status === "published");
  for (const m of s.modules.filter((x) => x.status === "published")) {
    assert.ok(pubLessons.some((l) => l.data.moduleId === m.id), `bo'sh modul nashr etilgan: ${m.id}`);
  }
  const modCourse = new Map(s.modules.map((m) => [m.id, m.data.courseId]));
  for (const c of s.courses.filter((x) => x.status === "published")) {
    assert.ok(pubLessons.some((l) => modCourse.get(l.data.moduleId as string) === c.id), `bo'sh kurs nashr etilgan: ${c.id}`);
  }

  // Har bir akademiyada kamida bitta nashr etilgan dars va test bor
  for (const a of academyIds) {
    const n = pubLessons.filter((l) => {
      const course = s.courses.find((c) => c.id === modCourse.get(l.data.moduleId as string));
      return course?.data.academyId === a;
    }).length;
    assert.ok(n >= 3, `${a} akademiyasida dars kam: ${n}`);
  }
  // Har bir nashr etilgan darsda test bor
  const pubQuizLessons = new Set(s.quizzes.filter((q) => q.status === "published").map((q) => q.data.lessonId));
  for (const l of pubLessons) assert.ok(pubQuizLessons.has(l.id), `${l.id} testi yo'q`);
  assert.ok(pubQuizLessons.size >= 20);
});

test("Kontent: hozircha faqat boshlang'ich darslar nashr etilgan", () => {
  const s = buildSeed();
  const pub = s.lessons.filter((l) => l.status === "published");
  assert.ok(pub.length >= 20, `nashr etilgan darslar kam: ${pub.length}`);
  for (const l of pub) assert.equal(l.data.difficulty, "beginner", `${l.id} boshlang'ich emas`);
  // Bitta modul ichida tartib raqamlari takrorlanmaydi
  const seen = new Set<string>();
  for (const l of pub) {
    const key = `${l.data.moduleId}#${l.data.order}`;
    assert.ok(!seen.has(key), `takroriy tartib: ${key}`);
    seen.add(key);
  }
  // Hozircha faqat Python: nashr etilgan darslarda C++ kodi yoki eslatmasi yo'q
  for (const l of pub) {
    const text = JSON.stringify(l.data);
    assert.ok(!/```cpp|C\+\+|cout|cin\s*>>/.test(text), `${l.id} da C++ bor`);
  }
  for (const q of s.quizzes.filter((x) => x.status === "published")) {
    assert.ok(!/C\+\+|cout|cin\s*>>/.test(JSON.stringify(q.data)), `${q.id} testida C++ bor`);
  }
  // Eski murakkab darslar o'chirilmagan, qoralamada saqlanadi
  assert.ok(s.lessons.some((l) => l.id === "breadth-first-search" && l.status === "draft"));
});

test("Tuzilma: promptdagi barcha kurslar mavjud", () => {
  const count = (a: string) => COURSES.filter((c) => c.academyId === a).length;
  assert.equal(count("english"), 5);
  assert.equal(count("global"), 7);
  assert.equal(count("competitive-programming"), 9);
  assert.equal(count("computer-science"), 7);
});
