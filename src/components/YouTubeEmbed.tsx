"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ClipboardCheck, Play, RotateCcw } from "lucide-react";
import type { VideoInfo } from "@/lib/types";

type Phase = "idle" | "playing" | "ended";

/* ---------- YouTube IFrame API (faqat bir marta yuklanadi) ---------- */
interface YTPlayer {
  destroy(): void;
  playVideo(): void;
  seekTo(s: number, allowSeekAhead: boolean): void;
}
interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      host?: string;
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: { onReady?: (e: { target: YTPlayer }) => void; onStateChange?: (e: { data: number }) => void };
    },
  ) => YTPlayer;
}
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") return Promise.reject(new Error("server"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => {
      apiPromise = null;
      reject(new Error("YouTube API yuklanmadi"));
    };
    document.head.appendChild(s);
  });
  return apiPromise;
}

/**
 * Platformaga moslashtirilgan YouTube player.
 * - Video boshlanguncha: dars rasmi + yashil Play tugmasi (YouTube player hali yuklanmaydi → sahifa tezroq).
 * - Video tugaganda: YouTube tavsiyalari o'rniga "Testni boshlash", "Keyingi dars", "Qayta ko'rish".
 * Video holati YouTube'ning rasmiy IFrame API'si orqali kuzatiladi.
 */
export function YouTubeEmbed({
  video,
  quizAnchor,
  next,
}: {
  video: VideoInfo;
  /** Sahifadagi test bo'limining id si (masalan "lesson-quiz"). Bo'lmasa tugma chiqmaydi. */
  quizAnchor?: string;
  next?: { href: string; title: string } | null;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`);
  const [fallback, setFallback] = useState(false); // API yuklanmasa oddiy iframe
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);

  // Video almashsa (admin oldindan ko'rish) holatni boshlang'ichga qaytarish
  useEffect(() => {
    setPhase("idle");
    setFallback(false);
    setThumb(`https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`);
  }, [video.videoId]);

  // Sahifa ochilganda API ni oldindan yuklab qo'yamiz: bosilganda video darhol boshlanadi
  useEffect(() => {
    loadYouTubeApi().catch(() => {});
  }, []);

  // "playing" holatida player yaratish; komponent yopilsa yoki video almashsa yo'q qilish
  const started = phase !== "idle";
  useEffect(() => {
    if (!started || fallback) return;
    let cancelled = false;
    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !host.current) return;
        const mount = document.createElement("div");
        host.current.replaceChildren(mount);
        player.current = new YT.Player(mount, {
          host: "https://www.youtube-nocookie.com",
          videoId: video.videoId,
          width: "100%",
          height: "100%",
          playerVars: { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1, iv_load_policy: 3 },
          events: {
            onReady: (e) => e.target.playVideo(),
            onStateChange: (e) => {
              if (e.data === 0) setPhase("ended"); // 0 = ENDED
              else if (e.data === 1) setPhase("playing"); // 1 = PLAYING
            },
          },
        });
      })
      .catch(() => !cancelled && setFallback(true));
    return () => {
      cancelled = true;
      player.current?.destroy();
      player.current = null;
    };
  }, [started, fallback, video.videoId]);

  function replay() {
    const p = player.current;
    if (p) {
      p.seekTo(0, true);
      p.playVideo();
    }
    setPhase("playing");
  }

  function goToQuiz() {
    if (!quizAnchor) return;
    document.getElementById(quizAnchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-black shadow-lg ring-1 ring-black/10">
      <div className="relative aspect-video w-full">
        {phase === "idle" ? (
          <button
            type="button"
            onClick={() => setPhase("playing")}
            className="group absolute inset-0 block h-full w-full cursor-pointer text-left"
            aria-label={`Videoni ko'rish: ${video.title ?? "Video dars"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumb}
              alt=""
              onError={(e) => {
                if (thumb !== video.thumbnailUrl) setThumb(video.thumbnailUrl);
                else e.currentTarget.style.visibility = "hidden"; // rasm umuman bo'lmasa siniq belgi chiqmasin
              }}
              onLoad={(e) => {
                // maxresdefault yo'q bo'lsa YouTube 120px kulrang rasm qaytaradi
                if (e.currentTarget.naturalWidth <= 120 && thumb !== video.thumbnailUrl) setThumb(video.thumbnailUrl);
              }}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="relative grid h-20 w-20 place-items-center rounded-full bg-emerald text-white shadow-2xl shadow-emerald/40 transition duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald/40 [animation-duration:2.2s]" />
                <Play className="relative ml-1 h-9 w-9 fill-current sm:h-10 sm:w-10" />
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <span className="badge bg-emerald text-white">Video dars</span>
              {video.title && (
                <span className="mt-2 block text-lg font-bold text-white sm:text-2xl">{video.title}</span>
              )}
            </span>
          </button>
        ) : fallback ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`${video.embedUrl}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={video.title ?? "Video dars"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div ref={host} className="absolute inset-0 h-full w-full [&>iframe]:h-full [&>iframe]:w-full" />
        )}

        {phase === "ended" && (
          <div className="nv-anim-in absolute inset-0 grid place-items-center bg-black/90 p-3 text-center backdrop-blur-sm sm:p-5">
            <div className="max-w-lg">
              <p className="hidden text-sm font-bold tracking-wider text-emerald-400 uppercase sm:block">Video tugadi</p>
              <p className="text-base font-bold text-white sm:mt-2 sm:text-2xl">Ajoyib! Endi nima qilamiz?</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-3">
                {quizAnchor && (
                  <button type="button" onClick={goToQuiz} className="btn-emerald max-sm:px-3 max-sm:py-2 max-sm:text-xs">
                    <ClipboardCheck className="h-4 w-4 sm:h-5 sm:w-5" /> Testni boshlash
                  </button>
                )}
                {next && (
                  <Link href={next.href} className="btn bg-white text-black hover:bg-neutral-200 max-sm:px-3 max-sm:py-2 max-sm:text-xs">
                    Keyingi dars <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={replay}
                  aria-label="Qayta ko'rish"
                  className="btn border border-white/25 text-white hover:bg-white/10 max-sm:px-2.5 max-sm:py-2 max-sm:text-xs"
                >
                  <RotateCcw className="h-4 w-4" /> <span className="hidden sm:inline">Qayta ko&apos;rish</span>
                </button>
              </div>
              {next && <p className="mt-4 hidden truncate text-sm text-neutral-400 sm:block">Keyingi: {next.title}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
