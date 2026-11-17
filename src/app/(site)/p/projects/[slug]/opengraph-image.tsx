import { ogCard, ogSize } from "@/lib/og";
import { getProject } from "@/lib/data/projects";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Project by Vijay Thakur";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProject((await params).slug);
  return ogCard({ kicker: p?.category || "Project", title: p?.name || "Project", footer: p?.tags?.slice(0, 3).join(" · ") });
}
