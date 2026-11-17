import Link from "next/link";
import { site, services } from "@/lib/site";
import { Social } from "./Header";
import { WhatsAppIcon } from "./BrandIcons";

export function ContactBand() {
  return (
    <section aria-labelledby="cta-title" className="bg-forest text-forest-ink">
      <div className="wrap py-[clamp(4rem,9vw,7.5rem)] grid gap-10 lg:grid-cols-12 items-end">
        <div className="lg:col-span-8">
          <h2 id="cta-title" className="display text-[clamp(2.6rem,1.4rem+5vw,6rem)]" style={{ fontVariationSettings: '"wdth" 135' }}>
            Have something to build?
          </h2>
          <p className="mt-6 text-[1.2rem] max-w-[46ch] opacity-90">
            Tell me what you are working on. You will get an honest take on scope, stack and timeline, even if I am not the right fit.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
          <a href={`mailto:${site.email}`} className="text-[1.15rem] font-semibold underline underline-offset-[0.25em] decoration-1 hover:decoration-2 break-all">
            {site.email}
          </a>
          <div className="flex flex-wrap gap-3 mt-2">
            <Link href="/p/contact" className="btn border-forest-ink bg-forest-ink text-[#1d3a29] hover:bg-white hover:border-white">Start a project</Link>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn border-forest-ink/70 text-forest-ink hover:bg-forest-ink hover:text-[#1d3a29]">
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-rule">
      <div className="wrap py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="display text-2xl" style={{ fontVariationSettings: '"wdth" 120' }}>{site.name}</p>
          <p className="note mt-3 max-w-[34ch]">{site.jobTitle}, working with clients in India and worldwide.</p>
          <address className="not-italic note mt-5 leading-relaxed">
            {site.address.locality} {site.address.postalCode}, {site.address.district},<br />
            {site.address.region}, {site.address.countryName}
            <br />
            <a className="ink-link" href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          </address>
        </div>
        <nav aria-label="Site" className="lg:col-span-2">
          <p className="font-semibold mb-3">Site</p>
          <ul className="space-y-2 note">
            <li><Link className="ink-link" href="/p/projects">Projects</Link></li>
            <li><Link className="ink-link" href="/blogs">Writing</Link></li>
            <li><Link className="ink-link" href="/p/about">About</Link></li>
            <li><Link className="ink-link" href="/p/skills">Stack</Link></li>
            <li><Link className="ink-link" href="/resume">Résumé</Link></li>
          </ul>
        </nav>
        <nav aria-label="Services" className="lg:col-span-3">
          <p className="font-semibold mb-3">Services</p>
          <ul className="space-y-2 note">
            {services.map((s) => (
              <li key={s.id}><Link className="ink-link" href={`/p/hire#${s.id}`}>{s.name}</Link></li>
            ))}
            <li><Link className="ink-link" href="/p/hire#faq">Questions and answers</Link></li>
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="font-semibold mb-3">Elsewhere</p>
          <div className="flex -ml-3 text-pencil"><Social /></div>
          <p className="note mt-4"><a className="ink-link" href="/feed.xml">RSS feed</a></p>
        </div>
      </div>
      <div className="wrap pb-10 flex flex-wrap justify-between gap-3 note text-sm">
        <p>© {year} {site.name} ({site.alternateName}). All rights reserved.</p>
        <p>Built with Next.js, designed and written by hand.</p>
      </div>
    </footer>
  );
}
