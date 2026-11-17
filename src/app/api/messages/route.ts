import { requireAdmin } from "@/lib/auth";
import { ok } from "@/lib/api";
import { getAllMessages } from "@/lib/data/messages";

// Was public on the old site. Contact submissions are private.
export async function GET() {
  const denied = await requireAdmin(); if (denied) return denied;
  return ok(await getAllMessages());
}
