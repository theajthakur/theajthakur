import { ogCard, ogSize } from "@/lib/og";
import { getPost } from "@/lib/data/posts";
import { formatDate } from "@/lib/utils";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Article by Vijay Thakur";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return ogCard({ kicker: "Writing", title: post?.title || "Article", footer: post ? `Vijay Singh · ${formatDate(post.created_at)}` : undefined });
}
