import Link from "next/link";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbSchema(items) }} />
      <nav aria-label="Breadcrumb" className="note text-sm">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li><Link href="/" className="ink-link">Home</Link></li>
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              <span aria-hidden className="text-rule-strong">/</span>
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-ink">{it.name}</span>
              ) : (
                <Link href={it.path} className="ink-link">{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** Standard inner-page header: breadcrumb, oversized title, optional intro. */
export function PageHead({ crumbs, title, intro, children }: { crumbs: { name: string; path: string }[]; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="wrap pt-8 md:pt-12 pb-12 md:pb-16">
      <Breadcrumbs items={crumbs} />
      <h1 className="h-page mt-8 md:mt-12 max-w-[16ch]">{title}</h1>
      {intro && <p className="lede mt-6 md:mt-8 text-pencil !max-w-[46ch]">{intro}</p>}
      {children}
    </div>
  );
}
