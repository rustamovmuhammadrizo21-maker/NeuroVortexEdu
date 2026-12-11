"use client";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { buildVideoInfo } from "@/lib/youtube";

export default function VideoTest() {
  const v = buildVideoInfo("https://www.youtube.com/watch?v=aqz-KE-bpKQ", "Sinov videosi")!;
  return (
    <div className="mx-auto max-w-3xl space-y-8 p-8">
      <YouTubeEmbed video={v} quizAnchor="lesson-quiz" next={{ href: "/lessons/breadth-first-search", title: "Kenglik bo'yicha qidiruv (BFS)" }} />
      <div id="lesson-quiz" className="h-[1200px] rounded-xl border p-6">Test bo&apos;limi</div>
    </div>
  );
}
