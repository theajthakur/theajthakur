import "server-only";
import { cache } from "react";
import { createDataClient } from "../supabase/server";
import { isSupabaseConfigured } from "../supabase/env";
import { slugify } from "../utils";
import { seedProjects } from "./seed";
import type { Project } from "./types";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function normalize(p: Project): Project {
  return {
    ...p,
    slug: p.slug || slugify(p.name),
    thumbnail: Array.isArray(p.thumbnail) ? p.thumbnail.filter(Boolean) : p.thumbnail ? [p.thumbnail as unknown as string] : [],
    tags: Array.isArray(p.tags) ? p.tags : [],
  };
}

/** Featured first, then priority (high → low), then newest. */
function rank(a: Project, b: Project) {
  if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
  const pr = (b.priority ?? 0) - (a.priority ?? 0);
  if (pr) return pr;
  return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
}

export const getAllProjects = cache(async (): Promise<Project[]> => {
  if (!isSupabaseConfigured) return seedProjects.map(normalize).sort(rank);
  try {
    const { data, error } = await createDataClient().from("projects").select("*");
    if (error) throw error;
    return (data || []).map(normalize).sort(rank);
  } catch (err) {
    console.error("getAllProjects:", err);
    return [];
  }
});

export const getProject = cache(async (idOrSlug: string): Promise<Project | null> => {
  if (!isSupabaseConfigured) return (await getAllProjects()).find((p) => p.slug === idOrSlug || p.id === idOrSlug) || null;
  try {
    const col = UUID.test(idOrSlug) ? "id" : "slug";
    const { data, error } = await createDataClient().from("projects").select("*").eq(col, idOrSlug).maybeSingle();
    if (error) throw error;
    return data ? normalize(data) : null;
  } catch (err) {
    console.error("getProject:", err);
    return null;
  }
});

async function uniqueSlug(base: string, excludeId?: string) {
  const db = createDataClient();
  let slug = base || "project";
  for (let i = 0; i < 6; i++) {
    let q = db.from("projects").select("id").eq("slug", slug);
    if (excludeId) q = q.neq("id", excludeId);
    const { data } = await q.maybeSingle();
    if (!data) return slug;
    slug = `${base}-${Math.random().toString(36).slice(2, 6)}`;
  }
  return slug;
}

function payload(data: Partial<Project>) {
  return {
    name: data.name?.trim(),
    category: data.category || null,
    description: data.description || null,
    live_link: data.live_link || null,
    github: data.github || null,
    link: data.link || null,
    thumbnail: data.thumbnail || [],
    tags: data.tags || [],
    featured: !!data.featured,
    priority: typeof data.priority === "number" ? data.priority : data.priority ? Number(data.priority) || 0 : 0,
  };
}

export async function createProject(data: Project) {
  if (!data.name?.trim()) throw new Error("Project name is required.");
  const slug = await uniqueSlug(slugify(data.slug || data.name));
  const { data: row, error } = await createDataClient()
    .from("projects")
    .insert([{ ...payload(data), slug }])
    .select()
    .single();
  if (error) throw new Error(error.message);
  return row as Project;
}

export async function updateProject(idOrSlug: string, data: Partial<Project>) {
  const existing = await getProject(idOrSlug);
  if (!existing?.id) throw new Error("Project not found.");
  // Keep the URL stable: only change the slug when one is explicitly provided.
  const wanted = data.slug ? slugify(data.slug) : existing.slug;
  const slug = wanted && wanted !== existing.slug ? await uniqueSlug(wanted, existing.id) : existing.slug || (await uniqueSlug(slugify(existing.name), existing.id));
  const { data: row, error } = await createDataClient()
    .from("projects")
    .update({ ...payload({ ...existing, ...data }), slug, updated_at: new Date().toISOString() })
    .eq("id", existing.id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return row as Project;
}

export async function deleteProject(idOrSlug: string) {
  const col = UUID.test(idOrSlug) ? "id" : "slug";
  const { error } = await createDataClient().from("projects").delete().eq(col, idOrSlug);
  if (error) throw new Error(error.message);
  return true;
}

export async function isProjectSlugFree(slug: string, excludeId?: string) {
  let q = createDataClient().from("projects").select("id").eq("slug", slug);
  if (excludeId) q = q.neq("id", excludeId);
  const { data } = await q.maybeSingle();
  return !data;
}
