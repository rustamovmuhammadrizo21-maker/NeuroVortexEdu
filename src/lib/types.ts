export type Role = "student" | "contributor" | "admin";
export type ContentStatus = "draft" | "review" | "published" | "archived";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface LinkItem {
  title: string;
  url: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: Role;
  isFounder: boolean;
  bio?: string;
  createdAt?: number;
  lastLoginAt?: number;
  /** Rozilik berilgan hujjatlar tahriri va vaqti (faqat server yozadi) */
  consentVersion?: string;
  consentAt?: number;
}

export interface Academy {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  purpose: string;
  icon: string; // lucide icon nomi
  color: string; // hex
  order: number;
  status: ContentStatus;
}

export interface Course {
  id: string;
  academyId: string;
  title: string;
  description: string;
  thumbnailUrl?: string;
  difficulty: Difficulty;
  objectives: string[];
  order: number;
  status: ContentStatus;
  updatedAt?: number;
}

export interface Module {
  id: string;
  courseId: string;
  academyId: string;
  title: string;
  description: string;
  order: number;
  status: ContentStatus;
}

export interface VideoInfo {
  url: string;
  videoId: string;
  embedUrl: string;
  thumbnailUrl: string;
  title?: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  courseId: string;
  academyId: string;
  title: string;
  summary: string; // kirish
  objectives: string[];
  content: string; // Markdown
  exercises: string; // Markdown
  video: VideoInfo | null;
  resources: LinkItem[];
  references: LinkItem[];
  tags: string[];
  difficulty: Difficulty;
  estimatedMinutes: number;
  order: number;
  status: ContentStatus;
  authorName: string;
  authorId?: string;
  lastReviewedAt?: string; // YYYY-MM-DD
  updatedAt?: number;
}

export type QuestionType = "multiple_choice" | "true_false" | "short_answer";

/** Talabaga ko'rinadigan savol (to'g'ri javobsiz) */
export interface PublicQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  options: string[]; // multiple_choice uchun; true_false uchun ["To'g'ri","Noto'g'ri"]
}

/** Faqat admin va server ko'radigan javob kaliti */
export interface AnswerKey {
  correctIndex?: number; // multiple_choice / true_false
  acceptedAnswers?: string[]; // short_answer
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  lessonId?: string;
  courseId: string;
  academyId: string;
  passingScore: number; // foiz
  questions: PublicQuestion[];
  status: ContentStatus;
}

export interface QuizKey {
  id: string;
  answers: Record<string, AnswerKey>;
}

/** Admin muharriri uchun to'liq savol */
export interface FullQuestion extends PublicQuestion, AnswerKey {}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  quizTitle: string;
  lessonId?: string;
  courseId: string;
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  createdAt: number;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: number;
}

export interface LessonProgress {
  id: string;
  userId: string;
  lessonId: string;
  courseId: string;
  completed: boolean;
  completedAt: number;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  academyId?: string;
  type: "website" | "article" | "video" | "book" | "tool";
  order: number;
  status: ContentStatus;
}

export interface Announcement {
  id: string;
  title: string;
  body: string; // Markdown
  pinned: boolean;
  publishedAt?: number;
  order: number;
  status: ContentStatus;
}

export interface AuditLog {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: string;
  collection: string;
  docId: string;
  summary: string;
  at: number;
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  beginner: "Boshlang'ich",
  intermediate: "O'rta",
  advanced: "Yuqori",
};

export const STATUS_LABEL: Record<ContentStatus, string> = {
  draft: "Qoralama",
  review: "Ko'rib chiqishda",
  published: "Nashr etilgan",
  archived: "Arxivlangan",
};

export const ROLE_LABEL: Record<Role, string> = {
  student: "O'quvchi",
  contributor: "Muallif",
  admin: "Admin",
};
