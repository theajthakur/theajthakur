"use client";
import "@uiw/react-md-editor/markdown-editor.css";
import dynamic from "next/dynamic";
import Link from "next/link";
import { use, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { Field, PageTitle, Panel, Spinner, api } from "@/components/admin/ui";
import type { Post } from "@/lib/data/types";
import { slugify } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false, loading: () => <Spinner label="Loading editor" /> });
type Mode = "edit" | "live" | "preview";

export default function PostEditor({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: param } = use(params);
  const isNew = param === "new";
  const router = useRouter();
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [id, setId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [content, setContent] = useState("## Introduction\n\nStart writing here.");
  const [mode, setMode] = useState<Mode>("live");
  const [slugState, setSlugState] = useState<"idle" | "checking" | "free" | "taken">("idle");
  const [dark, setDark] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    setDark(t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
    if (isNew) return;
    api<Post>(`/api/blogs/${param}`).then((p) => {
      setId(p.id!); setTitle(p.title); setSlug(p.slug); setDescription(p.description || ""); setKeywords(p.keywords || ""); setContent(p.content || "");
    }).catch((e) => toast.error(e.message)).finally(() => setLoading(false));
  }, [isNew, param]);

  useEffect(() => { if (!slugTouched) setSlug(slugify(title)); }, [title, slugTouched]);

  useEffect(() => {
    clearTimeout(timer.current);
    if (!slug) return setSlugState("idle");
    setSlugState("checking");
    timer.current = setTimeout(async () => {
      try {
        const r = await api<{ isUnique: boolean }>(`/api/blogs/check-slug?slug=${encodeURIComponent(slug)}${id ? `&excludeId=${id}` : ""}`);
        setSlugState(r.isUnique ? "free" : "taken");
      } catch { setSlugState("idle"); }
    }, 400);
  }, [slug, id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return toast.error("Add a title first.");
    if (slugState === "taken") return toast.error("That slug is already used. Choose another.");
    setSaving(true);
    try {
      const body = JSON.stringify({ title, slug, description, keywords, content });
      const saved = await api<Post>(isNew ? "/api/blogs" : `/api/blogs/${id}`, { method: isNew ? "POST" : "PUT", body });
      toast.success(isNew ? "Post published." : "Post updated.");
      if (isNew) router.replace(`/dashboard/blogs/${saved.id}`);
      else setSlug(saved.slug);
    } catch (err) { toast.error((err as Error).message); }
    finally { setSaving(false); }
  }

  if (loading) return <Spinner />;
  const descLen = description.length;

  return (
    <form onSubmit={save}>
      <PageTitle title={isNew ? "New post" : "Edit post"}
        actions={<>
          <Link href="/dashboard/blogs" className="btn btn-line !min-h-10">Back to posts</Link>
          {!isNew && <a href={`/blogs/${slug}`} target="_blank" className="btn btn-line !min-h-10">View live</a>}
          <button type="submit" className="btn btn-solid !min-h-10" disabled={saving}>{saving ? <Loader2 size={16} className="animate-spin" /> : null}{isNew ? "Publish post" : "Save changes"}</button>
        </>} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-5 min-w-0">
          <Field label="Title" htmlFor="title"><input id="title" className="field text-lg font-semibold" value={title} onChange={(e) => setTitle(e.target.value)} required /></Field>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="label !mb-0">Content</span>
              <div className="flex rounded-full border border-rule-strong p-0.5" role="group" aria-label="Editor view">
                {(["edit", "live", "preview"] as Mode[]).map((m) => (
                  <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
                    className={`px-3 py-1 rounded-full text-sm ${mode === m ? "bg-ink text-paper" : "text-pencil"}`}>{m === "edit" ? "Write" : m === "live" ? "Split" : "Preview"}</button>
                ))}
              </div>
            </div>
            <div data-color-mode={dark ? "dark" : "light"}>
              <MDEditor value={content} onChange={(v) => setContent(v || "")} preview={mode} height={620} visibleDragbar={false} />
            </div>
            <p className="note text-sm mt-2">Paste a YouTube link on its own line to embed the video. Use ## and ### headings so the table of contents works.</p>
          </div>
        </div>
        <div className="space-y-5">
          <Panel className="p-5 space-y-5">
            <Field label="URL slug" htmlFor="slug" error={slugState === "taken" ? "Another post already uses this slug." : undefined}
              hint={<span className="flex items-center gap-1.5">{slugState === "checking" ? <><Loader2 size={13} className="animate-spin" /> Checking</> : slugState === "free" ? <><Check size={13} className="text-forest" /> Available</> : slugState === "taken" ? <><X size={13} /> Taken</> : "Lowercase words separated by hyphens"}</span>}>
              <input id="slug" className="field font-mono text-sm" value={slug} onChange={(e) => { setSlugTouched(true); setSlug(slugify(e.target.value)); }} aria-invalid={slugState === "taken"} />
            </Field>
            <Field label="Meta description" htmlFor="desc" hint={<span className={descLen > 160 ? "text-danger" : ""}>{descLen} / 160 characters. Shown under the title in Google.</span>}>
              <textarea id="desc" className="field !min-h-24" value={description} onChange={(e) => setDescription(e.target.value)} />
            </Field>
            <Field label="Keywords" htmlFor="kw" hint="Comma-separated. They become topic tags and article keywords.">
              <input id="kw" className="field" value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder="Next.js, SEO, AI agents" />
            </Field>
          </Panel>
          <Panel className="p-5">
            <p className="label">Search result preview</p>
            <div className="rounded-lg bg-white p-4 text-left" style={{ fontFamily: "arial, sans-serif" }}>
              <p className="text-[12px] text-[#4d5156] truncate">{SITE_URL.replace(/^https?:\/\//, "")} › blogs › {slug || "slug"}</p>
              <p className="text-[18px] text-[#1a0dab] leading-snug mt-0.5 line-clamp-2">{(title || "Post title") + " | Vijay Thakur"}</p>
              <p className="text-[13px] text-[#4d5156] mt-1 line-clamp-2">{description || "Your meta description appears here."}</p>
            </div>
          </Panel>
        </div>
      </div>
    </form>
  );
}
