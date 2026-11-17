import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/BrandIcons";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="wrap relative pt-2 md:pt-4">
        <h1 id="hero-title" className="relative z-0 select-none uppercase pt-[56vw] sm:pt-[30vw] lg:pt-[10.5vw] min-[1800px]:pt-56">
          <span className="hero-name block">Vijay</span>
          <span className="hero-name line-2 block text-right">Singh</span>
          <span className="sr-only">, {site.shortRole} in {site.address.locality}, India</span>
        </h1>
        <div className="hero-figure pointer-events-none absolute z-10 bottom-0 left-1/2 -translate-x-[46%] w-[66vw] sm:w-[44vw] lg:w-[30vw] max-w-[34rem]">
          <Image
            src="/brand/vijay-portrait.webp"
            alt={`Pencil sketch portrait of ${site.name}`}
            width={1100}
            height={1161}
            priority
            fetchPriority="high"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 66vw"
            className="w-full h-auto"
          />
        </div>
      </div>
      <div className="relative z-20 border-t border-rule bg-paper">
        <div className="wrap grid gap-8 py-8 md:py-10 lg:grid-cols-12 lg:items-end">
          <p className="lede lg:col-span-6 !max-w-[30ch]">{site.lede}</p>
          <div className="lg:col-span-3 note space-y-1.5">
            <p className="flex items-center gap-2.5 text-ink"><span className="avail-dot" />{site.availability}</p>
            <p>Based in {site.address.locality}, Delhi NCR. Working with clients worldwide.</p>
          </div>
          <div className="lg:col-span-3 flex flex-wrap gap-3 lg:justify-end">
            <Link href="/p/contact" className="btn btn-solid">Start a project</Link>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
