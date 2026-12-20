import { createHash, timingSafeEqual } from "node:crypto";
import { platformList } from "@/lib/engine";

const digest = (v: string) => createHash("sha256").update(v).digest();

/** Real adult site names, for the admin only. Needs the ADMIN_KEY in the x-admin-key header. */
export async function GET(req: Request) {
  const key = process.env.ADMIN_KEY;
  const given = req.headers.get("x-admin-key") ?? "";
  if (!key || !given || !timingSafeEqual(digest(key), digest(given))) {
    return Response.json({ error: "Not allowed" }, { status: 403, headers: { "cache-control": "no-store" } });
  }
  const items = platformList().filter((p) => p.category === "adult");
  return Response.json({ items }, { headers: { "cache-control": "no-store", "x-robots-tag": "noindex" } });
}
