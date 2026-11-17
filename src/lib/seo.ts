import type { Metadata } from "next";
import { SITE_URL, faqs, services, site } from "./site";
import type { Post, Project } from "./data/types";
import { resolveImage, splitList } from "./utils";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;

export const absolute = (path = "/") => (path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`);

type PageMeta = {
  title?: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string; // defaults to the route's opengraph-image
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  noindex?: boolean;
};

/** One function for every page so canonicals, OG and Twitter never drift apart. */
export function pageMetadata(m: PageMeta): Metadata {
  const url = absolute(m.path);
  const title = m.title;
  const images = m.ogImage ? [{ url: m.ogImage, width: 1200, height: 630, alt: title || site.defaultTitle }] : undefined;
  return {
    title,
    description: m.description,
    keywords: m.keywords,
    alternates: { canonical: url },
    robots: m.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: title || site.defaultTitle,
      description: m.description,
      url,
      siteName: site.siteName,
      locale: site.locale,
      type: m.type || "website",
      ...(images ? { images } : {}),
      ...(m.type === "article"
        ? { publishedTime: m.publishedTime, modifiedTime: m.modifiedTime, authors: [absolute("/p/about")], tags: m.tags }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: title || site.defaultTitle,
      description: m.description,
      creator: site.twitterHandle,
      site: site.twitterHandle,
      ...(m.ogImage ? { images: [m.ogImage] } : {}),
    },
  };
}

// ── JSON-LD ────────────────────────────────────────────────────────────────

const sameAs = Object.values(site.social);

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: [site.alternateName, site.handle],
    url: SITE_URL,
    image: absolute("/brand/vijay-photo.webp"),
    email: `mailto:${site.email}`,
    telephone: site.phone,
    jobTitle: site.jobTitle,
    description: site.lede,
    worksFor: { "@type": "Organization", name: site.brand, url: SITE_URL },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    knowsAbout: [
      "Full-stack web development", "Next.js", "React", "TypeScript", "Node.js", "NestJS", "FastAPI", "Python",
      "PostgreSQL", "Redis", "MongoDB", "LangChain", "LangGraph", "Retrieval-augmented generation", "n8n",
      "Vector databases", "Docker", "AWS", "Google Cloud", "Search engine optimization",
    ],
    sameAs,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: site.siteName,
    alternateName: [site.name, site.alternateName, site.brand],
    description: site.description,
    inLanguage: "en-IN",
    publisher: { "@id": PERSON_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/blogs?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function professionalServiceSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": SERVICE_ID,
    name: `${site.alternateName} | Freelance Full Stack Web Developer & AI Automation Specialist`,
    url: SITE_URL,
    image: absolute("/opengraph-image"),
    logo: absolute("/android-chrome-512x512.png"),
    email: site.email,
    telephone: site.phone,
    priceRange: "$$",
    founder: { "@id": PERSON_ID },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    areaServed: site.areaServed.map((name) => ({ "@type": name === "Worldwide" ? "Place" : "AdministrativeArea", name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Development services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.summary, provider: { "@id": PERSON_ID } },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function projectSchema(p: Project) {
  const img = resolveImage(p.thumbnail?.[0]);
  return {
    "@type": "SoftwareApplication",
    "@id": absolute(`/p/projects/${p.slug}#app`),
    name: p.name,
    url: p.live_link || absolute(`/p/projects/${p.slug}`),
    applicationCategory: /game/i.test(p.category || "") ? "GameApplication" : "WebApplication",
    operatingSystem: "Web",
    description: p.description || undefined,
    image: img ? absolute(img) : undefined,
    keywords: p.tags?.join(", "),
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
    ...(p.github ? { codeRepository: p.github } : {}),
    ...(p.created_at ? { dateCreated: p.created_at } : {}),
    ...(p.updated_at ? { dateModified: p.updated_at } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  };
}

export function projectListSchema(projects: Project[]) {
  return {
    "@type": "ItemList",
    name: `Web development and AI projects by ${site.alternateName}`,
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absolute(`/p/projects/${p.slug}`),
      name: p.name,
    })),
  };
}

export function postSchema(post: Post, extras: { wordCount: number; readingMinutes: number }) {
  const url = absolute(`/blogs/${post.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: absolute("/opengraph-image"),
    datePublished: post.created_at,
    dateModified: post.updated_at || post.created_at,
    author: { "@id": PERSON_ID, name: site.name, url: absolute("/p/about") },
    publisher: { "@id": PERSON_ID },
    keywords: splitList(post.keywords).join(", ") || undefined,
    wordCount: extras.wordCount,
    timeRequired: `PT${extras.readingMinutes}M`,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
