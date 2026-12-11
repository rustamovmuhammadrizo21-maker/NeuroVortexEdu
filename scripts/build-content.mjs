// content/lessons/**/*.md fayllarini src/content/generated.ts ga aylantiradi.
// Fayl formati:
// ---json
// { "id": "...", "module": "...", "title": "...", ... , "quiz": {...} }
// ---
// <dars matni markdown>
// <!-- exercises -->
// <amaliy mashqlar markdown>
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const DIR = join(ROOT, "content", "lessons");

function walk(d) {
  return readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : [];
  });
}

const lessons = walk(DIR)
  .sort()
  .map((file) => {
    const raw = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const m = raw.match(/^---json\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) throw new Error(`Frontmatter topilmadi: ${relative(ROOT, file)}`);
    let meta;
    try {
      meta = JSON.parse(m[1]);
    } catch (e) {
      throw new Error(`JSON xato: ${relative(ROOT, file)}: ${e.message}`);
    }
    const [content, exercises = ""] = m[2].split("<!-- exercises -->");
    return { ...meta, content: content.trim() + "\n", exercises: exercises.trim() };
  });

const out = `// AVTOMATIK YARATILGAN — tahrirlamang. Manba: content/lessons/**/*.md (npm run content)\nimport type { RawLesson } from "./rawLesson";\nexport const LESSONS: RawLesson[] = ${JSON.stringify(lessons, null, 1)};\n`;
writeFileSync(join(ROOT, "src", "content", "generated.ts"), out);
console.log(`✓ ${lessons.length} ta dars yaratildi`);
