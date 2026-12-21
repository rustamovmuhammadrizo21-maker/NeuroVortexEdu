/** To'rtta akademiyaning asosiy ma'lumotlari (bosh sahifa va boshlang'ich kontent uchun) */
export const ACADEMIES = [
  {
    id: "english",
    title: "Ingliz tili akademiyasi",
    shortTitle: "Ingliz tili",
    icon: "Languages",
    color: "#3989E8",
    order: 1,
    description: "Ingliz tilini boshlang'ich darajadan yuqori darajagacha o'rganing va xalqaro imtihonlarga (IELTS, CEFR) tayyorlaning.",
    purpose:
      "Ingliz tilini A1 dan C2 gacha tizimli o'rgatish: grammatika, so'z boyligi, akademik ingliz tili hamda IELTS va CEFR imtihonlariga tayyorgarlik.",
  },
  {
    id: "global",
    title: "Xorijda o'qish akademiyasi",
    shortTitle: "Xorijda o'qish",
    icon: "Globe2",
    color: "#26A67A",
    order: 2,
    description: "Xorijda o'qish, universitetlarga hujjat topshirish, grantlar, SAT va Duolingo English Test haqida ishonchli ma'lumot.",
    purpose:
      "Xalqaro ta'lim tizimlari, universitetlarga qabul, stipendiyalar va standart testlarni tushunishga yordam berish, ayniqsa O'zbekistonlik o'quvchilar uchun.",
  },
  {
    id: "competitive-programming",
    title: "Dasturlash akademiyasi",
    shortTitle: "Dasturlash",
    icon: "Code2",
    color: "#7C5CE0",
    order: 3,
    description: "Dasturlash asoslari, algoritmlar, ma'lumotlar tuzilmalari va olimpiada masalalarini yechish san'ati. Python tilida.",
    purpose: "Algoritmik fikrlash, dasturlash, masala yechish va sport dasturlashni noldan o'rgatish.",
  },
  {
    id: "computer-science",
    title: "Kompyuter fanlari akademiyasi",
    shortTitle: "Kompyuter fanlari",
    icon: "Cpu",
    color: "#E08A2B",
    order: 4,
    description: "Kompyuter qanday ishlaydi, tarmoqlar, ma'lumotlar bazalari, sun'iy intellekt va kiberxavfsizlik asoslari.",
    purpose: "Kompyuter fanlarining fundamental va zamonaviy tushunchalariga tizimli kirish.",
  },
] as const;
