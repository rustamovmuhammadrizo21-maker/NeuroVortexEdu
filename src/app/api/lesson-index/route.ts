import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ID = /^[a-z0-9][a-z0-9-]{1,80}$/;

/**
 * Mehmonlar uchun darslar ro'yxati: faqat sarlavha, qisqa tavsif va tartib.
 * Dars matni, mashqlar va manbalar qaytarilmaydi: ular faqat tizimga kirganlarga ochiq.
 */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  let q: FirebaseFirestore.Query = adminDb().collection("lessons").where("status", "==", "published");
  for (const key of ["courseId", "moduleId", "id"] as const) {
    const v = params.get(key);
    if (v === null) continue;
    if (!ID.test(v)) return NextResponse.json({ error: "Noto'g'ri so'rov" }, { status: 400 });
    if (key === "id") {
      const snap = await adminDb().collection("lessons").doc(v).get();
      const d = snap.data();
      const lessons = snap.exists && d?.status === "published" ? [strip(snap.id, d)] : [];
      return NextResponse.json({ lessons }, { headers: CACHE });
    }
    q = q.where(key, "==", v);
  }
  try {
    const snap = await q.get();
    const lessons = snap.docs.map((d) => strip(d.id, d.data())).sort((a, b) => a.order - b.order);
    return NextResponse.json({ lessons }, { headers: CACHE });
  } catch (e) {
    console.error("lesson-index", e);
    return NextResponse.json({ error: "Darslar ro'yxatini yuklab bo'lmadi" }, { status: 500 });
  }
}

const CACHE = { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600" };

function strip(id: string, d: FirebaseFirestore.DocumentData) {
  return {
    id,
    moduleId: d.moduleId,
    courseId: d.courseId,
    academyId: d.academyId,
    title: d.title,
    summary: d.summary ?? "",
    objectives: d.objectives ?? [],
    content: "",
    exercises: "",
    video: d.video ?? null,
    resources: [],
    references: [],
    tags: d.tags ?? [],
    difficulty: d.difficulty,
    estimatedMinutes: d.estimatedMinutes ?? 0,
    order: d.order ?? 0,
    status: d.status,
    authorName: d.authorName ?? "",
    lastReviewedAt: d.lastReviewedAt,
  };
}
