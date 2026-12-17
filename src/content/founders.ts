/**
 * Platforma asoschilari.
 * - Rasm qo'shish uchun public/founders/ ga fayl joylab, photo maydonini to'ldiring.
 * - url — shaxsiy sayt yoki portfolio (ism, avatar va "Portfolio" tugmasi shu havolaga olib boradi).
 */
export type Founder = { name: string; role: string; initials: string; photo?: string; url?: string };

export const FOUNDERS: Founder[] = [
  {
    name: "Muhammadrizo Rustamov",
    role: "Asoschi · Co-founder",
    initials: "MR",
    photo: "/founders/muhammadrizo-rustamov.jpg",
    url: "https://mukhammadrizos-portfolio.web.app",
  },
  {
    name: "Abdulloh Narmaxamadov",
    role: "Asoschi · Co-founder",
    initials: "AN",
    photo: "/founders/abdulloh-narmaxamadov.jpg",
    url: "https://abdullohnarmakhamadov.github.io/my-portfolio/",
  },
];
