import { BookOpen, Code2, Cpu, Globe2, GraduationCap, Languages, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Languages,
  Globe2,
  Code2,
  Cpu,
  BookOpen,
  GraduationCap,
};

export const ACADEMY_ICON_NAMES = Object.keys(ICONS);

export function AcademyIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const I = ICONS[name] ?? GraduationCap;
  return <I className={className} />;
}
