import type { Difficulty, FullQuestion, LinkItem } from "@/lib/types";

export interface RawLesson {
  id: string;
  module: string;
  title: string;
  summary: string;
  objectives: string[];
  tags: string[];
  difficulty: Difficulty;
  minutes: number;
  order: number;
  status?: "published" | "draft";
  video?: string;
  authorName?: string;
  lastReviewedAt: string;
  resources: LinkItem[];
  references: LinkItem[];
  quiz?: { title?: string; passingScore?: number; questions: (Omit<FullQuestion, "options"> & { options?: string[] })[] };
  content: string;
  exercises: string;
}
