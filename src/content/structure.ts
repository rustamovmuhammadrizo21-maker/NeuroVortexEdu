/**
 * Kurslar va modullar tuzilmasi (promptdagi o'quv dasturi asosida).
 * Darsi bor kurs/modullar nashr etiladi; qolganlari asoschilar to'ldirishi uchun qoralama bo'lib turadi —
 * shu tariqa o'quvchilarga bo'sh kurs kartochkalari ko'rsatilmaydi.
 */
import type { Difficulty } from "@/lib/types";

export interface SeedModule {
  id: string;
  title: string;
  description: string;
}
export interface SeedCourse {
  id: string;
  academyId: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  objectives: string[];
  modules: SeedModule[];
}

const m = (id: string, title: string, topics: string[]): SeedModule => ({ id, title, description: topics.join(", ") });

export const COURSES: SeedCourse[] = [
  // ================= ENGLISH =================
  {
    id: "general-english",
    academyId: "english",
    title: "General English",
    description: "Ingliz tili grammatikasining asosiy qoidalari: talaffuzdan murakkab gap tuzilishigacha.",
    difficulty: "beginner",
    objectives: ["Asosiy zamonlarni to'g'ri qo'llash", "Artikl va determinerlarni to'g'ri ishlatish", "Murakkab gaplar tuzish"],
    modules: [
      m("ge-foundations", "Asoslar: alifbo, talaffuz va so'z turkumlari", ["English Alphabet and Pronunciation", "Parts of Speech", "Nouns and Pronouns", "Articles", "Determiners", "Adjectives and Adverbs"]),
      m("ge-tenses", "Fe'l zamonlari va modal fe'llar", ["Verb Tenses", "Modal Verbs"]),
      m("ge-advanced-grammar", "Murakkab grammatika", ["Passive Voice", "Reported Speech", "Conditionals", "Relative Clauses", "Inversion", "Sentence Structure"]),
    ],
  },
  {
    id: "vocabulary-development",
    academyId: "english",
    title: "Vocabulary Development",
    description: "So'z boyligini tizimli kengaytirish: sinonimlar, kollokatsiyalar, phrasal verb va idiomalar.",
    difficulty: "intermediate",
    objectives: ["So'zlarni kontekstda o'rganish", "Kollokatsiya va phrasal verblarni qo'llash", "Akademik so'z boyligini oshirish"],
    modules: [
      m("vd-word-relations", "So'zlar orasidagi bog'lanishlar", ["Synonyms and Antonyms", "Collocations", "Phrasal Verbs", "Idioms"]),
      m("vd-strategies", "So'z yasalishi va o'rganish strategiyalari", ["Word Formation", "Academic Vocabulary", "Contextual Vocabulary Learning", "Active and Passive Vocabulary"]),
    ],
  },
  {
    id: "ielts-preparation",
    academyId: "english",
    title: "IELTS Preparation",
    description: "IELTS Academic va General Training: imtihon tuzilishi, baholash mezonlari va strategiyalar. Natija kafolatlanmaydi — muntazam mashq hal qiladi.",
    difficulty: "intermediate",
    objectives: ["IELTS tuzilishini tushunish", "Har bir bo'lim qanday baholanishini bilish", "Samarali tayyorgarlik rejasini tuzish"],
    modules: [
      m("ielts-overview", "IELTS bilan tanishuv va baholash", ["IELTS Academic and General Training", "IELTS Band Descriptors", "Exam Strategies"]),
      m("ielts-listening-reading", "Listening va Reading", ["Listening", "Reading"]),
      m("ielts-writing", "Writing Task 1 va Task 2", ["Writing Task 1", "Writing Task 2"]),
      m("ielts-speaking", "Speaking 1–3 qismlar", ["Speaking Part 1", "Speaking Part 2", "Speaking Part 3"]),
      m("ielts-practice", "Amaliy testlar", ["Practice Tests"]),
    ],
  },
  {
    id: "cefr-preparation",
    academyId: "english",
    title: "CEFR Preparation",
    description: "A1 dan C2 gacha bo'lgan Umumevropa til darajalari, ularni baholash mezonlari va o'rganish strategiyalari.",
    difficulty: "beginner",
    objectives: ["CEFR darajalarini farqlash", "O'z darajangizni aniqlash", "Keyingi darajaga reja tuzish"],
    modules: [
      m("cefr-levels", "CEFR darajalari", ["A1", "A2", "B1", "B2", "C1", "C2", "Assessment criteria"]),
      m("cefr-skills", "To'rt ko'nikma va strategiyalar", ["Reading", "Listening", "Writing", "Speaking", "Learning strategies"]),
    ],
  },
  {
    id: "academic-english",
    academyId: "english",
    title: "Academic English",
    description: "Universitet uchun ingliz tili: akademik yozuv, tanqidiy o'qish, parafraz va tadqiqot ko'nikmalari.",
    difficulty: "advanced",
    objectives: ["Rasmiy va norasmiy uslubni farqlash", "To'g'ri parafraz qilish", "Akademik matn yozish"],
    modules: [m("ae-writing", "Akademik yozuv va uslub", ["Academic Writing", "Formal and Informal English", "Paraphrasing", "Academic Vocabulary"]), m("ae-reading-research", "Tanqidiy o'qish va tadqiqot", ["Critical Reading", "Research Skills"])],
  },

  // ================= GLOBAL =================
  {
    id: "sat-preparation",
    academyId: "global",
    title: "SAT Preparation",
    description: "Digital SAT: tuzilishi, Reading and Writing, Math bo'limlari, ballar tizimi va amaliy savollar.",
    difficulty: "intermediate",
    objectives: ["Digital SAT tuzilishini tushunish", "Adaptiv modullar qanday ishlashini bilish", "Tayyorgarlik rejasini tuzish"],
    modules: [
      m("sat-intro", "SAT bilan tanishuv", ["What is SAT?", "Digital SAT", "SAT Scoring"]),
      m("sat-rw", "Reading and Writing", ["Reading and Writing"]),
      m("sat-math", "Math", ["Math", "Algebra", "Advanced Math", "Problem Solving and Data Analysis", "Geometry and Trigonometry"]),
      m("sat-practice", "Amaliy savollar", ["Practice Questions"]),
    ],
  },
  {
    id: "duolingo-english-test",
    academyId: "global",
    title: "Duolingo English Test",
    description: "DET imtihoni tuzilishi, adaptiv testlash, savol turlari, ballar va universitetlar tomonidan qabul qilinishi.",
    difficulty: "intermediate",
    objectives: ["DET formatini tushunish", "Savol turlariga tayyorlanish"],
    modules: [m("det-format", "Imtihon tuzilishi va ballar", ["Exam Structure", "Adaptive Testing", "Question Types", "Scoring"]), m("det-strategy", "Qabul va tayyorgarlik", ["University Acceptance", "Preparation Strategies"])],
  },
  {
    id: "studying-abroad",
    academyId: "global",
    title: "Studying Abroad",
    description: "Xorijda o'qish: davlat va universitet tanlash, reytinglar, xarajatlar, talablar va muddatlar.",
    difficulty: "beginner",
    objectives: ["Davlat va universitetni asosli tanlash", "Xarajatlarni rejalashtirish", "Talab va muddatlarni kuzatish"],
    modules: [
      m("sa-choosing", "Davlat va universitet tanlash", ["Choosing a Country", "Choosing a University", "University Rankings", "University Research"]),
      m("sa-costs", "Xarajatlar", ["Tuition Fees", "Living Costs"]),
      m("sa-requirements", "Talablar va muddatlar", ["Academic Requirements", "Language Requirements", "Application Deadlines"]),
    ],
  },
  {
    id: "international-education-systems",
    academyId: "global",
    title: "International Education Systems",
    description: "11 va 12 yillik ta'lim tizimlari, ekvivalentlik, Foundation yili va O'zbekistonlik abituriyentlar uchun yo'llar.",
    difficulty: "beginner",
    objectives: ["11 va 12 yillik tizimlar farqini tushunish", "Foundation yo'llarini bilish", "Rasmiy talablarni tekshirishni o'rganish"],
    modules: [
      m("ies-systems", "Ta'lim tizimlari va ekvivalentlik", ["Secondary Education", "11-Year Education Systems", "12-Year Education Systems", "High School Diplomas", "Academic Transcripts", "Educational Equivalency"]),
      m("ies-pathways", "Qabul yo'llari", ["Undergraduate Admissions", "Foundation Year", "International Foundation Programme", "Diploma Pathways", "University Transfer"]),
      m("ies-uz-examples", "O'zbekistondagi xalqaro universitetlar misolida", ["University of Westminster in Tashkent", "Tashkent International University of Education"]),
    ],
  },
  {
    id: "university-applications",
    academyId: "global",
    title: "University Applications",
    description: "Common App, personal statement, esselar, tavsiyanomalar, ekstrakurikulyar faoliyat va ariza jadvali.",
    difficulty: "intermediate",
    objectives: ["Ariza paketini tayyorlash", "Kuchli personal statement yozish", "Muddatlarni boshqarish"],
    modules: [
      m("ua-documents", "Hujjatlar", ["Common Application", "Academic Transcripts", "Recommendation Letters", "CV and Resume", "Financial Documents"]),
      m("ua-essays", "Esselar va faoliyat", ["Personal Statement", "Supplemental Essays", "Extracurricular Activities"]),
      m("ua-process", "Jarayon", ["Application Timeline", "Admission Decisions"]),
    ],
  },
  {
    id: "scholarships-financial-aid",
    academyId: "global",
    title: "Scholarships and Financial Aid",
    description: "Grant turlari, moliyaviy yordam paketlari va eng muhimi — o'qish to'lovi bilan umumiy xarajat farqi.",
    difficulty: "beginner",
    objectives: ["Grant turlarini farqlash", "Tuition va Cost of Attendance farqini tushunish", "Moliyaviy yordam paketini tahlil qilish"],
    modules: [
      m("sfa-basics", "Grantlar asoslari", ["Merit-Based Scholarships", "Need-Based Financial Aid", "Full Tuition Scholarships", "Full-Ride Scholarships"]),
      m("sfa-sources", "Grant manbalari va paketlar", ["Government Scholarships", "University Scholarships", "External Scholarships", "Financial Aid Packages"]),
    ],
  },
  {
    id: "el-yurt-umidi",
    academyId: "global",
    title: "El-yurt Umidi Scholarship Foundation",
    description: "El-yurt umidi jamg'armasi: maqsadi, stipendiya tanlovlari va tayyorgarlik. Joriy talablar har doim eyuf.uz da tekshiriladi.",
    difficulty: "beginner",
    objectives: ["Jamg'arma faoliyatini tushunish", "Rasmiy e'lonlarni to'g'ri o'qish", "Tanlovga tayyorgarlik rejasini tuzish"],
    modules: [
      m("eyuf-about", "Jamg'arma haqida", ["What is El-yurt Umidi?", "Mission and objectives", "Scholarship competitions", "Official announcements"]),
      m("eyuf-process", "Tanlov jarayoni", ["Eligible education levels", "Application procedures", "Selection stages", "Required documents", "Language requirements", "Tests and interviews", "Funding", "Obligations"]),
      m("eyuf-prepare", "How to Prepare for El-yurt Umidi", ["Academic preparation", "English language development", "University research", "Personal motivation", "Interview preparation", "Study plan"]),
    ],
  },

  // ================= COMPETITIVE PROGRAMMING =================
  {
    id: "programming-fundamentals",
    academyId: "competitive-programming",
    title: "Programming Fundamentals",
    description: "Dasturlashga noldan kirish: Python va C++ da o'zgaruvchilar, shartlar, sikllar, funksiyalar, massiv va satrlar.",
    difficulty: "beginner",
    objectives: ["Python va C++ da oddiy dastur yozish", "Shart va sikllardan foydalanish", "Funksiyalar bilan ishlash"],
    modules: [
      m("pf-intro", "Dasturlashga kirish", ["What is Programming?", "Programming Languages", "Python", "C++"]),
      m("pf-basics", "Asosiy tushunchalar", ["Variables", "Data Types", "Input and Output", "Conditions", "Loops"]),
      m("pf-structures", "Funksiyalar, massivlar va satrlar", ["Functions", "Arrays", "Strings"]),
    ],
  },
  {
    id: "algorithmic-thinking",
    academyId: "competitive-programming",
    title: "Algorithmic Thinking",
    description: "Algoritm nima, masalani tahlil qilish, psevdokod, brute force va optimallashtirish.",
    difficulty: "beginner",
    objectives: ["Masalani bosqichlarga ajratish", "Psevdokod yozish", "Brute force yechimni optimallashtirish"],
    modules: [m("at-basics", "Algoritm asoslari", ["What is an Algorithm?", "Algorithm Characteristics", "Problem Analysis", "Pseudocode", "Flowcharts"]), m("at-approaches", "Yondashuvlar", ["Brute Force", "Optimization", "Greedy Thinking"])],
  },
  {
    id: "complexity-analysis",
    academyId: "competitive-programming",
    title: "Complexity Analysis",
    description: "Vaqt va xotira murakkabligi, Big O notatsiyasi va algoritmlarni solishtirish.",
    difficulty: "beginner",
    objectives: ["Big O ni aniqlash", "Algoritmlarni samaradorlik bo'yicha solishtirish"],
    modules: [m("ca-bigo", "Big O notatsiyasi", ["Time Complexity", "Space Complexity", "Big O Notation", "O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)", "Algorithm Comparison"])],
  },
  {
    id: "data-structures",
    academyId: "competitive-programming",
    title: "Data Structures",
    description: "Massivdan grafgacha: har bir tuzilmaning ishlash prinsipi, amallari, murakkabligi, Python va C++ misollari.",
    difficulty: "intermediate",
    objectives: ["Mos ma'lumotlar tuzilmasini tanlash", "Asosiy amallar murakkabligini bilish"],
    modules: [
      m("ds-linear", "Chiziqli tuzilmalar", ["Arrays", "Strings", "Linked Lists", "Stacks", "Queues"]),
      m("ds-hashing", "To'plamlar va xesh-jadvallar", ["Sets", "Maps", "Hash Tables"]),
      m("ds-trees-graphs", "Daraxtlar, uyumlar va graflar", ["Trees", "Binary Search Trees", "Heaps", "Graphs"]),
    ],
  },
  {
    id: "searching-sorting",
    academyId: "competitive-programming",
    title: "Searching and Sorting",
    description: "Chiziqli va ikkilik qidiruv, asosiy saralash algoritmlari va ularning murakkabligi.",
    difficulty: "beginner",
    objectives: ["Binary search ni to'g'ri yozish", "Saralash algoritmlarini solishtirish"],
    modules: [m("ss-search", "Qidiruv", ["Linear Search", "Binary Search"]), m("ss-sort", "Saralash", ["Bubble Sort", "Selection Sort", "Insertion Sort", "Merge Sort", "Quick Sort", "Sorting Complexity"])],
  },
  {
    id: "problem-solving-techniques",
    academyId: "competitive-programming",
    title: "Problem-Solving Techniques",
    description: "Two pointers, sliding window, prefix sum, rekursiya, greedy, divide and conquer va dinamik dasturlash.",
    difficulty: "intermediate",
    objectives: ["Mos texnikani tanish", "Dinamik dasturlash holat va o'tishlarini aniqlash"],
    modules: [
      m("pst-arrays", "Massiv texnikalari", ["Two Pointers", "Sliding Window", "Prefix Sum", "Difference Arrays"]),
      m("pst-recursion", "Rekursiya va strategiyalar", ["Recursion", "Backtracking", "Greedy Algorithms", "Divide and Conquer"]),
      m("pst-dp", "Dinamik dasturlash", ["Overlapping Subproblems", "Optimal Substructure", "Memoization", "Tabulation", "DP States", "State Transitions"]),
    ],
  },
  {
    id: "graph-algorithms",
    academyId: "competitive-programming",
    title: "Graph Algorithms",
    description: "Graflar nazariyasi, tasvirlash usullari, BFS, DFS, Dijkstra va minimal qamrovchi daraxt.",
    difficulty: "advanced",
    objectives: ["Grafni xotirada tasvirlash", "BFS/DFS ni qo'llash", "Eng qisqa yo'lni topish"],
    modules: [m("ga-basics", "Graf asoslari", ["Graph Theory", "Vertices and Edges", "Directed Graphs", "Undirected Graphs", "Weighted Graphs", "Graph Representation"]), m("ga-traversal", "Aylanib chiqish va yo'llar", ["BFS", "DFS", "Dijkstra", "Shortest Paths", "Minimum Spanning Trees"])],
  },
  {
    id: "number-theory",
    academyId: "competitive-programming",
    title: "Number Theory",
    description: "Bo'linish, tub sonlar, Eratosfen elagi, EKUB/EKUK, modulli arifmetika va kombinatorika.",
    difficulty: "intermediate",
    objectives: ["Tub sonlarni samarali topish", "Modulli arifmetikani qo'llash"],
    modules: [m("nt-primes", "Bo'linish va tub sonlar", ["Divisibility", "Prime Numbers", "Sieve of Eratosthenes", "GCD", "LCM", "Euclidean Algorithm"]), m("nt-modular", "Modulli arifmetika va kombinatorika", ["Modular Arithmetic", "Fast Exponentiation", "Combinatorics"])],
  },
  {
    id: "cp-ecosystem",
    academyId: "competitive-programming",
    title: "Competitive Programming Ecosystem",
    description: "Codeforces, AtCoder, LeetCode, ICPC va IOI: platformalar, musobaqa formatlari, reytinglar va o'rganish yo'l xaritasi.",
    difficulty: "beginner",
    objectives: ["Platformalarni tanlash", "Reyting tizimlarini tushunish", "Shaxsiy yo'l xaritasini tuzish"],
    modules: [m("cpe-platforms", "Platformalar va musobaqalar", ["Codeforces", "AtCoder", "LeetCode", "ICPC", "IOI", "Online Judges", "Contest Formats"]), m("cpe-growth", "O'sish strategiyasi", ["Problem Difficulty", "Editorials", "Rating Systems"])],
  },

  // ================= COMPUTER SCIENCE =================
  {
    id: "cs-fundamentals",
    academyId: "computer-science",
    title: "Computer Science Fundamentals",
    description: "Kompyuter qanday ishlaydi: apparat, dasturiy ta'minot, CPU, RAM, xotira, operatsion tizim va ikkilik sanoq.",
    difficulty: "beginner",
    objectives: ["Kompyuter qismlarini tushunish", "Ikkilik sanoq sistemasida hisoblash"],
    modules: [m("csf-hardware", "Apparat va dasturiy ta'minot", ["What is Computer Science?", "Hardware", "Software", "CPU", "RAM", "Storage", "Operating Systems"]), m("csf-data", "Ma'lumotlarning tasvirlanishi", ["Binary Number System", "Data Representation"])],
  },
  {
    id: "math-for-cs",
    academyId: "computer-science",
    title: "Mathematics for Computer Science",
    description: "Diskret matematika, mantiq, to'plamlar, kombinatorika, ehtimollik, statistika va chiziqli algebra.",
    difficulty: "intermediate",
    objectives: ["Mantiqiy fikrlash", "Kombinatorika va ehtimollik masalalarini yechish"],
    modules: [m("mcs-discrete", "Diskret matematika", ["Discrete Mathematics", "Logic", "Set Theory", "Functions and Relations", "Combinatorics"]), m("mcs-continuous", "Ehtimollik va chiziqli algebra", ["Probability", "Statistics", "Linear Algebra"])],
  },
  {
    id: "database-systems",
    academyId: "computer-science",
    title: "Database Systems",
    description: "Relyatsion ma'lumotlar bazalari, SQL, kalitlar, bog'lanishlar va normalizatsiya.",
    difficulty: "beginner",
    objectives: ["SQL so'rovlarini yozish", "Jadvallar orasidagi bog'lanishni loyihalash"],
    modules: [m("db-sql", "SQL asoslari", ["Databases", "SQL", "Tables"]), m("db-design", "Ma'lumotlar bazasini loyihalash", ["Primary Keys", "Foreign Keys", "Relationships", "Normalization", "Relational Databases"])],
  },
  {
    id: "computer-networks",
    academyId: "computer-science",
    title: "Computer Networks",
    description: "Internet qanday ishlaydi: IP manzillar, DNS, HTTP/HTTPS, TCP/UDP va mijoz-server arxitekturasi.",
    difficulty: "beginner",
    objectives: ["Brauzerda sayt ochilish jarayonini tushuntirish", "Protokollarni farqlash"],
    modules: [m("cn-basics", "Tarmoq asoslari", ["Network Fundamentals", "IP Addresses", "DNS", "Client-Server Architecture", "Internet Fundamentals"]), m("cn-protocols", "Protokollar", ["HTTP", "HTTPS", "TCP", "UDP"])],
  },
  {
    id: "artificial-intelligence",
    academyId: "computer-science",
    title: "Artificial Intelligence",
    description: "Sun'iy intellekt, mashinali o'qitish turlari, neyron tarmoqlar, NLP va katta til modellari.",
    difficulty: "intermediate",
    objectives: ["SI turlarini farqlash", "Neyron tarmoq g'oyasini tushunish"],
    modules: [m("ai-intro", "SI va mashinali o'qitish", ["Artificial Intelligence", "Machine Learning", "Supervised Learning", "Unsupervised Learning", "Reinforcement Learning"]), m("ai-deep", "Chuqur o'qitish va til modellari", ["Neural Networks", "Deep Learning", "Natural Language Processing", "Large Language Models"])],
  },
  {
    id: "cybersecurity-fundamentals",
    academyId: "computer-science",
    title: "Cybersecurity Fundamentals",
    description: "Himoyaviy va qonuniy kiberxavfsizlik: CIA triadasi, autentifikatsiya, shifrlash, xeshlash va ijtimoiy muhandislik.",
    difficulty: "beginner",
    objectives: ["Asosiy xavfsizlik tamoyillarini tushunish", "Shifrlash va xeshlashni farqlash", "O'zingizni ijtimoiy muhandislikdan himoya qilish"],
    modules: [m("cyb-principles", "Asosiy tamoyillar", ["Cybersecurity", "Confidentiality, Integrity, Availability", "Authentication", "Authorization"]), m("cyb-crypto", "Kriptografiya asoslari", ["Encryption", "Hashing"]), m("cyb-defense", "Himoya", ["Network Security", "Social Engineering", "Ethical Hacking"])],
  },
  {
    id: "machine-learning",
    academyId: "computer-science",
    title: "Machine Learning",
    description: "Dataset, belgilar va yorliqlar, o'qitish/validatsiya/test, modellar, overfitting va underfitting.",
    difficulty: "intermediate",
    objectives: ["ML ish jarayonini tushunish", "Overfitting ni aniqlash va oldini olish"],
    modules: [m("ml-data", "Ma'lumotlar", ["Dataset", "Features", "Labels"]), m("ml-training", "O'qitish va baholash", ["Training", "Validation", "Testing", "Models", "Predictions", "Overfitting", "Underfitting"])],
  },
];
