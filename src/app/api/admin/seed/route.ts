import { errorResponse, requireRole } from "@/lib/server/auth";
import { audit } from "@/lib/server/audit";
import { saveContent } from "@/lib/server/content";
import { buildSeed } from "@/content/seed";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * Boshlang'ich ta'limiy kontentni Firestore'ga yuklaydi.
 * Idempotent: mavjud hujjatlar qayta yozilmaydi, shuning uchun asoschilarning tahrirlari saqlanadi.
 */
export async function POST(req: Request) {
  try {
    const actor = await requireRole(req, ["admin"]);
    const seed = buildSeed();
    const counts: Record<string, number> = {};
    const run = async (
      collection: Parameters<typeof saveContent>[0]["collection"],
      items: { id: string; status: "draft" | "published"; data: Record<string, unknown> }[],
    ) => {
      counts[collection] = 0;
      for (const it of items) {
        await saveContent({
          actor,
          isAdmin: true,
          collection,
          action: "create",
          id: it.id,
          status: it.status,
          data: it.data,
          skipAudit: true,
          onlyIfMissing: true,
        });
        counts[collection]++;
      }
    };
    await run("academies", seed.academies);
    await run("courses", seed.courses);
    await run("modules", seed.modules);
    await run("lessons", seed.lessons);
    await run("quizzes", seed.quizzes);
    await run("resources", seed.resources);
    await run("announcements", seed.announcements);
    await audit(actor, "seed.run", "-", "-", `Boshlang'ich kontent yuklandi: ${JSON.stringify(counts)}`);
    return Response.json({ ok: true, counts });
  } catch (e) {
    return errorResponse(e);
  }
}
