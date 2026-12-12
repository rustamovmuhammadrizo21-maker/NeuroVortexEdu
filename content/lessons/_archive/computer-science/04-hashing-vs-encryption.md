---json
{
  "status": "draft",
  "id": "hashing-vs-encryption",
  "module": "cyb-crypto",
  "title": "Xeshlash va shifrlash: farqi nimada va qachon ishlatiladi",
  "summary": "Parollar qanday saqlanadi? Xabar qanday qilib faqat qabul qiluvchiga tushunarli bo'ladi? Bu darsda kiberxavfsizlikning ikki asosiy vositasi — shifrlash (encryption) va xeshlash (hashing) — o'rtasidagi farqni himoyaviy nuqtai nazardan o'rganasiz.",
  "objectives": [
    "Shifrlash va xeshlash farqini tushuntirish",
    "Simmetrik va asimmetrik shifrlashni farqlash",
    "Parollar nima uchun xeshlanishi va \"salt\" vazifasini bilish",
    "Har bir vositani to'g'ri vaziyatda tanlash"
  ],
  "tags": ["cybersecurity", "hashing", "encryption", "passwords", "cryptography"],
  "difficulty": "beginner",
  "minutes": 25,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "OWASP Password Storage Cheat Sheet", "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html" },
    { "title": "Cloudflare — What is encryption?", "url": "https://www.cloudflare.com/learning/ssl/what-is-encryption/" }
  ],
  "references": [
    { "title": "OWASP — Password Storage Cheat Sheet", "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html" },
    { "title": "NIST — Hash Functions (FIPS 180-4, SHA-2)", "url": "https://csrc.nist.gov/projects/hash-functions" },
    { "title": "Python Docs — hashlib", "url": "https://docs.python.org/3/library/hashlib.html" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "Xeshlashning asosiy xususiyati qaysi?", "options": ["Kalit bilan orqaga qaytariladi", "Bir tomonlama: xeshdan asl ma'lumotni tiklash amalda mumkin emas", "Faqat rasmlar uchun ishlaydi", "Natija uzunligi kirishga teng"], "correctIndex": 1, "explanation": "Kriptografik xesh funksiyasi bir tomonlama va natija uzunligi doimiy." },
      { "id": "q2", "type": "true_false", "prompt": "Foydalanuvchi parollarini serverda shifrlab (keyin ochish imkoni bilan) saqlash eng yaxshi amaliyot.", "correctIndex": 1, "explanation": "Parollar maxsus sekin xesh funksiyalari (Argon2, bcrypt, scrypt) va salt bilan xeshlanadi — ularni ochish kerak emas." },
      { "id": "q3", "type": "multiple_choice", "prompt": "Asimmetrik shifrlashda nechta kalit ishlatiladi?", "options": ["1", "2 (ochiq va yopiq)", "3", "Kalit ishlatilmaydi"], "correctIndex": 1, "explanation": "Ochiq kalit bilan shifrlanadi, faqat mos yopiq kalit bilan ochiladi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "\"Salt\" nima uchun kerak?", "options": ["Xeshni tezlashtirish uchun", "Bir xil parollar har xil xeshga ega bo'lishi va tayyor jadvallar bilan buzishni qiyinlashtirish uchun", "Parolni qisqartirish uchun", "Shifrlash kaliti sifatida"], "correctIndex": 1, "explanation": "Har bir foydalanuvchi uchun tasodifiy salt bir xil parollarning xeshlarini farqli qiladi." }
    ]
  }
}
---
> Bu dars **himoyaviy va qonuniy** maqsadlar uchun: o'z tizimlaringiz va ma'lumotlaringizni to'g'ri himoya qilishni o'rganish.

## Ta'rif

- **Shifrlash (encryption)** — ma'lumotni kalit yordamida o'qib bo'lmaydigan ko'rinishga keltirish. Mos kalit bilan **qaytadan ochish (decrypt) mumkin**. Maqsad — **maxfiylik**.
- **Xeshlash (hashing)** — istalgan uzunlikdagi ma'lumotdan **doimiy uzunlikdagi "barmoq izi"**ni hisoblash. **Orqaga qaytarib bo'lmaydi**. Maqsad — **yaxlitlikni tekshirish** va parollarni xavfsiz saqlash.

## Batafsil tushuntirish

### Shifrlash

```text
"Salom"  ──[kalit bilan shifrlash]──►  "x9#kQ2…"  ──[kalit bilan ochish]──►  "Salom"
```

**1. Simmetrik shifrlash** — shifrlash va ochish uchun **bitta kalit**. Tez, katta hajmdagi ma'lumot uchun qulay. Muammo: kalitni xavfsiz yetkazish. Misol: AES.

