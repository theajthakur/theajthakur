"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, CornerDownLeft } from "lucide-react";
import type { Project } from "@/lib/data/types";
import { resolveImage } from "@/lib/utils";

const matches = (p: Project, q: string) => {
  if (!q) return true;
  const s = q.toLowerCase();
  return [p.name, p.category, p.description, ...(p.tags || [])].some((v) => v?.toLowerCase().includes(s));
};

export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const filtered = useMemo(() => projects.filter((p) => matches(p, query)), [projects, query]);

  const popularTech = useMemo(() => {
    const count = new Map<string, number>();
    projects.forEach((p) => p.tags?.forEach((t) => count.set(t, (count.get(t) || 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([t]) => t);
  }, [projects]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      const typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="wrap">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-y border-rule py-4">
          <button type="button" onClick={() => setOpen(true)}
            className="flex items-center gap-3 w-full md:max-w-md h-12 px-4 rounded-full border border-rule-strong bg-surface text-left text-pencil hover:border-ink transition-colors">
            <Search size={18} aria-hidden />
            <span className="flex-1 truncate">{query ? <>Showing results for <span className="text-ink font-semibold">{query}</span></> : "Search projects by name or technology"}</span>
            {!query && <kbd className="hidden sm:inline text-xs border border-rule rounded px-1.5 py-0.5 font-sans">⌘K</kbd>}
          </button>
          {query && (
            <button type="button" className="chip self-start md:self-auto" onClick={() => setQuery("")}>
              <X size={14} className="mr-1.5" /> Clear search
            </button>
          )}
          <div className="rail -mx-1 px-1">
            <div className="flex gap-2">
              {popularTech.slice(0, 6).map((t) => (
                <button key={t} type="button" className="chip" aria-pressed={query === t} onClick={() => setQuery(query === t ? "" : t)}>{t}</button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length ? (
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 py-12">
            {filtered.map((p, i) => {
              const img = resolveImage(p.thumbnail?.[0]);
              return (
                <li key={p.slug} className={i % 2 === 1 ? "md:translate-y-16" : ""}>
                  <Link href={`/p/projects/${p.slug}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-paper-2">
                      {img && (
                        <Image src={img} alt={`${p.name} screenshot`} fill priority={i < 2}
                          sizes="(min-width: 768px) 44vw, 92vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]" />
                      )}
                      {p.featured && <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-xs font-semibold backdrop-blur">Featured</span>}
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h2 className="work-name !text-[clamp(1.5rem,1.2rem+1vw,2rem)]">{p.name}</h2>
                    </div>
                    <p className="note mt-1">{p.category}</p>
                    <p className="mt-3 text-pencil line-clamp-2 measure">{p.description}</p>
                    <p className="stack-line mt-3">{(p.tags || []).slice(0, 4).map((t) => <span key={t}>{t}</span>)}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="py-24 text-center">
            <p className="text-xl font-semibold">No projects match “{query}”.</p>
            <p className="note mt-2">Try a technology like Next.js or FastAPI, or clear the search.</p>
            <button type="button" className="btn btn-line mt-6" onClick={() => setQuery("")}>Clear search</button>
          </div>
        )}
      </div>
      <Palette open={open} onClose={() => setOpen(false)} projects={projects} query={query} setQuery={setQuery} popular={popularTech} />
    </>
  );
}

function Palette({ open, onClose, projects, query, setQuery, popular }: {
  open: boolean; onClose: () => void; projects: Project[]; query: string; setQuery: (q: string) => void; popular: string[];
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [local, setLocal] = useState(query);
  const [sel, setSel] = useState(0);
  const results = useMemo(() => (local ? projects.filter((p) => matches(p, local)) : []), [projects, local]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) { setLocal(query); d.showModal(); setTimeout(() => input.current?.focus(), 20); }
    if (!open && d.open) d.close();
  }, [open, query]);
  useEffect(() => setSel(0), [local]);

  function apply(q: string) { setQuery(q); onClose(); }
  function onKey(e: React.KeyboardEvent) {
    if (!results.length) { if (e.key === "Enter") apply(local); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % results.length); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + results.length) % results.length); }
    if (e.key === "Enter") { e.preventDefault(); onClose(); router.push(`/p/projects/${results[sel].slug}`); }
  }

  return (
    <dialog ref={ref} className="sheet m-auto mt-[12vh]" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label="Search projects">
      <div className="flex items-center gap-3 border-b border-rule px-5 h-16">
        <Search size={18} className="text-pencil" aria-hidden />
        <input ref={input} value={local} onChange={(e) => { setLocal(e.target.value); setQuery(e.target.value); }} onKeyDown={onKey}
          placeholder="Search by name, technology or description" aria-label="Search projects"
          className="flex-1 bg-transparent outline-none text-[1.05rem] placeholder:text-pencil" />
        <button type="button" onClick={onClose} className="note text-sm border border-rule rounded px-1.5 py-0.5">Esc</button>
      </div>
      <div className="max-h-[26rem] overflow-y-auto p-4">
        {!local ? (
          <div className="space-y-5 p-1">
            <div>
              <p className="font-semibold text-sm mb-2.5">Projects</p>
              <div className="flex flex-wrap gap-2">{projects.slice(0, 6).map((p) => <button key={p.slug} type="button" className="chip" onClick={() => apply(p.name)}>{p.name}</button>)}</div>
            </div>
            <div>
              <p className="font-semibold text-sm mb-2.5">Technologies</p>
              <div className="flex flex-wrap gap-2">{popular.map((t) => <button key={t} type="button" className="chip" onClick={() => apply(t)}>{t}</button>)}</div>
            </div>
          </div>
        ) : results.length ? (
          <ul role="listbox" aria-label="Matching projects">
            {results.map((p, i) => (
              <li key={p.slug} role="option" aria-selected={i === sel}>
                <Link href={`/p/projects/${p.slug}`} onClick={onClose} onMouseEnter={() => setSel(i)}
                  className={`flex items-center gap-4 rounded-lg p-2.5 ${i === sel ? "bg-paper-2" : ""}`}>
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-md border border-rule bg-paper-2">
                    {resolveImage(p.thumbnail?.[0]) && <Image src={resolveImage(p.thumbnail?.[0])!} alt="" fill sizes="48px" className="object-cover" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold truncate">{p.name}</span>
                    <span className="block note text-sm truncate">{p.category}</span>
                  </span>
                  {i === sel && <CornerDownLeft size={16} className="text-pencil" aria-hidden />}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-6 text-center note">No projects match “{local}”. Press Enter to filter anyway.</p>
        )}
      </div>
      <div className="border-t border-rule px-5 py-2.5 note text-xs flex gap-4">
        <span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span>
      </div>
    </dialog>
  );
}
