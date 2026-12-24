/** To'rtta akademiyaning asosiy ma'lumotlari (bosh sahifa va boshlang'ich kontent uchun) */
export const ACADEMIES = [
  {
    id: "english",
    title: "Ingliz tili akademiyasi",
    shortTitle: "Ingliz tili",
    icon: "Languages",
    color: "#3989E8",
    order: 1,
    description: "Ingliz tilini alifbodan boshlab o'rganing: salomlashish, olmoshlar, \"to be\" va birinchi zamon.",
    purpose:
      "Ingliz tilini noldan o'rganayotganlar uchun. Hozir A1 darajadagi darslar ochiq, keyingi mavzular qo'shib boriladi.",
  },
  {
    id: "global",
    title: "Xorijda o'qish akademiyasi",
    shortTitle: "Xorijda o'qish",
    icon: "Globe2",
    color: "#26A67A",
    order: 2,
    description: "Xorijda o'qish nima, universitetga hujjat topshirish, til sertifikatlari va grantlar haqida sodda tushuntirish.",
    purpose:
      "Xorijda o'qimoqchi bo'lgan maktab o'quvchilari uchun: hujjat topshirish, til sertifikatlari, grantlar va rasmiy ma'lumotni tekshirish.",
  },
  {
    id: "competitive-programming",
    title: "Dasturlash akademiyasi",
    shortTitle: "Dasturlash",
    icon: "Code2",
    color: "#7C5CE0",
    order: 3,
    description: "Python tilida dasturlash asoslari: birinchi dasturdan sikllar, ro'yxatlar va algoritm tushunchasigacha.",
    purpose: "Hech qachon kod yozmaganlar uchun. Python'da birinchi dasturdan boshlab, masala yechishgacha boramiz.",
  },
  {
    id: "computer-science",
    title: "Kompyuter fanlari akademiyasi",
    shortTitle: "Kompyuter fanlari",
    icon: "Cpu",
    color: "#E08A2B",
    order: 4,
    description: "Kompyuter qanday ishlaydi: qurilmalar, xotira, operatsion tizim, bit va bayt, internet.",
    purpose: "Har kuni ishlatadigan kompyuter va internet ichida nima borligini oddiy misollar bilan tushuntiramiz.",
  },
] as const;
