import "server-only";
import { createDataClient } from "../supabase/server";
import { isSupabaseConfigured } from "../supabase/env";
import type { Message } from "./types";

export async function getAllMessages(): Promise<Message[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await createDataClient().from("messages").select("*").order("created_at", { ascending: false });
  if (error) {
    console.error("getAllMessages:", error);
    return [];
  }
  return (data || []) as Message[];
}

export async function createMessage(m: Omit<Message, "id" | "created_at">) {
  if (!isSupabaseConfigured) throw new Error("The database is not configured yet.");
  const { data, error } = await createDataClient().from("messages").insert([m]).select("id").single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteMessage(id: string) {
  const { error } = await createDataClient().from("messages").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return true;
}
