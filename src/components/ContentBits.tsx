import Link from "next/link";
import { BarChart3, ChevronRight, PlayCircle } from "lucide-react";
import { DIFFICULTY_LABEL, STATUS_LABEL, type ContentStatus, type Course, type Difficulty } from "@/lib/types";

export function DifficultyBadge({ d }: { d: Difficulty }) {
  const cls =
    d === "beginner"
      ? "bg-emerald/10 text-emerald-600 dark:text-emerald"
      : d === "intermediate"
        ? "border border-emerald/40 text-emerald"
        : "bg-neutral-900 text-white dark:bg-white dark:text-black";
  return (
    <span className={`badge ${cls}`}>
      <BarChart3 className="mr-1 h-3 w-3" />
      {DIFFICULTY_LABEL[d] ?? d}
    </span>
  );
}

export function StatusBadge({ s }: { s: ContentStatus }) {
  const cls: Record<ContentStatus, string> = {
    published: "bg-emerald/15 text-emerald-600 dark:text-emerald",
    draft: "bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-300",
    review: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
    archived: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  };
  return <span className={`badge ${cls[s]}`}>{STATUS_LABEL[s] ?? s}</span>;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function CourseCard({ course, color, progress }: { course: Course; color?: string; progress?: number }) {
  return (
    <Link href={`/courses/${course.id}`} className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
      {course.thumbnailUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={course.thumbnailUrl} alt="" className="aspect-[16/7] w-full object-cover" />
      ) : (
        <div
          className="flex aspect-[16/7] items-end p-4"
          style={{ background: "radial-gradient(120% 140% at 0% 0%, color-mix(in oklab, var(--accent-bright) 55%, transparent), transparent 60%), #000" }}
        >
          <span className="font-display text-lg font-extrabold text-white/95">{course.title}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <DifficultyBadge d={course.difficulty} />
        </div>
        <h3 className="mt-2.5 text-lg leading-snug font-bold group-hover:text-electric">{course.title}</h3>
        <p className="mt-1.5 line-clamp-3 flex-1 text-sm text-muted">{course.description}</p>
        {progress !== undefined && (
          <div className="mt-4">
            <div className="flex justify-between text-xs text-muted">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-slate-200 dark:bg-white/10">
              <div className="h-2 rounded-full bg-emerald" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric">
          Kursni ochish <ChevronRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export function VideoBadge() {
  return (
    <span className="badge bg-red-500/10 text-red-600 dark:text-red-400">
      <PlayCircle className="mr-1 h-3 w-3" /> Video
    </span>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Yo'l" className="flex flex-wrap items-center gap-1 text-sm text-muted">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
          {it.href ? (
            <Link href={it.href} className="hover:text-emerald">
              {it.label}
            </Link>
          ) : (
            <span className="text-navy dark:text-white">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
