import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { skills } from "@/lib/skills";
import { PageHead } from "@/components/site/Breadcrumbs";
import { SkillsExplorer } from "@/components/site/SkillsExplorer";
import { JsonLd } from "@/components/site/JsonLd";
import { PERSON_ID } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tech Stack & Skills | AI & Full Stack Developer",
  description: "The tools Vijay Thakur builds with: JavaScript, TypeScript, Python, Next.js, React, Node.js, NestJS, FastAPI, PostgreSQL, Redis, MongoDB, Docker, LangChain, n8n, RAG and vector databases.",
  path: "/p/skills",
  keywords: ["Vijay Thakur skills", "developer tech stack", "Next.js expert", "FastAPI developer", "n8n workflow developer", "LangChain developer"],
});

export default function SkillsPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Technical skills", author: { "@id": PERSON_ID },
        itemListElement: skills.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "DefinedTerm", name: s.name, description: s.description, inDefinedTermSet: s.category } })) }} />
      <PageHead crumbs={[{ name: "Stack", path: "/p/skills" }]} title="Stack"
        intro="Every tool I reach for, grouped by where it lives in a product. Ticks show how deeply I know each one." />
      <SkillsExplorer />
    </>
  );
}
