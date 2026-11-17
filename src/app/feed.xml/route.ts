import { getAllPosts } from "@/lib/data/posts";
import { SITE_URL, site } from "@/lib/site";

export const revalidate = 3600;
const esc = (s = "") => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const posts = await getAllPosts();
  const items = posts.map((p) => `
    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE_URL}/blogs/${p.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blogs/${p.slug}</guid>
      <description>${esc(p.description)}</description>
      ${p.created_at ? `<pubDate>${new Date(p.created_at).toUTCString()}</pubDate>` : ""}
      ${(p.keywords || "").split(",").map((k) => k.trim()).filter(Boolean).map((k) => `<category>${esc(k)}</category>`).join("")}
    </item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.alternateName)} — Writing</title>
    <link>${SITE_URL}/blogs</link>
    <description>Articles on web development, AI automation and SEO by ${esc(site.alternateName)}.</description>
    <language>en-in</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
