import "server-only";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export const ok = (data: unknown, status = 200) => NextResponse.json(data, { status });
export const fail = (err: unknown, status = 400) =>
  NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status });

/** Content changes are rare, so refresh every cached page, the sitemap, feed and OG images at once. */
export function refreshSite() {
  revalidatePath("/", "layout");
}
