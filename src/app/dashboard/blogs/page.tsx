"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DeleteButton, Empty, PageTitle, Spinner, api } from "@/components/admin/ui";
import type { Post } from "@/lib/data/types";
import { formatDate, splitList } from "@/lib/utils";

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  useEffect(() => { api<Post[]>("/api/blogs").then(setPosts).catch((e) => toast.error(e.message)); }, []);
  async function remove(id: number) {
    try { await api(`/api/blogs/${id}`, { method: "DELETE" }); setPosts((p) => p!.filter((x) => x.id !== id)); toast.success("Post deleted."); }
    catch (e) { toast.error((e as Error).message); }
  }
  if (!posts) return <Spinner />;
  return (
    <>
      <PageTitle title="Posts" intro={`${posts.length} published articles.`} actions={<Link href="/dashboard/blogs/new" className="btn btn-solid !min-h-10">New post</Link>} />
      {!posts.length ? <Empty title="No posts yet" text="Articles help you rank for long-tail searches. Write your first one." action={<Link href="/dashboard/blogs/new" className="btn btn-solid">Write a post</Link>} /> : (
        <ul className="divide-y divide-rule rounded-2xl border border-rule bg-surface">
          {posts.map((p) => (
            <li key={p.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <Link href={`/dashboard/blogs/${p.id}`} className="font-semibold text-lg hover:text-teal">{p.title}</Link>
                <p className="note text-sm mt-0.5">{formatDate(p.created_at, "short")} · /blogs/{p.slug}{splitList(p.keywords).length ? ` · ${splitList(p.keywords).slice(0, 3).join(", ")}` : ""}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <a href={`/blogs/${p.slug}`} target="_blank" className="btn btn-line !min-h-9 !py-1.5 !px-3.5 text-sm">View</a>
                <Link href={`/dashboard/blogs/${p.id}`} className="btn btn-line !min-h-9 !py-1.5 !px-3.5 text-sm">Edit</Link>
                <DeleteButton onConfirm={() => remove(p.id!)} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
