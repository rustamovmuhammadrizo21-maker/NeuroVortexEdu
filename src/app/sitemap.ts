import type { MetadataRoute } from "next";
import { ACADEMIES } from "@/content/academies";
import { LESSONS } from "@/content/generated";
import { COURSES } from "@/content/structure";
import { SITE_URL } from "@/lib/site";

/** Google uchun ochiq sahifalar ro'yxati (faqat nashr etilgan darslar) */
export default function sitemap(): MetadataRoute.Sitemap {
  const published = LESSONS.filter((l) => (l.status ?? "published") === "published");
  const liveModules = new Set(published.map((l) => l.module));
  const liveCourses = COURSES.filter((c) => c.modules.some((m) => liveModules.has(m.id)));
  const liveAcademies = ACADEMIES.filter((a) => liveCourses.some((c) => c.academyId === a.id));

  const pages = ["", "/academies", "/knowledge", "/videos", "/resources", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.6 })),
    ...liveAcademies.map((a) => ({ url: `${SITE_URL}/academies/${a.id}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...liveCourses.map((c) => ({ url: `${SITE_URL}/courses/${c.id}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...published.map((l) => ({ url: `${SITE_URL}/lessons/${l.id}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
