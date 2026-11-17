import "server-only";
import { cache } from "react";
import { createDataClient } from "../supabase/server";
import { isSupabaseConfigured } from "../supabase/env";
import { seedTimelines } from "./seed";
import type { Timeline } from "./types";

export const getAllTimelines = cache(async (): Promise<Timeline[]> => {
  if (!isSupabaseConfigured) return seedTimelines;
  try {
    const { data, error } = await createDataClient()
      .from("timelines")
      .select("*")
      .order("sort_date", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []) as Timeline[];
  } catch (err) {
    console.error("getAllTimelines:", err);
    return [];
  }
});

export async function getTimeline(id: string) {
  const { data, error } = await createDataClient().from("timelines").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Timeline | null;
}

function clean(d: Partial<Timeline>) {
  return {
    title: d.title?.trim(),
    heading: d.heading?.trim(),
    description: d.description || "",
    icon: d.icon || "Globe",
    sort_date: d.sort_date,
  };
}

export async function createTimeline(d: Timeline) {
  if (!d.title || !d.heading || !d.sort_date) throw new Error("Label, heading and date are required.");
  const { data, error } = await createDataClient().from("timelines").insert([clean(d)]).select().single();
  if (error) throw new Error(error.message);
  return data as Timeline;
}

export async function updateTimeline(id: string, d: Partial<Timeline>) {
  const { data, error } = await createDataClient()
    .from("timelines")
    .update({ ...clean(d), updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Timeline;
}

export async function deleteTimeline(id: string) {
  const { error } = await createDataClient().from("timelines").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return true;
}
