# Firestore ma'lumotlar modeli

Barcha vaqtlar — `Date.now()` (millisekund). Ta'limiy kontentda `status`: `draft | review | published | archived`.

| Kolleksiya | ID | Asosiy maydonlar | Kim yozadi | Kim o'qiydi |
| --- | --- | --- | --- | --- |
| `users` | uid | email, displayName, role, isFounder, bio, createdAt, lastLoginAt, disabled, consentVersion, consentAt | server (yaratish, rol); egasi (displayName, bio) | egasi, admin |
| `academies` | slug | title, shortTitle, description, purpose, icon, color, order, status | server (admin) | published — hamma |
| `courses` | slug | academyId, title, description, thumbnailUrl, difficulty, objectives[], order, status | server | published — hamma |
| `modules` | slug | courseId, academyId, title, description, order, status | server | published — hamma |
| `lessons` | slug | moduleId, courseId, academyId, title, summary, objectives[], content (Markdown), exercises, video {url, videoId, embedUrl, thumbnailUrl, title}, resources[], references[], tags[], difficulty, estimatedMinutes, order, authorName, authorId?, lastReviewedAt, status | server (admin, muallif — faqat qoralama) | published — hamma; muallif — o'zinikini |
| `quizzes` | slug | title, lessonId?, courseId, academyId, passingScore, questions[] **(to'g'ri javobsiz)**, status | server | published — hamma |
| `quizKeys` | quizId | answers {qId: {correctIndex / acceptedAnswers, explanation}} | server | faqat admin |
| `quizAttempts` | auto | userId, quizId, quizTitle, lessonId, courseId, score, total, percent, passed, answers, createdAt | faqat server (baholash) | egasi, admin |
| `enrollments` | `{uid}_{courseId}` | userId, courseId, enrolledAt | egasi | egasi, admin |
| `lessonProgress` | `{uid}_{lessonId}` | userId, lessonId, courseId, completed, completedAt | egasi | egasi, admin |
| `resources` | slug | title, description, url, academyId, type, order, status | server | published — hamma |
| `announcements` | slug | title, body, pinned, publishedAt, order, status | server | published — hamma |
| `adminActivityLogs` | auto | actorUid, actorEmail, action, collection, docId, summary, at | faqat server | admin |

Bog'lanishlar: Akademiya → Kurs (`academyId`) → Modul (`courseId`) → Dars (`moduleId`); `courseId`/`academyId` darslarga server tomonidan avtomatik yoziladi (qidiruv va filtrlash uchun).

## Xavfsizlik tamoyillari
- Brauzerdan kontentga yozish **to'liq yopiq** — faqat Admin SDK (server API) yozadi; server har so'rovda token, rol va email tasdiqlanganini tekshiradi, ma'lumotni Zod bilan validatsiya qiladi.
- Test javoblari brauzerga yuborilmaydi; baholash serverda.
- Bo'sh darsni nashr qilib bo'lmaydi (server tekshiradi).
- Markdown xom HTML'siz render qilinadi (XSS himoyasi); xavfli havolalar filtrlanadi.
- Videolar `youtube-nocookie.com` orqali (yosh o'quvchilar maxfiyligi).
- Storage: faqat admin, faqat rasm, 5 MB gacha.

## Kelajak uchun tayyorgarlik
Hamjamiyat (`discussions`, `reports`), mentorlar, AI/RAG uchun: darslar teg, manba, muallif va tekshirilgan sana bilan tuzilgan — ularni keyinchalik vektor indeksga eksport qilish mumkin.
