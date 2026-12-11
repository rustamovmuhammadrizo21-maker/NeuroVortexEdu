import "server-only";
import type { DecodedIdToken } from "firebase-admin/auth";
import { adminDb } from "@/lib/firebase/admin";

export async function audit(
  actor: DecodedIdToken,
  action: string,
  collection: string,
  docId: string,
  summary: string,
) {
  await adminDb()
    .collection("adminActivityLogs")
    .add({
      actorUid: actor.uid,
      actorEmail: actor.email ?? "",
      action,
      collection,
      docId,
      summary: summary.slice(0, 300),
      at: Date.now(),
    });
}
