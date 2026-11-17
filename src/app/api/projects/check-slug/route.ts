import { requireAdmin } from "@/lib/auth";
import { fail, ok } from "@/lib/api";
import { isProjectSlugFree } from "@/lib/data/projects";

export async function GET(req: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  const sp = new URL(req.url).searchParams;
  const slug = sp.get("slug");
  if (!slug) return fail("Slug is required.");
  return ok({ isUnique: await isProjectSlugFree(slug, sp.get("excludeId") || undefined) });
}
