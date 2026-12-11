---json
{
  "id": "how-dns-works",
  "module": "cn-basics",
  "title": "DNS qanday ishlaydi: domen nomidan IP manzilgacha",
  "summary": "Brauzerga sayt nomini yozganingizda kompyuter avval bu nomga mos IP manzilni topishi kerak. Bu vazifani DNS — internetning \"telefon kitobi\" bajaradi. Bu darsda DNS so'rovi qadamma-qadam qanday o'tishini, asosiy yozuv turlarini va keshlashni o'rganasiz.",
  "objectives": [
    "IP manzil va domen nomi farqini tushunish",
    "DNS so'rovi bosqichlarini (resolver, root, TLD, authoritative) tushuntirish",
    "A, AAAA, CNAME, MX yozuvlarini farqlash",
    "Kesh va TTL nima uchun kerakligini bilish"
  ],
  "tags": ["dns", "networks", "internet", "ip address"],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "Cloudflare Learning Center — What is DNS?", "url": "https://www.cloudflare.com/learning/dns/what-is-dns/" },
    { "title": "MDN — How the web works", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works" }
  ],
  "references": [
    { "title": "RFC 1034 — Domain Names: Concepts and Facilities", "url": "https://www.rfc-editor.org/rfc/rfc1034" },
    { "title": "Cloudflare — DNS record types", "url": "https://www.cloudflare.com/learning/dns/dns-records/" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "DNS ning asosiy vazifasi nima?", "options": ["Saytni shifrlash", "Domen nomini IP manzilga aylantirish", "Fayllarni saqlash", "Viruslarni aniqlash"], "correctIndex": 1, "explanation": "DNS domen nomlarini (masalan, example.com) IP manzillarga aylantiradi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "Domen uchun IPv4 manzilni qaysi DNS yozuvi saqlaydi?", "options": ["MX", "AAAA", "A", "CNAME"], "correctIndex": 2, "explanation": "A — IPv4, AAAA — IPv6, MX — pochta serveri, CNAME — boshqa nomga taxallus." },
      { "id": "q3", "type": "true_false", "prompt": "TTL DNS javobi keshda qancha vaqt saqlanishini belgilaydi.", "correctIndex": 0, "explanation": "TTL (Time To Live) — yozuv keshda necha soniya saqlanishi mumkinligini ko'rsatadi." },
      { "id": "q4", "type": "multiple_choice", "prompt": ".uz, .com, .org kabi qismlar uchun qaysi serverlar javobgar?", "options": ["Root serverlar", "TLD serverlar", "Brauzer", "Router"], "correctIndex": 1, "explanation": "TLD (Top-Level Domain) serverlari o'z zonasidagi domenlar uchun authoritative serverlarni ko'rsatadi." }
    ]
  }
}
---
## Ta'rif

- **IP manzil** — tarmoqdagi qurilmaning raqamli manzili. Masalan, IPv4: `93.184.215.14`, IPv6: `2606:2800:21f:cb07:6820:80da:af6b:8b2c`.
- **Domen nomi** — odamlar uchun qulay nom: `example.com`.
- **DNS (Domain Name System)** — domen nomlarini IP manzillarga aylantiruvchi taqsimlangan tizim.

DNS ni telefon kitobiga o'xshatish mumkin: siz "Aziz" deb qidirasiz, kitob sizga uning raqamini beradi.

## Domen nomining tuzilishi

`www.example.com.` o'ngdan chapga o'qiladi:

```text
   www   .   example   .   com   .
    │          │           │     └── root (ildiz, odatda yozilmaydi)
    │          │           └──────── TLD (Top-Level Domain)
    │          └──────────────────── ikkinchi darajali domen
    └─────────────────────────────── subdomen
```

## DNS so'rovi qadamma-qadam

Siz brauzerga `www.example.com` yozdingiz:

