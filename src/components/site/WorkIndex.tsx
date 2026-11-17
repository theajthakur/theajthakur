"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/data/types";
import { resolveImage, yearOf } from "@/lib/utils";

/** Project index as rows. On pointer devices, a preview of the screenshot follows the cursor. */
export function WorkIndex({ projects, headingLevel = "h3" }: { projects: Project[]; headingLevel?: "h2" | "h3" }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [canHover, setCanHover] = useState(false);
  const H = headingLevel;

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
  }, []);

  function move(e: React.PointerEvent) {
    const el = preview.current;
    if (!el) return;
    el.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 120}px, 0)`;
  }

  return (
    <div onPointerMove={canHover ? move : undefined} onPointerLeave={() => setActive(null)}>
      <ul>
        {projects.map((p, i) => {
          const img = resolveImage(p.thumbnail?.[0]);
          return (
            <li key={p.id || p.slug} className="work-row" onPointerEnter={() => setActive(i)}>
              <Link href={`/p/projects/${p.slug}`} className="grid grid-cols-[3.5rem_1fr] md:grid-cols-[4.5rem_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-1 items-baseline py-5 md:py-7 px-1">
                <span className="note tnum pt-1">{yearOf(p.created_at)}</span>
                <span className="min-w-0">
                  <H className="work-name">{p.name}</H>
                  <span className="md:hidden block note mt-1">{p.category}</span>
                </span>
                <span className="hidden md:block note">{p.category}</span>
                <span className="hidden md:block stack-line truncate">
                  {(p.tags || []).slice(0, 3).map((t) => <span key={t}>{t}</span>)}
                </span>
                {!canHover && img && (
                  <span className="col-start-2 md:hidden mt-3 block overflow-hidden rounded-lg border border-rule aspect-[16/10] relative">
                    <Image src={img} alt="" fill sizes="90vw" className="object-cover" />
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      {canHover && (
        <div
          ref={preview}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-30 w-[22rem] aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-paper-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)] transition-opacity duration-200"
          style={{ opacity: active === null ? 0 : 1 }}
        >
          {projects.map((p, i) => {
            const img = resolveImage(p.thumbnail?.[0]);
            return img ? (
              <Image key={p.slug} src={img} alt="" fill sizes="352px" className="object-cover transition-opacity duration-200" style={{ opacity: active === i ? 1 : 0 }} />
            ) : null;
          })}
        </div>
      )}
    </div>
  );
}
