"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";
import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "./BrandIcons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <div aria-hidden className="fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur-md" style={{ height: "env(safe-area-inset-top, 0px)" }} />
      <header
        className={`sticky z-40 transition-[background-color,border-color] duration-200 border-b ${
          scrolled || open ? "bg-paper/85 backdrop-blur-md border-rule" : "bg-transparent border-transparent"
        }`}
        style={{ top: "env(safe-area-inset-top, 0px)" }}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 btn btn-solid">Skip to content</a>
        <div className="wrap flex h-16 md:h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label={`${site.name}, home`}>
            <Image src="/brand/logo.png" alt="" width={36} height={36} className="rounded-full" priority />
            <span className="font-display text-[1.05rem] font-bold tracking-tight" style={{ fontVariationSettings: '"wdth" 120' }}>
              {site.name}
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`relative px-3.5 py-2 rounded-full text-[0.975rem] transition-colors ${
                      isActive(l.href) ? "text-ink font-semibold" : "text-pencil hover:text-ink"
                    }`}
                  >
                    {l.label}
                    {isActive(l.href) && <span aria-hidden className="absolute left-3.5 right-3.5 bottom-1 h-[3px] rounded-full bg-cyan" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Link href="/p/hire" className="btn btn-solid hidden sm:inline-flex !min-h-10 !py-2 !px-4">Hire me</Link>
            <button
              type="button"
              className="lg:hidden grid place-items-center size-10 rounded-full hover:bg-paper-2"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-paper overflow-y-auto"
        style={{ top: "calc(env(safe-area-inset-top, 0px) + 4rem)" }}
      >
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col pt-6 pb-10">
          <ul className="border-t border-rule">
            {[{ href: "/", label: "Home" }, ...navLinks, { href: "/p/hire", label: "Hire me" }].map((l) => (
              <li key={l.href} className="border-b border-rule">
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className="flex items-center justify-between py-4 display text-[2rem]"
                >
                  {l.label}
                  {pathname === l.href && <span aria-hidden className="size-2.5 rounded-full bg-cyan" />}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10 space-y-5">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-solid w-full">
              <WhatsAppIcon size={18} /> Message on WhatsApp
            </a>
            <div className="flex justify-center gap-2 text-pencil">
              <Social />
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}

export function Social({ size = 20 }: { size?: number }) {
  const items = [
    { href: site.social.github, label: "GitHub", Icon: GitHubIcon },
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: site.social.x, label: "X (Twitter)", Icon: XIcon },
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  ];
  return (
    <>
      {items.map(({ href, label, Icon }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer me" aria-label={label} title={label}
          className="grid place-items-center size-11 rounded-full hover:text-ink hover:bg-paper-2 transition-colors">
          <Icon size={size} />
        </a>
      ))}
    </>
  );
}
