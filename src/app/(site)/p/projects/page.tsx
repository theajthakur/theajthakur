import type { Metadata } from "next";
import { getAllProjects } from "@/lib/data/projects";
import { graph, pageMetadata, projectListSchema } from "@/lib/seo";
import { PageHead } from "@/components/site/Breadcrumbs";
import { ProjectsBrowser } from "@/components/site/ProjectsBrowser";
import { JsonLd } from "@/components/site/JsonLd";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const projects = await getAllProjects();
  const names = projects.slice(0, 5).map((p) => p.name).join(", ");
  return pageMetadata({
    title: "Projects & Portfolio | Best Freelance Web Developer",
    description: `Projects by Vijay Thakur, freelance full-stack and AI developer: ${names} and more. Real products built with Next.js, FastAPI, NestJS, PostgreSQL and LLMs.`,
    path: "/p/projects",
    keywords: [...projects.map((p) => p.name), "Next.js projects", "AI projects portfolio", "freelance developer projects", "Vijay Thakur projects"],
  });
}

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  return (
    <>
      <JsonLd data={graph(projectListSchema(projects))} />
      <PageHead
        crumbs={[{ name: "Projects", path: "/p/projects" }]}
        title="Projects"
        intro="Products I have designed, built and shipped: AI commerce, discovery platforms with thousands of users, real-time games and developer tools."
      />
      <ProjectsBrowser projects={projects} />
      <div className="h-16" />
    </>
  );
}
