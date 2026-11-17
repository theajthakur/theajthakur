"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { DeleteButton, Empty, PageTitle, Spinner, api } from "@/components/admin/ui";
import type { Project } from "@/lib/data/types";
import { resolveImage } from "@/lib/utils";

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  useEffect(() => { api<Project[]>("/api/projects").then(setProjects).catch((e) => toast.error(e.message)); }, []);

  async function remove(id: string) {
    try { await api(`/api/projects/${id}`, { method: "DELETE" }); setProjects((p) => p!.filter((x) => x.id !== id)); toast.success("Project deleted."); }
    catch (e) { toast.error((e as Error).message); }
  }
  async function toggleFeatured(p: Project) {
    try {
      const updated = await api<Project>(`/api/projects/${p.id}`, { method: "PUT", body: JSON.stringify({ ...p, featured: !p.featured }) });
      setProjects((list) => list!.map((x) => (x.id === p.id ? { ...x, ...updated } : x)));
    } catch (e) { toast.error((e as Error).message); }
  }

  if (!projects) return <Spinner />;
  return (
    <>
      <PageTitle title="Projects" intro="Featured projects show first, then by priority, then newest." actions={<Link href="/dashboard/projects/new" className="btn btn-solid !min-h-10">New project</Link>} />
      {!projects.length ? <Empty title="No projects yet" action={<Link href="/dashboard/projects/new" className="btn btn-solid">Add a project</Link>} /> : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => {
            const img = resolveImage(p.thumbnail?.[0]);
            return (
              <li key={p.id} className="rounded-2xl border border-rule bg-surface overflow-hidden flex flex-col">
                <div className="relative aspect-[16/10] bg-paper-2">
                  {img && <Image src={img} alt="" fill sizes="(min-width: 1280px) 33vw, 50vw" className="object-cover" />}
                  <button type="button" onClick={() => toggleFeatured(p)} aria-pressed={!!p.featured} title={p.featured ? "Unfeature" : "Feature"}
                    className={`absolute right-3 top-3 grid size-9 place-items-center rounded-full backdrop-blur ${p.featured ? "bg-ink text-cyan" : "bg-paper/85 text-pencil"}`}>
                    <Star size={16} fill={p.featured ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="font-semibold text-lg">{p.name}</p>
                  <p className="note text-sm">{p.category || "No category"} · priority {p.priority ?? 0}</p>
                  <div className="mt-auto pt-4 flex gap-2">
                    <Link href={`/dashboard/projects/${p.id}`} className="btn btn-line !min-h-9 !py-1.5 !px-3.5 text-sm">Edit</Link>
                    <a href={`/p/projects/${p.slug}`} target="_blank" className="btn btn-line !min-h-9 !py-1.5 !px-3.5 text-sm">View</a>
                    <DeleteButton onConfirm={() => remove(p.id!)} className="ml-auto" />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
