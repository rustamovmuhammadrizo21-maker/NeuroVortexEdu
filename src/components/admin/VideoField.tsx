"use client";

import { useState } from "react";
import { CheckCircle2, Trash2 } from "lucide-react";
import { authedFetch } from "@/components/AuthProvider";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { buildVideoInfo } from "@/lib/youtube";
import type { VideoInfo } from "@/lib/types";

/**
 * YouTube havolasini qabul qiladi (watch?v=, youtu.be/, embed/), avtomatik tekshiradi,
 * video ID, embed havola va muqovani yaratadi hamda oldindan ko'rsatadi.
 */
export function VideoField({ value, onChange }: { value: VideoInfo | null; onChange: (v: VideoInfo | null) => void }) {
  const [url, setUrl] = useState(value?.url ?? "");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function apply(input: string) {
    setUrl(input);
    if (!input.trim()) {
      onChange(null);
      setMsg(null);
      return;
    }
    const info = buildVideoInfo(input);
    if (!info) {
      setMsg({ ok: false, text: "YouTube havolasi noto'g'ri. Qo'llab-quvvatlanadi: youtube.com/watch?v=..., youtu.be/..., youtube.com/embed/..." });
      return;
    }
    onChange(info);
    setMsg({ ok: true, text: `Video ID: ${info.videoId}` });
    // Nomini olish (ixtiyoriy) va mavjudligini tekshirish
    setBusy(true);
    try {
      const r = await authedFetch(`/api/admin/youtube?url=${encodeURIComponent(info.url)}`);
      if (r.video?.title) {
        onChange({ ...info, title: r.video.title });
        setMsg({ ok: true, text: `“${r.video.title}” · ID: ${info.videoId}` });
      }
      if (r.available === false) setMsg({ ok: false, text: "Video topilmadi yoki joylashtirish taqiqlangan (private video?). Unlisted/public video ishlatiladi." });
    } catch {
      /* nom ixtiyoriy */
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          className="input"
          placeholder="https://www.youtube.com/watch?v=... yoki https://youtu.be/..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onBlur={(e) => e.target.value !== (value?.url ?? "") && apply(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              apply(url);
            }
          }}
        />
        <button type="button" className="btn-ghost" onClick={() => apply(url)} disabled={busy}>Tekshirish</button>
        {value && (
          <button type="button" className="btn-ghost !px-3" onClick={() => apply("")} aria-label="Videoni olib tashlash"><Trash2 className="h-4 w-4" /></button>
        )}
      </div>
      {msg && (
        <p className={`flex items-center gap-1.5 text-xs ${msg.ok ? "text-emerald-600 dark:text-emerald" : "text-red-600"}`}>
          {msg.ok && <CheckCircle2 className="h-3.5 w-3.5" />} {msg.text}
        </p>
      )}
      {value && (
        <div className="max-w-xl">
          <YouTubeEmbed video={value} />
        </div>
      )}
    </div>
  );
}
