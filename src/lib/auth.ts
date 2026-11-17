import "server-only";
import { NextResponse } from "next/server";
import { createSessionClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/env";

const allowList = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export function isAllowedAdmin(email?: string | null) {
  if (!email) return false;
  return allowList.length === 0 || allowList.includes(email.toLowerCase());
}

export async function getAdminUser() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getUser();
  return data.user && isAllowedAdmin(data.user.email) ? data.user : null;
}

/**
 * Guard for every mutating or private API route.
 * Returns a 401 response to send back, or null when the caller is an admin.
 * The old site had no check here, so anyone could write with the service role key.
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: "Sign in as the site admin to do this." }, { status: 401 });
  return null;
}
