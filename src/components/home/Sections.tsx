import Link from "next/link";
import { services } from "@/lib/site";
import { skillCategories, skills } from "@/lib/skills";
import type { Post, Project, Timeline } from "@/lib/data/types";
import { WorkIndex } from "@/components/site/WorkIndex";
import { TimelineList } from "@/components/site/TimelineList";
import { PostList } from "@/components/site/PostList";
import { LevelMarks } from "@/components/site/LevelMarks";

function Block({ id, title, note, children }: { id: string; title: string; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <div className="wrap margin-grid">
        <div className="margin-note">
          <h2 id={`${id}-title`} className="h-section">{title}</h2>
          {note && <div className="note mt-3 max-w-[26ch]">{note}</div>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <Block id="services" title="What I do" note={<Link href="/p/hire" className="ink-link">How we would work together</Link>}>
      <div className="grid gap-10 md:grid-cols-3 md:gap-8">
        {services.map((s) => (
          <article key={s.id}>
            <h3 className="text-[1.35rem] font-semibold leading-snug">
              <Link href={`/p/hire#${s.id}`} className="ink-link !no-underline hover:!underline">{s.name}</Link>
            </h3>
            <p className="mt-3 text-pencil">{s.summary}</p>
            <p className="stack-line mt-4">{s.stack.map((t) => <span key={t}>{t}</span>)}</p>
          </article>
        ))}
      </div>
    </Block>
  );
}

export function SelectedWork({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  return (
    <Block id="work" title="Selected work" note={<Link href="/p/projects" className="ink-link">All projects</Link>}>
      <WorkIndex projects={projects.slice(0, 5)} />
    </Block>
  );
}

export function StackSummary() {
  return (
    <Block id="stack" title="Stack" note={<>Ticks show depth, from familiar to expert. <Link href="/p/skills" className="ink-link">Explore the stack map</Link></>}>
      <dl className="divide-y divide-rule border-y border-rule">
        {skillCategories.map((cat) => (
          <div key={cat} className="grid md:grid-cols-[11rem_1fr] gap-x-6 gap-y-2 py-4">
            <dt className="font-semibold">{cat}</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-2">
              {skills.filter((s) => s.category === cat).map((s) => (
                <span key={s.name} className="inline-flex items-center gap-2 text-pencil">
                  <span className="text-ink">{s.name}</span> <LevelMarks level={s.level} />
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  );
}

export function Journey({ items }: { items: Timeline[] }) {
  if (!items.length) return null;
  return (
    <Block id="journey" title="Journey" note="Milestones, launches and the things I learned along the way.">
      <TimelineList items={items} />
    </Block>
  );
}

export function LatestWriting({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  return (
    <Block id="writing" title="Writing" note={<Link href="/blogs" className="ink-link">All articles</Link>}>
      <PostList posts={posts.slice(0, 3)} />
    </Block>
  );
}
