"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { PageTitle, Panel, Spinner, api } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

type Data = {
  stats: { posts: number; projects: number; featured: number; messages: number; messages30d: number; timelines: number };
  chart: { name: string; posts: number; projects: number; messages: number }[];
  recentActivity: { id: string; type: string; title: string; href: string; created_at?: string }[];
};

export default function AnalyticsPage() {
  const [data, setData] = useState<Data | null>(null);
  useEffect(() => { api<Data>("/api/analytics").then(setData).catch((e) => toast.error(e.message)); }, []);
  if (!data) return <Spinner />;
  const s = data.stats;
  const cards = [
    { label: "Messages", value: s.messages, sub: `${s.messages30d} in the last 30 days`, href: "/dashboard/messages" },
    { label: "Projects", value: s.projects, sub: `${s.featured} featured`, href: "/dashboard/projects" },
    { label: "Posts", value: s.posts, sub: "Published articles", href: "/dashboard/blogs" },
    { label: "Timeline", value: s.timelines, sub: "Milestones", href: "/dashboard/timelines" },
  ];
  return (
    <>
      <PageTitle title="Analytics" intro="Content and enquiries this year. Visitor traffic lives in Vercel Analytics." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="rounded-2xl border border-rule bg-surface p-5 hover:border-ink transition-colors">
            <p className="note text-sm">{c.label}</p>
            <p className="font-display font-bold text-[2.6rem] leading-none mt-2 tnum">{c.value}</p>
            <p className="note text-sm mt-2">{c.sub}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <Panel className="p-5">
          <h2 className="font-semibold mb-4">Activity by month, {new Date().getFullYear()}</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.chart} margin={{ left: -20 }}>
                <CartesianGrid vertical={false} stroke="var(--rule)" />
                <XAxis dataKey="name" tick={{ fill: "var(--pencil)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: "var(--pencil)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: "var(--paper-2)" }} contentStyle={{ background: "var(--surface)", border: "1px solid var(--rule)", borderRadius: 10 }} />
                <Legend iconType="circle" />
                <Bar dataKey="messages" name="Messages" stackId="a" fill="var(--forest)" />
                <Bar dataKey="projects" name="Projects" stackId="a" fill="var(--teal)" />
                <Bar dataKey="posts" name="Posts" stackId="a" fill="var(--rule-strong)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel className="p-5">
          <h2 className="font-semibold mb-3">Recent activity</h2>
          {data.recentActivity.length ? (
            <ul className="divide-y divide-rule">
              {data.recentActivity.map((a) => (
                <li key={a.id} className="py-3">
                  <Link href={a.href} className="block hover:text-teal">
                    <span className="note text-xs">{a.type} · {formatDate(a.created_at, "short")}</span>
                    <span className="block font-medium truncate">{a.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="note">Nothing yet.</p>}
        </Panel>
      </div>
    </>
  );
}
