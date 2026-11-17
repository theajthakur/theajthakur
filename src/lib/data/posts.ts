import "server-only";
import { cache } from "react";
import { createDataClient } from "../supabase/server";
import { isSupabaseConfigured } from "../supabase/env";
import { slugify } from "../utils";
import { seedPosts } from "./seed";
import type { Post } from "./types";

const byNewest = (a: Post, b: Post) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();

export const getAllPosts = cache(async (): Promise<Post[]> => {
  if (!isSupabaseConfigured) return [...seedPosts].sort(byNewest);
  try {
    const { data, error } = await createDataClient().from("posts").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []) as Post[];
  } catch (err) {
    console.error("getAllPosts:", err);
    return [];
  }
});

export const getPost = cache(async (idOrSlug: string): Promise<Post | null> => {
  if (!isSupabaseConfigured) return seedPosts.find((p) => p.slug === idOrSlug || String(p.id) === idOrSlug) || null;
  try {
    const numeric = /^\d+$/.test(idOrSlug);
    const { data, error } = await createDataClient()
      .from("posts")
      .select("*")
      .eq(numeric ? "id" : "slug", numeric ? Number(idOrSlug) : idOrSlug)
      .maybeSingle();
    if (error) throw error;
    return (data as Post) || null;
  } catch (err) {
    console.error("getPost:", err);
    return null;
  }
});

export async function isPostSlugFree(slug: string, excludeId?: string | number) {
  let q = createDataClient().from("posts").select("id").eq("slug", slug);
  if (excludeId !== undefined && excludeId !== null && excludeId !== "") q = q.neq("id", Number(excludeId));
  const { data } = await q.maybeSingle();
  return !data;
}

function clean(data: Partial<Post>) {
  return {
    title: data.title?.trim(),
    slug: slugify(data.slug || data.title || ""),
    description: (data.description || data.title || "").trim(),
    content: data.content || "",
    keywords: data.keywords?.trim() || null,
  };
}

export async function createPost(data: Partial<Post>) {
  const row = clean(data);
  if (!row.title) throw new Error("Title is required.");
  if (!(await isPostSlugFree(row.slug))) throw new Error("That slug is already used by another post.");
  const { data: created, error } = await createDataClient().from("posts").insert([row]).select().single();
  if (error) throw new Error(error.message);
  return created as Post;
}

export async function updatePost(id: string | number, data: Partial<Post>) {
  const row = clean(data);
  if (!(await isPostSlugFree(row.slug, id))) throw new Error("That slug is already used by another post.");
  const db = createDataClient();
  // updated_at is optional in the old schema; retry without it if the column does not exist.
  let res = await db.from("posts").update({ ...row, updated_at: new Date().toISOString() }).eq("id", Number(id)).select().single();
  if (res.error && /updated_at/.test(res.error.message)) {
    res = await db.from("posts").update(row).eq("id", Number(id)).select().single();
  }
  if (res.error) throw new Error(res.error.message);
  return res.data as Post;
}

export async function deletePost(id: string | number) {
  const { error } = await createDataClient().from("posts").delete().eq("id", Number(id));
  if (error) throw new Error(error.message);
  return true;
}
