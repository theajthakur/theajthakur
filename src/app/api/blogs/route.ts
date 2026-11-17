import { requireAdmin } from "@/lib/auth";
import { fail, ok, refreshSite } from "@/lib/api";
import { createPost, getAllPosts } from "@/lib/data/posts";

export async function GET(req: Request) {
  const posts = await getAllPosts();
  const full = new URL(req.url).searchParams.get("full") === "true";
  return ok(full ? posts : posts.map((p) => ({ ...p, content: (p.content || "").slice(0, 200) })));
}
export async function POST(req: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  try { const item = await createPost(await req.json()); refreshSite(); return ok(item, 201); }
  catch (e) { return fail(e); }
}
