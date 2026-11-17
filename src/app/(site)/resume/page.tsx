import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { site, services } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { skillCategories, skills } from "@/lib/skills";
import { getAllProjects } from "@/lib/data/projects";
import { getAllTimelines } from "@/lib/data/timelines";
import { PageHead } from "@/components/site/Breadcrumbs";
import { TimelineList } from "@/components/site/TimelineList";

export const revalidate = 3600;

// Was a bare redirect to the PDF, so the metadata never reached search engines.
// Now it is a real, indexable page with the PDF one click away.
export const metadata: Metadata = pageMetadata({
  title: "Résumé — Full Stack Web Developer & AI Automation Specialist",
  description: "Résumé of Vijay Thakur (Vijay Singh): full-stack web developer and AI automation engineer working with Next.js, React, FastAPI, NestJS, PostgreSQL, LangChain and n8n. Download the PDF.",
  path: "/resume",
  type: "profile",
  keywords: ["Vijay Thakur resume", "Vijay Singh CV", "full stack developer resume", "Next.js developer CV"],
});

export default async function ResumePage() {
  const [projects, timelines] = await Promise.all([getAllProjects(), getAllTimelines()]);
  return (
    <>
      <PageHead crumbs={[{ name: "Résumé", path: "/resume" }]} title="Résumé" intro={`${site.jobTitle}. ${site.address.locality}, India.`}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/assets/resume.pdf" className="btn btn-solid" download="Vijay-Singh-Resume.pdf"><Download size={18} /> Download PDF</a>
          <a href="/assets/resume.pdf" target="_blank" rel="noopener" className="btn btn-line">Open in a new tab</a>
        </div>
      </PageHead>
      <section className="section">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 className="h-section">Summary</h2></div>
          <p className="lede !max-w-[44ch]">{site.lede}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 className="h-section">Selected projects</h2></div>
          <ul className="border-t border-rule">
            {projects.slice(0, 6).map((p) => (
              <li key={p.slug} className="grid md:grid-cols-[14rem_1fr] gap-x-8 gap-y-1 border-b border-rule py-5">
                <Link href={`/p/projects/${p.slug}`} className="font-semibold text-lg ink-link !no-underline hover:!underline">{p.name}</Link>
                <div><p className="text-pencil">{p.description}</p><p className="stack-line mt-2">{(p.tags || []).slice(0, 6).map((t) => <span key={t}>{t}</span>)}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 className="h-section">Skills</h2></div>
          <dl className="grid gap-6 sm:grid-cols-2">
            {skillCategories.map((c) => (
              <div key={c}><dt className="font-semibold">{c}</dt><dd className="text-pencil mt-1">{skills.filter((s) => s.category === c).map((s) => s.name).join(", ")}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 className="h-section">Services</h2></div>
          <ul className="grid gap-6 md:grid-cols-3">{services.map((s) => <li key={s.id}><p className="font-semibold">{s.name}</p><p className="text-pencil mt-1">{s.summary}</p></li>)}</ul>
        </div>
      </section>
      {!!timelines.length && (
        <section className="section">
          <div className="wrap margin-grid">
            <div className="margin-note"><h2 className="h-section">Experience</h2></div>
            <TimelineList items={timelines} />
          </div>
        </section>
      )}
    </>
  );
}