```text
 Brauzer/OS kesh ──(yo'q)──► Recursive resolver (masalan, provayder)
                                   │
                                   ├─1──► Root server:     ".com qayerda?"  → TLD serverlar ro'yxati
                                   ├─2──► .com TLD server: "example.com?"   → authoritative server
                                   └─3──► Authoritative:   "www.example.com?" → 93.184.215.14
                                   │
 Brauzer ◄──────── IP manzil ──────┘   (natija keshlanadi)
```

1. **Kesh tekshiriladi** — brauzer va operatsion tizim bu nomni yaqinda so'raganmi?
2. **Recursive resolver** (odatda internet provayderingiz yoki siz tanlagan DNS xizmati) so'rovni qabul qiladi.
3. Resolver **root server**dan `.com` zonasini kim boshqarishini so'raydi.
4. **TLD server** `example.com` uchun **authoritative** serverni ko'rsatadi.
5. **Authoritative server** yakuniy javobni — IP manzilni beradi.
6. Resolver javobni keshlab, brauzerga qaytaradi. Brauzer shu IP ga ulanib, sahifani so'raydi.

Bularning barchasi odatda soniyaning kichik bir qismida bajariladi.

## Asosiy DNS yozuvlari

| Yozuv | Vazifasi | Misol |
| --- | --- | --- |
| **A** | Nomni IPv4 manzilga bog'laydi | `example.com → 93.184.215.14` |
| **AAAA** | Nomni IPv6 manzilga bog'laydi | `example.com → 2606:2800:…` |
| **CNAME** | Boshqa nomga taxallus | `www.example.com → example.com` |
| **MX** | Domen uchun pochta serveri | `example.com → mail.example.com` |
| **TXT** | Matnli ma'lumot (masalan, domen egaligini tasdiqlash) | `"v=spf1 …"` |
| **NS** | Domen uchun authoritative serverlar | `example.com → ns1.provider.net` |

## Kesh va TTL

Har bir DNS javobida **TTL (Time To Live)** bor — yozuv keshda necha soniya saqlanishi mumkinligi. Kesh tufayli har safar butun zanjir bo'ylab so'rov yuborilmaydi va internet tezroq ishlaydi.

Shuning uchun sayt egasi IP manzilni o'zgartirsa, yangilanish hamma joyga darhol emas, eski TTL tugagach tarqaladi.

## Amaliy misol

Terminalda DNS so'rovini o'zingiz yuborishingiz mumkin:

```bash
nslookup example.com
# yoki (Linux/macOS)
dig example.com A
```

Javobda IP manzil va TTL ko'rinadi.

## Keng tarqalgan xatolar (tushunchalarda)

1. **"DNS saytni yuklaydi" deb o'ylash.** DNS faqat manzilni topadi; sahifani esa HTTP/HTTPS orqali veb-server beradi.
2. **Domen va hostingni chalkashtirish.** Domen — nom, hosting — sayt fayllari joylashgan server.
3. **O'zgarishlar darhol ko'rinadi deb kutish** — TTL va kesh sababli kechikish bo'ladi.

## Xulosa

DNS — domen nomlarini IP manzillarga aylantiradigan taqsimlangan tizim. So'rov kesh → recursive resolver → root → TLD → authoritative server zanjiri bo'ylab o'tadi. A, AAAA, CNAME, MX — eng ko'p uchraydigan yozuvlar, TTL esa javob qancha vaqt keshlanishini belgilaydi.

<!-- exercises -->
1. `nslookup` yoki `dig` bilan uchta turli saytning IP manzilini toping. Ularda IPv6 (AAAA) bormi?
2. Bitta domenning MX yozuvini toping: u qaysi pochta xizmatidan foydalanadi?
3. O'z so'zlaringiz bilan yozing: brauzerga manzil yozilgandan sahifa ochilgunicha nimalar sodir bo'ladi? (DNS, TCP ulanish, HTTPS so'rov)
4. Nima uchun DNS bitta markaziy server emas, taqsimlangan tizim sifatida qurilgan? 2–3 sabab keltiring.
