import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata, personSchema, graph, absolute } from "@/lib/seo";
import { getAllTimelines } from "@/lib/data/timelines";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { TimelineList } from "@/components/site/TimelineList";
import { JsonLd } from "@/components/site/JsonLd";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "About Me | Best Freelance Web Developer",
  description: "About Vijay Thakur (Vijay Singh), a self-taught full-stack web developer and AI automation engineer in Greater Noida who builds with React, Next.js, FastAPI, NestJS, n8n and LangChain.",
  path: "/p/about",
  type: "profile",
  keywords: ["About Vijay Thakur", "Vijay Singh developer", "full stack developer Greater Noida", "AI automation freelancer"],
});

const values = [
  { name: "Clean code", text: "Maintainable, typed and reusable. The next developer, often me in six months, should be able to read it without a guide." },
  { name: "Problem solving", text: "I start from the user and the constraint, not the framework. The simplest system that solves the real problem wins." },
  { name: "Continuous growth", text: "I keep learning in public: new tools, new patterns, and the occasional rewrite when something better comes along." },
];

export default async function AboutPage() {
  const timelines = await getAllTimelines();
  return (
    <>
      <JsonLd data={graph({ "@type": "ProfilePage", url: absolute("/p/about"), mainEntity: personSchema() })} />
      <div className="wrap pt-8 md:pt-12 pb-16">
        <Breadcrumbs items={[{ name: "About", path: "/p/about" }]} />
        <div className="mt-8 md:mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="h-page">I build the web, and the AI behind it.</h1>
            <div className="mt-10 space-y-5 text-[1.2rem] leading-relaxed measure">
              <p>I’m {site.name}, also known online as {site.alternateName}. I’m a self-taught full-stack developer based in {site.address.locality}, India, and I enjoy building scalable, secure, high-performance web applications.</p>
              <p>I work across the stack: React and Next.js on the frontend; Node.js, NestJS, FastAPI and core PHP on the backend; and the cloud underneath. My focus is clean architecture and real-world usability.</p>
              <p>I’ve built and run production systems, handling authentication, role-based access, analytics and deployments, including a discovery platform that serves more than 10,000 users and an AI commerce layer that lets agents place real orders.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/resume" className="btn btn-solid">Read my résumé</Link>
              <Link href="/p/projects" className="btn btn-line">See my projects</Link>
            </div>
          </div>
          <figure className="lg:col-span-5 lg:pt-4">
            <div className="relative aspect-[476/746] max-w-sm lg:ml-auto overflow-hidden rounded-2xl border border-rule">
              <Image src="/brand/vijay-photo.webp" alt={`Photo of ${site.name}`} fill priority sizes="(min-width: 1024px) 384px, 90vw" className="object-cover" />
            </div>
            <figcaption className="note mt-3 lg:text-right">{site.name}, {site.address.locality}</figcaption>
          </figure>
        </div>
      </div>

      <section className="section" aria-labelledby="values-title">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 id="values-title" className="h-section">How I work</h2></div>
          <div className="grid gap-10 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.name}>
                <h3 className="text-[1.3rem] font-semibold">{v.name}</h3>
                <p className="mt-3 text-pencil">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="now-title">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 id="now-title" className="h-section">Currently exploring</h2></div>
          <ul className="space-y-3 text-[1.2rem]">
            {site.exploring.map((e) => <li key={e} className="border-b border-rule pb-3">{e}</li>)}
          </ul>
        </div>
      </section>

      {!!timelines.length && (
        <section className="section" aria-labelledby="journey-title">
          <div className="wrap margin-grid">
            <div className="margin-note"><h2 id="journey-title" className="h-section">Journey</h2></div>
            <TimelineList items={timelines} />
          </div>
        </section>
      )}
    </>
  );
}
