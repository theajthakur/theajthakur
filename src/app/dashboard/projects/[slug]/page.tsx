"use client";
import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { Field, PageTitle, Panel, Spinner, api } from "@/components/admin/ui";
import { ImageUploadButton } from "@/components/admin/ImageCropModal";
import type { Project } from "@/lib/data/types";
import { resolveImage, splitList } from "@/lib/utils";

const blank = { name: "", category: "", description: "", live_link: "", github: "", link: "", slug: "", tags: "", priority: 0, featured: false };

export default function ProjectEditor({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: param } = use(params);
  const isNew = param === "new";
  const router = useRouter();
  const [f, setF] = useState(blank);
  const [images, setImages] = useState<string[]>([]);
  const [id, setId] = useState<string | null>(null);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [manualUrl, setManualUrl] = useState("");

  useEffect(() => {
    if (isNew) return;
    api<Project>(`/api/projects/${param}`).then((p) => {
      setId(p.id!);
      setF({ name: p.name, category: p.category || "", description: p.description || "", live_link: p.live_link || "", github: p.github || "", link: p.link || "",
        slug: p.slug || "", tags: (p.tags || []).join(", "), priority: p.priority ?? 0, featured: !!p.featured });
      setImages(p.thumbnail || []);
    }).catch((e) => toast.error(e.message)).finally(() => setLoading(false));
  }, [isNew, param]);

  const set = (k: keyof typeof blank) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((x) => ({ ...x, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.type === "number" ? Number(e.target.value) : e.target.value }));

  const move = (i: number, d: -1 | 1) => setImages((arr) => { const a = [...arr]; const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return toast.error("Add a project name.");
    setSaving(true);
    try {
      const body = JSON.stringify({ ...f, slug: isNew ? undefined : f.slug, tags: splitList(f.tags), thumbnail: images });
      const saved = await api<Project>(isNew ? "/api/projects" : `/api/projects/${id}`, { method: isNew ? "POST" : "PUT", body });
      toast.success(isNew ? "Project created." : "Project saved.");
      if (isNew) router.replace(`/dashboard/projects/${saved.id}`); else setF((x) => ({ ...x, slug: saved.slug || x.slug }));
    } catch (err) { toast.error((err as Error).message); }
    finally { setSaving(false); }
  }

  if (loading) return <Spinner />;
  return (
    <form onSubmit={save}>
      <PageTitle title={isNew ? "New project" : "Edit project"} actions={<>
        <Link href="/dashboard/projects" className="btn btn-line !min-h-10">Back to projects</Link>
        <button type="submit" className="btn btn-solid !min-h-10" disabled={saving}>{saving && <Loader2 size={16} className="animate-spin" />}{isNew ? "Create project" : "Save changes"}</button>
      </>} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6 min-w-0">
          <Panel className="p-5 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" htmlFor="name"><input id="name" className="field" value={f.name} onChange={set("name")} required /></Field>
              <Field label="Category" htmlFor="cat" hint="Shown under the name, e.g. Real-Time Multiplayer Game"><input id="cat" className="field" value={f.category} onChange={set("category")} /></Field>
            </div>
            <Field label="Description" htmlFor="desc" hint="The first ~155 characters become the page’s meta description."><textarea id="desc" className="field !min-h-40" value={f.description} onChange={set("description")} /></Field>
            <Field label="Technologies" htmlFor="tags" hint="Comma-separated. Used for search, filters and related projects."><input id="tags" className="field" value={f.tags} onChange={set("tags")} placeholder="Next.js, FastAPI, PostgreSQL" /></Field>
          </Panel>
          <Panel className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div><p className="label !mb-0">Images</p><p className="note text-sm">The first image is the cover and social preview.</p></div>
              <ImageUploadButton onUploaded={(url) => setImages((a) => [...a, url])} label={images.length ? "Add image" : "Upload cover"} />
            </div>
            {images.length ? (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((src, i) => (
                  <li key={src + i} className="rounded-xl border border-rule overflow-hidden">
                    <div className="relative aspect-[16/10] bg-paper-2">
                      <Image src={resolveImage(src)!} alt="" fill sizes="300px" className="object-cover" />
                      {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-ink text-paper text-xs px-2 py-0.5">Cover</span>}
                    </div>
                    <div className="flex items-center justify-between p-1.5">
                      <div className="flex">
                        <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier" className="grid size-8 place-items-center rounded-full hover:bg-paper-2 disabled:opacity-30"><ArrowLeft size={15} /></button>
                        <button type="button" onClick={() => move(i, 1)} disabled={i === images.length - 1} aria-label="Move later" className="grid size-8 place-items-center rounded-full hover:bg-paper-2 disabled:opacity-30"><ArrowRight size={15} /></button>
                      </div>
                      <button type="button" onClick={() => setImages((a) => a.filter((_, j) => j !== i))} aria-label="Remove image" className="grid size-8 place-items-center rounded-full hover:bg-paper-2 text-danger"><X size={15} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="note text-sm rounded-xl border border-dashed border-rule-strong p-8 text-center">No images yet.</p>}
            <div className="mt-4 flex gap-2">
              <input className="field !min-h-10 text-sm" placeholder="Or paste an image URL or /assets/projects/file.png" value={manualUrl} onChange={(e) => setManualUrl(e.target.value)} aria-label="Image URL" />
              <button type="button" className="btn btn-line !min-h-10" onClick={() => { if (manualUrl.trim()) { setImages((a) => [...a, manualUrl.trim()]); setManualUrl(""); } }}>Add</button>
            </div>
          </Panel>
        </div>
        <div className="space-y-6">
          <Panel className="p-5 space-y-5">
            <Field label="Live site" htmlFor="live"><input id="live" type="url" className="field" value={f.live_link} onChange={set("live_link")} placeholder="https://" /></Field>
            <Field label="Source code" htmlFor="gh"><input id="gh" type="url" className="field" value={f.github} onChange={set("github")} placeholder="https://github.com/…" /></Field>
            <Field label="Case study link" htmlFor="link" hint="Optional. A blog post path like /blogs/my-post or any URL."><input id="link" className="field" value={f.link} onChange={set("link")} /></Field>
          </Panel>
          <Panel className="p-5 space-y-5">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={f.featured} onChange={set("featured")} className="mt-1 size-4 accent-[var(--teal)]" />
              <span><span className="font-semibold block">Featured</span><span className="note text-sm">Shown first on the homepage and projects page.</span></span>
            </label>
            <Field label="Priority" htmlFor="prio" hint="Higher numbers appear earlier."><input id="prio" type="number" className="field" value={f.priority} onChange={set("priority")} /></Field>
            {!isNew && (
              <Field label="URL slug" htmlFor="slug" hint="Changing this changes the public URL. Avoid it once the page is indexed.">
                <input id="slug" className="field font-mono text-sm" value={f.slug} onChange={set("slug")} />
              </Field>
            )}
          </Panel>
        </div>
      </div>
    </form>
  );
}
