import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, FileText } from "lucide-react";
import { getAllProjects, getProject } from "@/lib/data/projects";
import { graph, pageMetadata, projectSchema } from "@/lib/seo";
import { resolveImage, truncate, yearOf } from "@/lib/utils";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { GitHubIcon } from "@/components/site/BrandIcons";
import { WorkIndex } from "@/components/site/WorkIndex";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllProjects()).map((p) => ({ slug: p.slug! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug);
  if (!p) return { title: "Project not found", robots: { index: false } };
  return pageMetadata({
    title: `${p.name}${p.category ? ` — ${p.category}` : ""}`,
    description: truncate(p.description || `${p.name}, a project by Vijay Thakur.`),
    path: `/p/projects/${p.slug}`,
    keywords: [p.name, ...(p.tags || []), "Vijay Thakur project"],
  });
}

export default async function ProjectPage({ params }: Props) {
  const p = await getProject((await params).slug);
  if (!p) notFound();
  const all = await getAllProjects();
  const related = all
    .filter((o) => o.slug !== p.slug)
    .map((o) => ({ o, score: (o.tags || []).filter((t) => p.tags?.includes(t)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.o);
  const images = (p.thumbnail || []).map(resolveImage).filter(Boolean) as string[];
  const readMoreExternal = p.link?.startsWith("http");

  return (
    <article>
      <JsonLd data={graph(projectSchema(p))} />
      <div className="wrap pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: "Projects", path: "/p/projects" }, { name: p.name, path: `/p/projects/${p.slug}` }]} />
        <header className="mt-8 md:mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="note">{p.category}{yearOf(p.created_at) && <span className="tnum">, {yearOf(p.created_at)}</span>}</p>
            <h1 className="h-page mt-3">{p.name}</h1>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            {p.live_link && <a href={p.live_link} target="_blank" rel="noopener" className="btn btn-solid"><ExternalLink size={17} /> Visit live site</a>}
            {p.github && <a href={p.github} target="_blank" rel="noopener" className="btn btn-line"><GitHubIcon size={17} /> Source code</a>}
            {p.link && p.link !== "#" && (readMoreExternal
              ? <a href={p.link} target="_blank" rel="noopener" className="btn btn-line"><FileText size={17} /> Case study</a>
              : <Link href={p.link} className="btn btn-line"><FileText size={17} /> Case study</Link>)}
          </div>
        </header>
      </div>

      {images[0] && (
        <div className="wrap mt-10 md:mt-14">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-rule bg-paper-2">
            <Image src={images[0]} alt={`${p.name} screenshot`} fill priority sizes="(min-width: 1408px) 1312px, 94vw" className="object-cover" />
          </div>
        </div>
      )}

      <section className="section !border-t-0">
        <div className="wrap margin-grid">
          <div className="margin-note">
            <h2 className="h-section">Overview</h2>
          </div>
          <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_18rem]">
            <p className="text-[1.25rem] leading-relaxed measure whitespace-pre-line">{p.description}</p>
            {!!p.tags?.length && (
              <div>
                <h3 className="font-semibold mb-3">Built with</h3>
                <ul className="flex flex-wrap gap-2">
                  {p.tags.map((t) => <li key={t}><Link href="/p/projects" className="chip">{t}</Link></li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {images.length > 1 && (
        <section className="wrap pb-16 grid gap-6 md:grid-cols-2" aria-label="More screenshots">
          {images.slice(1).map((src, i) => (
            <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-rule">
              <Image src={src} alt={`${p.name} screenshot ${i + 2}`} fill sizes="(min-width: 768px) 46vw, 94vw" className="object-cover" />
            </div>
          ))}
        </section>
      )}

      {!!related.length && (
        <section className="section" aria-labelledby="related-title">
          <div className="wrap margin-grid">
            <div className="margin-note">
              <h2 id="related-title" className="h-section">More work</h2>
              <p className="note mt-3"><Link href="/p/projects" className="ink-link">All projects</Link></p>
            </div>
            <WorkIndex projects={related} />
          </div>
        </section>
      )}
    </article>
  );
}
