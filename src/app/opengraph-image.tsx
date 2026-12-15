import { ogImage, OG_SIZE } from "@/lib/og";

export const alt = "NeuroVortex Edu — o'zbek tilidagi bepul ta'lim platformasi";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Bepul ta'lim platformasi",
    title: "Dasturlash, ingliz tili va xorijda o'qish — noldan, o'zbek tilida",
    subtitle: "Sodda darslar, ishlaydigan misollar va qisqa testlar.",
  });
}
