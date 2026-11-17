import type { Metadata } from "next";
import Link from "next/link";
import { engagements, faqs, processSteps, services, site } from "@/lib/site";
import { faqSchema, graph, pageMetadata, PERSON_ID, absolute } from "@/lib/seo";
import { PageHead } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { WhatsAppIcon } from "@/components/site/BrandIcons";

export const metadata: Metadata = pageMetadata({
  title: "Hire Me | Premium Freelance Developer Services",
  description: "Hire Vijay Thakur for full-stack web development, APIs and AI workflow automation: Next.js apps, FastAPI and NestJS backends, LangChain agents and n8n workflows. Free discovery call and fixed quotes.",
  path: "/p/hire",
  keywords: ["hire freelance developer", "hire Next.js developer", "best web developer Greater Noida", "hire AI automation engineer", "n8n freelancer"],
});

export default function HirePage() {
  return (
    <>
      <JsonLd data={graph(faqSchema(), ...services.map((s) => ({
        "@type": "Service", "@id": absolute(`/p/hire#${s.id}`), name: s.name, description: s.detail, serviceType: s.name,
        provider: { "@id": PERSON_ID }, areaServed: "Worldwide",
      })))} />
      <PageHead crumbs={[{ name: "Hire me", path: "/p/hire" }]} title="Let’s build it properly."
        intro="Freelance and contract work on web apps, backends and AI automation, with clear scope, weekly demos and code you own.">
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/p/contact" className="btn btn-solid">Book a free discovery call</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsAppIcon size={18} /> WhatsApp</a>
        </div>
      </PageHead>

      {services.map((s) => (
        <section key={s.id} id={s.id} className="section" aria-labelledby={`${s.id}-t`}>
          <div className="wrap margin-grid">
            <div className="margin-note"><h2 id={`${s.id}-t`} className="h-section">{s.name}</h2></div>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
              <div>
                <p className="lede !max-w-[38ch]">{s.summary}</p>
                <p className="mt-5 text-pencil measure">{s.detail}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-3">What you get</h3>
                <ul className="space-y-2.5">
                  {s.deliverables.map((d) => <li key={d} className="border-b border-rule pb-2.5">{d}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="ways-t">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 id="ways-t" className="h-section">Ways to work together</h2></div>
          <div className="grid gap-10 md:grid-cols-3">
            {engagements.map((e) => (
              <div key={e.name}><h3 className="text-[1.3rem] font-semibold">{e.name}</h3><p className="mt-3 text-pencil">{e.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="process-t">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 id="process-t" className="h-section">How a project runs</h2></div>
          <ol className="grid gap-px bg-rule border border-rule rounded-2xl overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p, i) => (
              <li key={p.name} className="bg-paper p-6">
                <span className="display text-[3rem] text-teal tnum" aria-hidden>{i + 1}</span>
                <h3 className="mt-3 text-[1.2rem] font-semibold">{p.name}</h3>
                <p className="mt-2 note">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="section" aria-labelledby="faq-t">
        <div className="wrap margin-grid">
          <div className="margin-note"><h2 id="faq-t" className="h-section">Questions and answers</h2></div>
          <div className="border-t border-rule">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-rule">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.2rem] font-semibold [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span aria-hidden className="grid place-items-center size-8 shrink-0 rounded-full border border-rule-strong text-lg transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 -mt-1 text-pencil measure">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
