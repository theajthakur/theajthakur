import Link from "next/link";
import type { Post } from "@/lib/data/types";
import { formatDate } from "@/lib/utils";

export function PostList({ posts, headingLevel = "h3" }: { posts: Post[]; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul>
      {posts.map((p) => (
        <li key={p.slug} className="border-t border-rule last:border-b">
          <Link href={`/blogs/${p.slug}`} className="group grid sm:grid-cols-[9rem_1fr] gap-x-6 gap-y-1 py-6">
            <time dateTime={p.created_at} className="note tnum pt-1">{formatDate(p.created_at, "short")}</time>
            <span>
              <H className="text-[1.35rem] font-semibold leading-snug group-hover:text-teal transition-colors">{p.title}</H>
              <span className="block note mt-1.5 measure line-clamp-2">{p.description}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
