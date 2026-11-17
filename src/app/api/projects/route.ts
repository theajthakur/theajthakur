import { requireAdmin } from "@/lib/auth";
import { fail, ok, refreshSite } from "@/lib/api";
import { createProject, getAllProjects } from "@/lib/data/projects";

export async function GET() {
  return ok(await getAllProjects());
}
export async function POST(req: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  try { const item = await createProject(await req.json()); refreshSite(); return ok(item, 201); }
  catch (e) { return fail(e); }
}
