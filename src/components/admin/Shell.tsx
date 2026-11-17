"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BarChart2, Clock, ExternalLink, FileText, FolderKanban, LogOut, Menu, MessageSquare, X } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { cn } from "@/lib/utils";

const items = [
  { title: "Analytics", href: "/dashboard/analytics", icon: BarChart2 },
  { title: "Messages", href: "/dashboard/messages", icon: MessageSquare },
  { title: "Posts", href: "/dashboard/blogs", icon: FileText },
  { title: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { title: "Timeline", href: "/dashboard/timelines", icon: Clock },
];

export function Shell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  async function signOut() {
    await createClient().auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const nav = (
    <nav aria-label="Dashboard" className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-3 px-5 h-16 border-b border-rule">
        <Image src="/brand/logo.png" alt="" width={30} height={30} className="rounded-full" />
        <span className="font-display font-bold" style={{ fontVariationSettings: '"wdth" 118' }}>Dashboard</span>
      </Link>
      <ul className="flex-1 space-y-1 p-3">
        {items.map(({ title, href, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? "page" : undefined}
                className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors", active ? "bg-ink text-paper font-semibold" : "text-pencil hover:bg-paper-2 hover:text-ink")}>
                <Icon size={18} /> {title}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-rule p-3 space-y-1">
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-pencil hover:bg-paper-2 hover:text-ink"><ExternalLink size={18} /> View site</a>
        <button type="button" onClick={signOut} className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-pencil hover:bg-paper-2 hover:text-ink"><LogOut size={18} /> Sign out</button>
        <div className="flex items-center justify-between px-3 pt-2">
          <span className="note text-xs truncate" title={email}>{email}</span>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-dvh bg-paper">
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 border-r border-rule bg-surface z-30">{nav}</aside>
      <header className="lg:hidden sticky top-0 z-30 flex h-14 items-center justify-between border-b border-rule bg-surface px-4">
        <span className="font-display font-bold">Dashboard</span>
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full hover:bg-paper-2"><Menu size={20} /></button>
      </header>
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative w-72 max-w-[85vw] bg-surface border-r border-rule">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full hover:bg-paper-2"><X size={20} /></button>
            {nav}
          </div>
        </div>
      )}
      <main className="lg:pl-64"><div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div></main>
    </div>
  );
}
