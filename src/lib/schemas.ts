import { z } from "zod";

const httpUrl = z
  .string()
  .trim()
  .max(2000)
  .refine((v) => /^https?:\/\//i.test(v), "Havola http(s):// bilan boshlanishi kerak");
const optionalUrl = z.union([httpUrl, z.literal("")]).optional();

const text = (max: number) => z.string().trim().max(max);
const required = (max: number) => z.string().trim().min(1, "Majburiy maydon").max(max);

export const statusSchema = z.enum(["draft", "review", "published", "archived"]);
export const difficultySchema = z.enum(["beginner", "intermediate", "advanced"]);
const linkSchema = z.object({ title: required(300), url: httpUrl });
const idSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9][a-z0-9-]{1,80}$/, "ID faqat kichik lotin harflari, raqam va '-' dan iborat bo'lsin");

export const academySchema = z.object({
  title: required(120),
  shortTitle: required(60),
  description: text(1000),
  purpose: text(2000),
  icon: text(40).default("GraduationCap"),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#3989E8"),
  order: z.number().int().min(0).max(10000).default(0),
});

export const courseSchema = z.object({
  academyId: idSchema,
  title: required(200),
  description: text(3000),
  thumbnailUrl: optionalUrl,
  difficulty: difficultySchema,
  objectives: z.array(text(300)).max(30).default([]),
  order: z.number().int().min(0).max(10000).default(0),
});

export const moduleSchema = z.object({
  courseId: idSchema,
  title: required(200),
  description: text(2000),
  order: z.number().int().min(0).max(10000).default(0),
});

export const videoSchema = z
  .object({
    url: httpUrl,
    videoId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
    embedUrl: httpUrl,
    thumbnailUrl: httpUrl,
    title: text(300).optional(),
  })
  .nullable();

export const lessonSchema = z.object({
  moduleId: idSchema,
  title: required(200),
  summary: text(3000),
  objectives: z.array(text(300)).max(30).default([]),
  content: z.string().max(200_000),
  exercises: z.string().max(50_000).default(""),
  video: videoSchema.default(null),
  resources: z.array(linkSchema).max(50).default([]),
  references: z.array(linkSchema).max(50).default([]),
  tags: z.array(text(40)).max(20).default([]),
  difficulty: difficultySchema,
  estimatedMinutes: z.number().int().min(1).max(600).default(15),
  order: z.number().int().min(0).max(10000).default(0),
  authorName: text(120).default("NeuroVortex jamoasi"),
  lastReviewedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
});

export const questionSchema = z
  .object({
    id: z.string().regex(/^[a-zA-Z0-9_-]{1,40}$/),
    type: z.enum(["multiple_choice", "true_false", "short_answer"]),
    prompt: required(2000),
    options: z.array(required(500)).max(8).default([]),
    correctIndex: z.number().int().min(0).max(7).optional(),
    acceptedAnswers: z.array(required(200)).max(10).optional(),
    explanation: text(3000).default(""),
  })
  .superRefine((q, ctx) => {
    if (q.type === "short_answer") {
      if (!q.acceptedAnswers?.length) ctx.addIssue({ code: "custom", message: `${q.id}: qabul qilinadigan javob kiriting` });
    } else {
      const n = q.type === "true_false" ? 2 : q.options.length;
      if (q.type === "multiple_choice" && n < 2) ctx.addIssue({ code: "custom", message: `${q.id}: kamida 2 variant kerak` });
      if (q.correctIndex === undefined || q.correctIndex >= n)
        ctx.addIssue({ code: "custom", message: `${q.id}: to'g'ri javobni belgilang` });
    }
  });

export const quizSchema = z.object({
  title: required(200),
  lessonId: idSchema.optional(),
  courseId: idSchema,
  passingScore: z.number().int().min(0).max(100).default(70),
  questions: z.array(questionSchema).min(1, "Kamida bitta savol kerak").max(100),
});

export const resourceSchema = z.object({
  title: required(200),
  description: text(1000),
  url: httpUrl,
  academyId: z.union([idSchema, z.literal("")]).optional(),
  type: z.enum(["website", "article", "video", "book", "tool"]),
  order: z.number().int().min(0).max(10000).default(0),
});

export const announcementSchema = z.object({
  title: required(200),
  body: z.string().max(20_000),
  pinned: z.boolean().default(false),
  order: z.number().int().min(0).max(10000).default(0),
});

export const collectionSchemas = {
  academies: academySchema,
  courses: courseSchema,
  modules: moduleSchema,
  lessons: lessonSchema,
  quizzes: quizSchema,
  resources: resourceSchema,
  announcements: announcementSchema,
} as const;

export type ContentCollection = keyof typeof collectionSchemas;
export const CONTENT_COLLECTIONS = Object.keys(collectionSchemas) as ContentCollection[];
export { idSchema };
