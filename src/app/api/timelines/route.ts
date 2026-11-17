import { requireAdmin } from "@/lib/auth";
import { fail, ok, refreshSite } from "@/lib/api";
import { createTimeline, getAllTimelines } from "@/lib/data/timelines";

export async function GET() {
  return ok(await getAllTimelines());
}
export async function POST(req: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  try { const item = await createTimeline(await req.json()); refreshSite(); return ok(item, 201); }
  catch (e) { return fail(e); }
}
