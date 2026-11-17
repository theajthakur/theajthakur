import type { Metadata } from "next";
import { site } from "@/lib/site";
import { absolute, graph, pageMetadata, SERVICE_ID } from "@/lib/seo";
import { PageHead } from "@/components/site/Breadcrumbs";
import { ContactForm } from "@/components/site/ContactForm";
import { JsonLd } from "@/components/site/JsonLd";
import { WhatsAppIcon } from "@/components/site/BrandIcons";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Hire | Freelance Web Developer",
  description: "Contact Vijay Thakur to hire him for web development or AI automation. Email, WhatsApp, phone or the project form. Based in Greater Noida, working worldwide.",
  path: "/p/contact",
  keywords: ["hire Vijay Thakur", "contact freelance web developer", "hire Next.js developer", "AI automation consultant"],
});

export default function ContactPage() {
  const rows = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Phone", value: site.phoneDisplay, href: `tel:${site.phone}` },
    { label: "Location", value: `${site.address.locality}, ${site.address.region}, India` },
  ];
  return (
    <>
      <JsonLd data={graph({ "@type": "ContactPage", url: absolute("/p/contact"), about: { "@id": SERVICE_ID } })} />
      <PageHead crumbs={[{ name: "Contact", path: "/p/contact" }]} title="Start a project" />
      <div className="wrap pb-24 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="lede text-pencil">Tell me about the product, the people using it and what has to be true at launch. I’ll come back with questions, a recommended approach and a quote.</p>
          <dl className="mt-10 border-t border-rule">
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-4">
                <dt className="note">{r.label}</dt>
                <dd className="font-semibold break-words">{r.href ? <a href={r.href} className="ink-link">{r.value}</a> : r.value}</dd>
              </div>
            ))}
          </dl>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-8"><WhatsAppIcon size={18} /> Chat on WhatsApp</a>
        </div>
        <div className="lg:col-span-7"><ContactForm /></div>
      </div>
    </>
  );
}
