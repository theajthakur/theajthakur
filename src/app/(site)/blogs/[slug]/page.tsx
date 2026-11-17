import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/data/posts";
import { getAllProjects } from "@/lib/data/projects";
import { readingStats, tableOfContents } from "@/lib/markdown";
import { absolute, graph, pageMetadata, postSchema } from "@/lib/seo";
import { formatDate, splitList, truncate } from "@/lib/utils";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Markdown } from "@/components/site/Markdown";
import { JsonLd } from "@/components/site/JsonLd";
import { PostList } from "@/components/site/PostList";
import { LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/site/BrandIcons";

export const revalidate = 3600;
export const dynamicParams = true;
type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const tags = splitList(post.keywords);
  return pageMetadata({
    title: post.title,
    description: truncate(post.description),
    path: `/blogs/${post.slug}`,
    type: "article",
    publishedTime: post.created_at,
    modifiedTime: post.updated_at || post.created_at,
    tags,
    keywords: tags,
  });
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const [posts, projects] = await Promise.all([getAllPosts(), getAllProjects()]);
  const stats = readingStats(post.content);
  const toc = tableOfContents(post.content);
  const tags = splitList(post.keywords);
  const idx = posts.findIndex((p) => p.slug === post.slug);
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const featured = projects.find((p) => p.featured) || projects[0];
  const url = absolute(`/blogs/${post.slug}`);
  const share = [
    { label: "Share on X", href: `https://x.com/intent/post?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}&via=${site.twitterHandle.slice(1)}`, Icon: XIcon },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, Icon: LinkedInIcon },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`, Icon: WhatsAppIcon },
  ];

  return (
    <article>
      <JsonLd data={graph(postSchema(post, { wordCount: stats.words, readingMinutes: stats.minutes }))} />
      <header className="wrap pt-8 md:pt-12 pb-10">
        <Breadcrumbs items={[{ name: "Writing", path: "/blogs" }, { name: post.title, path: `/blogs/${post.slug}` }]} />
        <h1 className="mt-8 md:mt-12 font-display font-bold text-[clamp(2.25rem,1.4rem+3.6vw,4.75rem)] leading-[1.02] tracking-[-0.025em] max-w-[22ch]" style={{ fontVariationSettings: '"wdth" 115' }}>
          {post.title}
        </h1>
        <p className="lede mt-6 text-pencil !max-w-[52ch]">{post.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 note">
          <span>By <Link href="/p/about" className="ink-link text-ink" rel="author">{site.name}</Link></span>
          <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
          {post.updated_at && post.updated_at.slice(0, 10) !== post.created_at?.slice(0, 10) && (
            <span>Updated <time dateTime={post.updated_at}>{formatDate(post.updated_at)}</time></span>
          )}
          <span>{stats.minutes} min read</span>
        </div>
      </header>

      <div className="wrap grid gap-12 border-t border-rule pt-12 lg:grid-cols-[minmax(0,1fr)_16rem] xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0 max-w-[44rem]">
          <Markdown content={post.content} />
          {!!tags.length && (
            <ul className="mt-14 flex flex-wrap gap-2" aria-label="Topics">
              {tags.map((t) => <li key={t}><Link href={`/blogs?tag=${encodeURIComponent(t)}`} className="chip">{t}</Link></li>)}
            </ul>
          )}
          <nav aria-label="Previous and next articles" className="mt-12 grid gap-4 sm:grid-cols-2 border-t border-rule pt-8">
            {posts[idx + 1] ? <Link href={`/blogs/${posts[idx + 1].slug}`} className="group"><span className="note text-sm">Older</span><span className="block font-semibold group-hover:text-teal">{posts[idx + 1].title}</span></Link> : <span />}
            {idx > 0 && <Link href={`/blogs/${posts[idx - 1].slug}`} className="group sm:text-right"><span className="note text-sm">Newer</span><span className="block font-semibold group-hover:text-teal">{posts[idx - 1].title}</span></Link>}
          </nav>
        </div>

        <aside className="lg:sticky lg:top-28 self-start space-y-10 max-lg:order-first max-lg:border-b max-lg:border-rule max-lg:pb-8">
          {toc.length > 1 && (
            <nav aria-label="On this page">
              <p className="font-semibold mb-3">On this page</p>
              <ol className="space-y-2 note text-[0.95rem] border-l border-rule">
                {toc.map((t) => (
                  <li key={t.id} className={t.depth === 3 ? "pl-7" : "pl-4"}>
                    <a href={`#${t.id}`} className="hover:text-ink transition-colors block leading-snug">{t.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="max-lg:hidden">
            <p className="font-semibold mb-3">Share</p>
            <div className="flex -ml-2 text-pencil">
              {share.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} title={label} className="grid place-items-center size-10 rounded-full hover:bg-paper-2 hover:text-ink"><Icon size={18} /></a>
              ))}
            </div>
          </div>
          {featured && (
            <div className="max-lg:hidden border-t border-rule pt-8">
              <p className="note text-sm">Featured project</p>
              <Link href={`/p/projects/${featured.slug}`} className="group block mt-1">
                <span className="block font-semibold text-lg group-hover:text-teal">{featured.name}</span>
                <span className="block note text-[0.95rem] mt-1 line-clamp-3">{featured.description}</span>
              </Link>
            </div>
          )}
        </aside>
      </div>

      {!!others.length && (
        <section className="section mt-20" aria-labelledby="more-t">
          <div className="wrap margin-grid">
            <div className="margin-note"><h2 id="more-t" className="h-section">Keep reading</h2></div>
            <PostList posts={others} />
          </div>
        </section>
      )}
    </article>
  );
}
