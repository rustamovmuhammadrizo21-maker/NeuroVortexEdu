import { buildVideoInfo } from "@/lib/youtube";
import { HttpError, errorResponse, requireRole } from "@/lib/server/auth";

export const runtime = "nodejs";

/** YouTube havolasini tekshiradi va oEmbed orqali video nomini oladi (video yuklab olinmaydi) */
export async function GET(req: Request) {
  try {
    await requireRole(req, ["admin", "contributor"]);
    const url = new URL(req.url).searchParams.get("url") ?? "";
    const info = buildVideoInfo(url);
    if (!info) throw new HttpError(400, "YouTube havolasi noto'g'ri");
    let title: string | undefined;
    let available = true;
    try {
      const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(info.url)}`, {
        signal: AbortSignal.timeout(5000),
      });
      if (r.ok) title = ((await r.json()) as { title?: string }).title;
      else if (r.status === 401 || r.status === 403 || r.status === 404) available = false;
    } catch {
      /* tarmoq xatosi — nom ixtiyoriy */
    }
    return Response.json({ video: { ...info, ...(title ? { title } : {}) }, available });
  } catch (e) {
    return errorResponse(e);
  }
}
