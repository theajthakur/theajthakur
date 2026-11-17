import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Journey, LatestWriting, SelectedWork, Services, StackSummary } from "@/components/home/Sections";
import { getAllProjects } from "@/lib/data/projects";
import { getAllPosts } from "@/lib/data/posts";
import { getAllTimelines } from "@/lib/data/timelines";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  ...pageMetadata({ description: site.description, path: "/" }),
  title: { absolute: site.defaultTitle },
};

export default async function HomePage() {
  const [projects, posts, timelines] = await Promise.all([getAllProjects(), getAllPosts(), getAllTimelines()]);
  return (
    <>
      <Hero />
      <Services />
      <SelectedWork projects={projects} />
      <StackSummary />
      <Journey items={timelines} />
      <LatestWriting posts={posts} />
    </>
  );
}
