import { requireAdmin } from "@/lib/auth";
import { fail, ok, refreshSite } from "@/lib/api";
import { deletePost, getPost, updatePost } from "@/lib/data/posts";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const item = await getPost((await params).id);
  return item ? ok(item) : fail("Post not found.", 404);
}
export async function PUT(req: Request, { params }: Ctx) {
  const denied = await requireAdmin(); if (denied) return denied;
  try { const item = await updatePost((await params).id, await req.json()); refreshSite(); return ok(item); }
  catch (e) { return fail(e); }
}
export async function DELETE(_: Request, { params }: Ctx) {
  const denied = await requireAdmin(); if (denied) return denied;
  try { await deletePost((await params).id); refreshSite(); return ok({ success: true }); }
  catch (e) { return fail(e); }
}
