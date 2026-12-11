import type { VideoInfo } from "@/lib/types";

export function YouTubeEmbed({ video }: { video: VideoInfo }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-black shadow-lg ring-1 ring-black/10">
      <div className="relative aspect-video w-full">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`${video.embedUrl}?rel=0&modestbranding=1`}
          title={video.title ?? "Video dars"}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
}
