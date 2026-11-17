import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/data/posts";
import { pageMetadata, graph, absolute, PERSON_ID } from "@/lib/seo";
import { splitList } from "@/lib/utils";
import { PageHead } from "@/components/site/Breadcrumbs";
import { PostList } from "@/components/site/PostList";
import { JsonLd } from "@/components/site/JsonLd";

type Props = { searchParams: Promise<{ q?: string; tag?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q, tag } = await searchParams;
  return pageMetadata({
    title: tag ? `Articles about ${tag}` : "Blog & Articles",
    description: "Articles on web development, AI automation, full-stack architecture and technical SEO by Vijay Thakur.",
    path: "/blogs",
    noindex: Boolean(q || tag), // filtered views shouldn't compete with the main listing
  });
}

export default async function BlogsPage({ searchParams }: Props) {
  const { q = "", tag = "" } = await searchParams;
  const posts = await getAllPosts();
  const tags = [...new Set(posts.flatMap((p) => splitList(p.keywords)))].slice(0, 14);
  const s = q.toLowerCase();
  const shown = posts.filter((p) =>
    (!tag || splitList(p.keywords).some((k) => k.toLowerCase() === tag.toLowerCase())) &&
    (!s || [p.title, p.description, p.keywords].some((v) => v?.toLowerCase().includes(s))));

  return (
    <>
      <JsonLd data={graph({ "@type": "Blog", "@id": absolute("/blogs#blog"), url: absolute("/blogs"), name: "Writing by Vijay Thakur", author: { "@id": PERSON_ID },
        blogPost: posts.slice(0, 20).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absolute(`/blogs/${p.slug}`), datePublished: p.created_at })) })} />
      <PageHead crumbs={[{ name: "Writing", path: "/blogs" }]} title="Writing"
        intro="Notes and guides on full-stack development, AI automation and building for search." />
      <div className="wrap pb-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-y border-rule py-4">
          <form action="/blogs" role="search" className="w-full md:max-w-md">
            <label htmlFor="q" className="sr-only">Search articles</label>
            <input id="q" name="q" defaultValue={q} placeholder="Search articles" className="field !rounded-full" type="search" />
          </form>
          {!!tags.length && (
            <div className="rail"><div className="flex gap-2">
              <Link href="/blogs" className="chip" aria-current={!tag ? "true" : undefined}>All</Link>
              {tags.map((t) => <Link key={t} href={`/blogs?tag=${encodeURIComponent(t)}`} className="chip" aria-current={tag === t ? "true" : undefined}>{t}</Link>)}
            </div></div>
          )}
        </div>
        <div className="mt-10">
          {shown.length ? <PostList posts={shown} headingLevel="h2" /> : (
            <div className="py-20 text-center">
              <p className="text-xl font-semibold">{posts.length ? "No articles match that search." : "The first article is on its way."}</p>
              {posts.length > 0 && <Link href="/blogs" className="btn btn-line mt-6">Show all articles</Link>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
