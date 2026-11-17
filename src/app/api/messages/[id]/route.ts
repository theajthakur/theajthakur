import { requireAdmin } from "@/lib/auth";
import { fail, ok } from "@/lib/api";
import { deleteMessage } from "@/lib/data/messages";

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(); if (denied) return denied;
  try { await deleteMessage((await params).id); return ok({ success: true }); }
  catch (e) { return fail(e); }
}
