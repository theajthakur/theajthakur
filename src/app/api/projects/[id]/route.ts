import { requireAdmin } from "@/lib/auth";
import { fail, ok, refreshSite } from "@/lib/api";
import { deleteProject, getProject, updateProject } from "@/lib/data/projects";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const item = await getProject((await params).id);
  return item ? ok(item) : fail("Project not found.", 404);
}
export async function PUT(req: Request, { params }: Ctx) {
  const denied = await requireAdmin(); if (denied) return denied;
  try { const item = await updateProject((await params).id, await req.json()); refreshSite(); return ok(item); }
  catch (e) { return fail(e); }
}
export async function DELETE(_: Request, { params }: Ctx) {
  const denied = await requireAdmin(); if (denied) return denied;
  try { await deleteProject((await params).id); refreshSite(); return ok({ success: true }); }
  catch (e) { return fail(e); }
}
