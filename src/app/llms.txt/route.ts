import { getAllPosts } from "@/lib/data/posts";
import { getAllProjects } from "@/lib/data/projects";
import { SITE_URL, faqs, services, site } from "@/lib/site";

export const revalidate = 3600;

// llms.txt: a plain-text summary that AI assistants and answer engines can read cheaply.
export async function GET() {
  const [projects, posts] = await Promise.all([getAllProjects(), getAllPosts()]);
  const body = `# ${site.name} (${site.alternateName})

> ${site.jobTitle} based in ${site.address.locality}, Delhi NCR, India. ${site.lede}

Contact: ${site.email} · WhatsApp ${site.phoneDisplay} · ${SITE_URL}/p/contact
Availability: ${site.availability}. Works remotely with clients worldwide.

## Services
${services.map((s) => `- [${s.name}](${SITE_URL}/p/hire#${s.id}): ${s.summary}`).join("\n")}

## Projects
${projects.map((p) => `- [${p.name}](${SITE_URL}/p/projects/${p.slug}): ${p.category ? p.category + ". " : ""}${(p.description || "").split(". ")[0]}. Stack: ${(p.tags || []).join(", ")}`).join("\n")}

## Writing
${posts.map((p) => `- [${p.title}](${SITE_URL}/blogs/${p.slug}): ${p.description}`).join("\n") || "- No articles yet."}

## Frequently asked
${faqs.map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Profiles
- GitHub: ${site.social.github}
- LinkedIn: ${site.social.linkedin}
- X: ${site.social.x}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
