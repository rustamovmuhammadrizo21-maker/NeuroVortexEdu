import { founderEmails } from "@/lib/firebase/admin";
import { errorResponse, requireRole } from "@/lib/server/auth";

export const runtime = "nodejs";

function mask(email: string) {
  const [u, d] = email.split("@");
  return `${u.slice(0, 2)}***@${d}`;
}

export async function GET(req: Request) {
  try {
    await requireRole(req, ["admin"]);
    const f = founderEmails();
    return Response.json({
      founders: f.map(mask),
      foundersConfigured: f.length === 2,
      serviceAccount: true,
      nodeEnv: process.env.NODE_ENV,
    });
  } catch (e) {
    return errorResponse(e);
  }
}
