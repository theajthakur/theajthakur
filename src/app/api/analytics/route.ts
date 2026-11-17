import { requireAdmin } from "@/lib/auth";
import { ok } from "@/lib/api";
import { getAllPosts } from "@/lib/data/posts";
import { getAllProjects } from "@/lib/data/projects";
import { getAllTimelines } from "@/lib/data/timelines";
import { getAllMessages } from "@/lib/data/messages";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await requireAdmin(); if (denied) return denied;
  const [posts, projects, timelines, messages] = await Promise.all([getAllPosts(), getAllProjects(), getAllTimelines(), getAllMessages()]);

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const year = new Date().getFullYear();
  const chart = months.map((name) => ({ name, posts: 0, projects: 0, messages: 0 }));
  const bump = (d: string | undefined, k: "posts" | "projects" | "messages") => {
    if (!d) return; const dt = new Date(d); if (dt.getFullYear() === year) chart[dt.getMonth()][k] += 1;
  };
  posts.forEach((p) => bump(p.created_at, "posts"));
  projects.forEach((p) => bump(p.created_at, "projects"));
  messages.forEach((m) => bump(m.created_at, "messages"));

  const thirty = Date.now() - 30 * 864e5;
  const recentActivity = [
    ...posts.slice(0, 4).map((p) => ({ id: `post-${p.id}`, type: "Post", title: p.title, href: `/blogs/${p.slug}`, created_at: p.created_at })),
    ...projects.slice(0, 4).map((p) => ({ id: `project-${p.id}`, type: "Project", title: p.name, href: `/p/projects/${p.slug}`, created_at: p.created_at })),
    ...messages.slice(0, 4).map((m) => ({ id: `msg-${m.id}`, type: "Message", title: `${m.name} wrote in`, href: "/dashboard/messages", created_at: m.created_at })),
  ].sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()).slice(0, 8);

  return ok({
    stats: {
      posts: posts.length,
      projects: projects.length,
      featured: projects.filter((p) => p.featured).length,
      messages: messages.length,
      messages30d: messages.filter((m) => new Date(m.created_at).getTime() > thirty).length,
      timelines: timelines.length, // the old site hard-coded 5 here
    },
    chart,
    recentActivity,
  });
}