**2. Asimmetrik shifrlash** — **ikki kalit**: ochiq (public) va yopiq (private). Ochiq kalit bilan shifrlangan ma'lumotni faqat mos yopiq kalit ochadi. Misol: RSA, elliptik egri chiziqlarga asoslangan algoritmlar.

Amalda **HTTPS** ikkalasini birga ishlatadi: asimmetrik usul bilan xavfsiz tarzda umumiy kalit kelishiladi, so'ng ma'lumotlar tezkor simmetrik shifrlash bilan uzatiladi.

### Xeshlash

```text
"Salom"   ──SHA-256──►  64 ta hex belgidan iborat doimiy uzunlikdagi qator
"Salom!"  ──SHA-256──►  butunlay boshqa qator (bitta belgi o'zgarsa ham)
```

Yaxshi kriptografik xesh funksiyasining xususiyatlari:
1. **Deterministik** — bir xil kirish → har doim bir xil xesh.
2. **Bir tomonlama** — xeshdan asl ma'lumotni topish amalda mumkin emas.
3. **Ko'chki effekti** — kirishdagi kichik o'zgarish natijani butunlay o'zgartiradi.
4. **To'qnashuvlarga chidamlilik** — bir xil xeshga ega ikki xil kirishni topish amalda mumkin emas.

## Taqqoslash

| | Shifrlash | Xeshlash |
| --- | --- | --- |
| Orqaga qaytarish | Ha, kalit bilan | Yo'q |
| Kalit | Kerak | Kerak emas |
| Natija uzunligi | Ma'lumotga bog'liq | Doimiy |
| Asosiy maqsad | Maxfiylik | Yaxlitlik, parollarni saqlash |
| Misollar | AES, RSA | SHA-256; parollar uchun Argon2, bcrypt, scrypt |

## Amaliy misollar

### 1. Fayl yaxlitligini tekshirish

Dastur yuklab olganingizda sayt fayl xeshini e'lon qiladi. Siz yuklangan faylning xeshini hisoblab solishtirasiz — mos kelsa, fayl o'zgartirilmagan.

```python
import hashlib

with open("dastur.zip", "rb") as f:
    print(hashlib.sha256(f.read()).hexdigest())
```

### 2. Parollarni saqlash

Server parolni **hech qachon ochiq holda saqlamaydi**. Buning o'rniga:

1. Har bir foydalanuvchi uchun tasodifiy **salt** yaratiladi.
2. `parol + salt` maxsus **sekin** xesh funksiyasidan o'tkaziladi (OWASP tavsiyasi: Argon2id, scrypt yoki bcrypt).
3. Bazada faqat salt va xesh saqlanadi.
4. Kirishda kiritilgan parol shu tarzda xeshlanib, saqlangan xesh bilan solishtiriladi.

Nega **sekin** funksiya? Hujumchi bazani o'g'irlasa ham, har bir parolni taxmin qilish juda ko'p vaqt talab qilsin. SHA-256 kabi tez funksiyalar parollar uchun mos emas.

## Keng tarqalgan xatolar

1. **"Xeshlash — shifrlashning bir turi" deb o'ylash.** Xeshni ochib bo'lmaydi.
2. **Parollarni tez xesh funksiyasi (MD5, SHA-1, oddiy SHA-256) bilan saltsiz saqlash.**
3. **O'zingiz kriptografik algoritm ixtiro qilish.** Doim sinovdan o'tgan kutubxonalardan foydalaning.
4. **Shifrlash kalitini shifrlangan ma'lumot yonida saqlash.**

## Xulosa

Shifrlash — maxfiylik uchun va kalit bilan qaytariladi; xeshlash — yaxlitlik va parollar uchun, qaytarilmaydi. Parollar maxsus sekin xesh funksiyalari va salt bilan saqlanadi. Kriptografiyada har doim tekshirilgan standart va kutubxonalarga tayaning.

<!-- exercises -->
1. Python'da `hashlib.sha256` yordamida "NeuroVortex" va "neurovortex" so'zlarining xeshlarini hisoblang. Natijalar qanchalik farq qiladi?
2. Quyidagi vaziyatlarning har biri uchun shifrlash yoki xeshlashdan qaysi biri kerakligini va nima uchunligini yozing: (a) parol saqlash, (b) maxfiy xat yuborish, (c) yuklab olingan faylni tekshirish, (d) noutbuk diskini himoyalash.
3. OWASP Password Storage Cheat Sheet'ni o'qing va parollarni saqlash bo'yicha 3 ta asosiy tavsiyani o'z so'zlaringiz bilan yozing.
