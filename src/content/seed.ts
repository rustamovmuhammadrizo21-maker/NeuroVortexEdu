import { ACADEMIES } from "./academies";
import { COURSES } from "./structure";
import { LESSONS } from "./generated";
import { buildVideoInfo } from "@/lib/youtube";

type Status = "draft" | "published";
interface SeedItem {
  id: string;
  status: Status;
  data: Record<string, unknown>;
}

const RESOURCES = [
  { title: "IELTS rasmiy sayti", url: "https://ielts.org/", academyId: "english", type: "website", description: "Imtihon formati, ro'yxatdan o'tish va rasmiy tayyorgarlik materiallari." },
  { title: "British Council LearnEnglish", url: "https://learnenglish.britishcouncil.org/", academyId: "english", type: "website", description: "Grammatika, so'z boyligi va ko'nikmalar bo'yicha bepul mashqlar." },
  { title: "Council of Europe — CEFR", url: "https://www.coe.int/en/web/common-european-framework-reference-languages", academyId: "english", type: "website", description: "CEFR darajalarining rasmiy tavsifi." },
  { title: "College Board — SAT Suite", url: "https://satsuite.collegeboard.org/sat", academyId: "global", type: "website", description: "Digital SAT haqida rasmiy ma'lumot." },
  { title: "Khan Academy — Official Digital SAT Prep", url: "https://www.khanacademy.org/digital-sat", academyId: "global", type: "tool", description: "College Board bilan hamkorlikdagi bepul tayyorgarlik." },
  { title: "El-yurt umidi jamg'armasi", url: "https://eyuf.uz/", academyId: "global", type: "website", description: "Stipendiya tanlovlari bo'yicha rasmiy e'lonlar va nizomlar." },
  { title: "EducationUSA", url: "https://educationusa.state.gov/", academyId: "global", type: "website", description: "AQShda o'qish bo'yicha rasmiy maslahat tarmog'i." },
  { title: "Duolingo English Test", url: "https://englishtest.duolingo.com/", academyId: "global", type: "website", description: "DET rasmiy sayti: format, narx va qabul qiluvchi muassasalar." },
  { title: "Codeforces", url: "https://codeforces.com/", academyId: "competitive-programming", type: "website", description: "Muntazam onlayn musobaqalar va reyting tizimi." },
  { title: "AtCoder", url: "https://atcoder.jp/", academyId: "competitive-programming", type: "website", description: "Sifatli masalalarga ega Yaponiya platformasi; boshlovchilar uchun ABC musobaqalari." },
  { title: "LeetCode", url: "https://leetcode.com/", academyId: "competitive-programming", type: "website", description: "Algoritm masalalari, texnik intervyularga tayyorgarlik." },
  { title: "CSES Problem Set", url: "https://cses.fi/problemset/", academyId: "competitive-programming", type: "website", description: "Mavzular bo'yicha saralangan klassik masalalar to'plami." },
  { title: "Competitive Programmer's Handbook (bepul PDF)", url: "https://cses.fi/book/book.pdf", academyId: "competitive-programming", type: "book", description: "Antti Laaksonen — sport dasturlash bo'yicha mashhur bepul kitob." },
  { title: "ICPC", url: "https://icpc.global/", academyId: "competitive-programming", type: "website", description: "Talabalar uchun xalqaro dasturlash olimpiadasi." },
  { title: "IOI", url: "https://ioinformatics.org/", academyId: "competitive-programming", type: "website", description: "Maktab o'quvchilari uchun Xalqaro informatika olimpiadasi." },
  { title: "CS50 (Harvard)", url: "https://cs50.harvard.edu/x/", academyId: "computer-science", type: "video", description: "Kompyuter fanlariga kirish bo'yicha mashhur bepul kurs." },
  { title: "MIT OpenCourseWare", url: "https://ocw.mit.edu/", academyId: "computer-science", type: "website", description: "MIT kurslarining bepul materiallari." },
  { title: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", academyId: "computer-science", type: "article", description: "Xavfsiz dasturlash bo'yicha amaliy qo'llanmalar." },
] as const;

export function buildSeed() {
  const published = LESSONS.filter((l) => (l.status ?? "published") === "published");
  const modWithLessons = new Set(published.map((l) => l.module));
  const moduleCourse = new Map<string, string>();
  COURSES.forEach((c) => c.modules.forEach((m) => moduleCourse.set(m.id, c.id)));
  const courseWithLessons = new Set([...modWithLessons].map((m) => moduleCourse.get(m)));

  const academies: SeedItem[] = ACADEMIES.map((a) => ({
    id: a.id,
    status: "published",
    data: { title: a.title, shortTitle: a.shortTitle, description: a.description, purpose: a.purpose, icon: a.icon, color: a.color, order: a.order },
  }));

  const courses: SeedItem[] = COURSES.map((c, i) => ({
    id: c.id,
    status: courseWithLessons.has(c.id) ? "published" : "draft",
    data: { academyId: c.academyId, title: c.title, description: c.description, thumbnailUrl: "", difficulty: c.difficulty, objectives: c.objectives, order: i + 1 },
  }));

  const modules: SeedItem[] = COURSES.flatMap((c) =>
    c.modules.map((m, i) => ({
      id: m.id,
      status: (modWithLessons.has(m.id) ? "published" : "draft") as Status,
      data: { courseId: c.id, title: m.title, description: `Mavzular: ${m.description}`, order: i + 1 },
    })),
  );

  const lessons: SeedItem[] = LESSONS.map((l) => ({
    id: l.id,
    status: l.status ?? "published",
    data: {
      moduleId: l.module,
      title: l.title,
      summary: l.summary,
      objectives: l.objectives,
      content: l.content,
      exercises: l.exercises,
      video: l.video ? buildVideoInfo(l.video, l.title) : null,
      resources: l.resources,
      references: l.references,
      tags: l.tags,
      difficulty: l.difficulty,
      estimatedMinutes: l.minutes,
      order: l.order,
      authorName: l.authorName ?? "NeuroVortex jamoasi",
      lastReviewedAt: l.lastReviewedAt,
    },
  }));

  const quizzes: SeedItem[] = LESSONS.filter((l) => l.quiz).map((l) => ({
    id: `${l.id}-quiz`,
    status: l.status ?? "published",
    data: {
      title: l.quiz!.title ?? `${l.title} — bilimni tekshirish`,
      lessonId: l.id,
      courseId: moduleCourse.get(l.module)!,
      passingScore: l.quiz!.passingScore ?? 70,
      questions: l.quiz!.questions.map((q) => ({
        ...q,
        options: q.type === "true_false" ? ["To'g'ri", "Noto'g'ri"] : (q.options ?? []),
      })),
    },
  }));

  const resources: SeedItem[] = RESOURCES.map((r, i) => ({
    id: `res-${r.url.replace(/^https?:\/\//, "").replace(/[^a-z0-9]+/gi, "-").replace(/-+$/, "").toLowerCase().slice(0, 50)}`,
    status: "published",
    data: { ...r, order: i + 1 },
  }));

  const announcements: SeedItem[] = [
    {
      id: "welcome",
      status: "published",
      data: {
        title: "NeuroVortex Edu ishga tushdi!",
        pinned: true,
        order: 0,
        body:
          "Assalomu alaykum! **NeuroVortex Edu** — bepul ta'lim platformasiga xush kelibsiz.\n\n" +
          "Hozir to'rtta akademiyada birinchi darslar va testlar mavjud. Yangi kurslar, video darslar va materiallar muntazam qo'shib boriladi.\n\n" +
          "- Ro'yxatdan o'ting va kurslarga yoziling\n- Darslarni tugatib, progressingizni kuzating\n- Testlar orqali bilimingizni tekshiring\n\n" +
          "**Learn Without Limits.**",
      },
    },
  ];

  return { academies, courses, modules, lessons, quizzes, resources, announcements };
}
