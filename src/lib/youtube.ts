import type { VideoInfo } from "./types";

const ID_RE = /^[A-Za-z0-9_-]{11}$/;

/**
 * Quyidagi formatlardan YouTube video ID ni ajratib oladi:
 *  - https://www.youtube.com/watch?v=VIDEO_ID
 *  - https://youtu.be/VIDEO_ID
 *  - https://www.youtube.com/embed/VIDEO_ID
 *  (shuningdek m.youtube.com, youtube-nocookie.com va /shorts/ havolalari)
 * Noto'g'ri havola bo'lsa null qaytaradi.
 */
export function extractYouTubeId(input: string): string | null {
  if (!input) return null;
  const raw = input.trim();
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
  let id: string | null = null;

  if (host === "youtu.be") {
    id = url.pathname.split("/")[1] ?? null;
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") {
      id = url.searchParams.get("v");
    } else {
      const m = url.pathname.match(/^\/(embed|shorts|live|v)\/([^/?#]+)/);
      if (m) id = m[2];
    }
  }
  return id && ID_RE.test(id) ? id : null;
}

export function buildVideoInfo(input: string, title?: string): VideoInfo | null {
  const videoId = extractYouTubeId(input);
  if (!videoId) return null;
  return {
    url: `https://www.youtube.com/watch?v=${videoId}`,
    videoId,
    // youtube-nocookie: yosh o'quvchilar maxfiyligi uchun kuzatuvni kamaytiradi
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    ...(title ? { title } : {}),
  };
}
