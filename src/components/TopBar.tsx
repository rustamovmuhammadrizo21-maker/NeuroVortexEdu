import { Camera, Send } from "lucide-react";
import { CONTACT } from "@/content/contact";

/** Sarlavha ustidagi ingichka ma'lumot qatori */
export function TopBar() {
  return (
    <aside aria-label="Qo'shimcha havolalar" className="hidden bg-black text-white/75 sm:block">
      <div className="container-page flex h-10 items-center justify-between text-[13px]">
        <span>Dasturlash, ingliz tili va xorijda o&apos;qish</span>
        <div className="flex items-center gap-5">
          <a href={CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#34d399]">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" /> Instagram
          </a>
          <a href={CONTACT.telegram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#34d399]">
            <Send className="h-3.5 w-3.5" aria-hidden="true" /> {CONTACT.telegram.handle}
          </a>
        </div>
      </div>
    </aside>
  );
}
