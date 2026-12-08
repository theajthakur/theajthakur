# Vijay Singh — portfolio v2

A from-scratch rebuild of [theajthakur/theajthakur](https://github.com/theajthakur/theajthakur) on Next.js 16. Same Supabase database, same URLs, same admin features — new design, fixed security, and a much deeper SEO setup.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in Supabase + Cloudinary keys (same values as the old site)
npm run dev                  # http://localhost:3000
```

Without Supabase keys the site still runs, using sample data from `src/lib/data/seed.ts`, so you can preview the design. Sample timeline entries and the sample article are placeholders and never appear once Supabase is connected.

## Deploying (Vercel)

1. Push this folder to a repo and import it in Vercel.
2. Add every variable from `.env.example`. **`SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_EMAILS` are important**: writes are now admin-only and checked against `ADMIN_EMAILS`.
3. Set `NEXT_PUBLIC_SITE_URL` to your live domain (no trailing slash). Every canonical, sitemap entry, social card and structured-data URL comes from it.
4. Optional: add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and resubmit `/sitemap.xml` in Search Console.

No database migration is needed. `supabase/schema.sql` documents the tables and has one optional column (`posts.updated_at`) plus recommended Row Level Security.

## Editing content

| What | Where |
| --- | --- |
| Name, contact details, services, FAQ, process, SEO title and keywords | `src/lib/site.ts` |
| Skills, levels, icons | `src/lib/skills.tsx` |
| Projects, posts, timeline, messages | `/dashboard` (sign in at `/login`) |
| Colours and type | tokens at the top of `src/app/globals.css` |

## What was fixed from the old site

**Security**
- Every create/update/delete API route (projects, posts, timelines, messages, image upload) had **no auth check** and ran with the service-role key. All now require a signed-in admin (`requireAdmin()` in `src/lib/auth.ts`), and the proxy guards `/dashboard`.
- `GET /api/messages` was **public** — anyone could download every contact submission with phone numbers. Now admin-only.
- Uploads are type- and size-checked; the contact form has validation, a honeypot and a rate limit.
- Security headers (HSTS, nosniff, frame and referrer policies) on every response.

**SEO bugs**
- Sitemap listed `/p/projects/{slug}` pages that didn't exist (404s). Those pages now exist, each with its own metadata, social card and `SoftwareApplication` schema.
- Projects were fetched in the browser, so crawlers saw an empty skeleton. Everything now renders on the server.
- `og-image.png` was a 476×746 portrait declared as 1200×630. Every page now gets a generated 1200×630 card.
- Blog pages fell back to a different domain than the rest of the site. One `SITE_URL` drives everything.
- Editing a project's name silently changed its URL. Slugs now stay put unless you change them on purpose.
- `/resume` was a redirect, so its metadata never reached Google. It's now an indexable page with the PDF one click away.
- Empty web-manifest name; conflicting static and dynamic `robots.txt` / `sitemap.xml`; 5 MB hero image (now ~190 KB).

## SEO features

- Per-page titles, descriptions, canonicals, Open Graph and Twitter tags from one helper (`src/lib/seo.ts`). The homepage keeps your existing, already-ranking title.
- Structured data: `Person`, `WebSite` with site search, `ProfessionalService` (address, geo, hours, offer catalogue), `Service`, `FAQPage`, `BlogPosting` (word count, reading time, modified date), `SoftwareApplication`, `ItemList`, `ProfilePage`, `ContactPage` and `BreadcrumbList` on every inner page.
- Dynamic sitemap with image entries, RSS feed at `/feed.xml`, and `/llms.txt` so AI assistants and answer engines can summarise you accurately.
- Local SEO: consistent name/address/phone in the footer and schema, plus geo meta tags for Greater Noida.
- Performance: static generation with hourly revalidation (instant refresh when you save in the dashboard), self-hosted subset fonts, AVIF/WebP images, and no animation libraries.
- Old URLs like `/projects`, `/about`, `/blog/:slug` 301-redirect to the current ones.

## Feature map (old → new)

| Old | New |
| --- | --- |
| Hero, skills, timeline on home | Name-as-hero with portrait, services, work index with cursor previews, stack, journey, latest writing |
| `/p/projects` + ⌘K search modal | Server-rendered projects, ⌘K / `/` palette with keyboard navigation, technology filters |
| — | `/p/projects/[slug]` detail pages with related projects |
| `/p/skills` graph + grid view | Map view (no React Flow dependency) + list view, category filters, proficiency ticks |
| `/p/about`, `/p/hire`, `/p/contact` | Rewritten with real copy, process, FAQ, honeypot-protected form, WhatsApp |
| `/blogs`, `/blogs/[slug]` | Search, topic tags, table of contents, reading time, share links, prev/next, YouTube embeds |
| Dashboard: analytics, messages, blogs, projects, timelines | All kept. Adds sign-out, CSV export, WhatsApp reply, multi-image ordering, Google result preview, slug safety |
| Light theme | Light and dark, following the system with a toggle |

## Stack

Next.js 16.4.5 (App Router, `proxy.ts`), React 19, Tailwind CSS 4, Supabase, Cloudinary, Recharts, react-markdown, @uiw/react-md-editor, react-easy-crop, sugar-high, Zod 4.
