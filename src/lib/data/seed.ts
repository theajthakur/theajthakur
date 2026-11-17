// Used ONLY when Supabase env vars are missing (local preview / first run).
// Project copy comes from the old repo README and projects schema.
// Timeline and post entries are placeholders so layouts can be previewed; production reads from Supabase.
import type { Post, Project, Timeline } from "./types";

export const seedProjects: Project[] = [
  {
    id: "seed-shopagent",
    name: "ShopAgent",
    slug: "shopagent",
    category: "AI Growth & Agentic Commerce",
    description:
      "An AI-native commerce layer that makes existing merchant APIs transactable by AI buyers. It handles product discovery, cart management, addresses, order placement and Razorpay payments through natural-language conversation, without merchants rebuilding their commerce stack.",
    tags: ["Next.js", "FastAPI", "Python", "SQLAlchemy", "PostgreSQL", "Google Gemini", "Razorpay", "Clerk", "Docker", "GitHub Actions", "GCP"],
    thumbnail: ["shopagent.png"],
    featured: true,
    priority: 10,
    created_at: "2026-03-01T00:00:00Z",
  },
  {
    id: "seed-oppskills",
    name: "Oppskills",
    slug: "oppskills",
    category: "Full-Stack Discovery Platform",
    description:
      "An opportunity discovery platform for events and hackathons serving 10,000+ users, with analytics aggregation, custom authentication and streamlined discovery.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Redis", "TypeScript", "LLMs", "RAG"],
    thumbnail: ["oppskills.png"],
    live_link: "https://oppskills.com",
    featured: true,
    priority: 9,
    created_at: "2026-01-15T00:00:00Z",
  },
  {
    id: "seed-snake",
    name: "Snake & Ladder Multiplayer",
    slug: "snake-ladder-multiplayer",
    category: "Real-Time Multiplayer Game",
    description:
      "A web multiplayer take on Snake & Ladder with server-authoritative gameplay, secure turn validation, lobby creation, room sharing and synchronised play.",
    tags: ["Next.js", "FastAPI", "Python", "Tailwind CSS", "REST API"],
    thumbnail: ["snake-ladder.png"],
    live_link: "https://www.snakeladder.me",
    featured: true,
    priority: 8,
    created_at: "2025-11-10T00:00:00Z",
  },
  {
    id: "seed-leetalysis",
    name: "Leetalysis",
    slug: "leetalysis",
    category: "LeetCode Analytics Tool",
    description:
      "LeetCode analytics for exploring public activity, recent submissions, verdicts and solutions, with bulk CSV-based tracking for mentors and coding groups.",
    tags: ["Next.js", "TypeScript", "GraphQL", "LeetCode API", "Tailwind CSS"],
    thumbnail: ["leetalysis.png"],
    live_link: "https://leetalysis.vercel.app",
    priority: 7,
    created_at: "2025-08-20T00:00:00Z",
  },
  {
    id: "seed-ponion",
    name: "Ponion",
    slug: "ponion",
    category: "Multi-tenant Food SaaS",
    description:
      "A multi-tenant food discovery and ordering platform with a customer app, a restaurant management portal and a super-admin dashboard.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    thumbnail: ["ponion.png"],
    live_link: "https://ponion.vercel.app",
    priority: 6,
    created_at: "2025-06-05T00:00:00Z",
  },
  {
    id: "seed-xp",
    name: "XP URL Shortener",
    slug: "xp-url-shortener",
    category: "Developer Utility",
    description:
      "A Windows XP-inspired experience with a GTA-style parody interface wrapped around a high-performance URL shortener on FastAPI, PostgreSQL and Redis.",
    tags: ["FastAPI", "PostgreSQL", "Redis", "React"],
    thumbnail: ["url-shortener.png"],
    live_link: "https://shortener-xp.vercel.app",
    priority: 5,
    created_at: "2025-03-12T00:00:00Z",
  },
];

export const seedTimelines: Timeline[] = [
  { id: "t1", title: "2026", heading: "Shipped ShopAgent", description: "Placeholder entry for local preview.", icon: "ShoppingCart", sort_date: "2026-03-01" },
  { id: "t2", title: "2026", heading: "Oppskills crosses 10,000 users", description: "Placeholder entry for local preview.", icon: "Rocket", sort_date: "2026-01-15" },
  { id: "t3", title: "2025", heading: "Real-time multiplayer game", description: "Placeholder entry for local preview.", icon: "Cpu", sort_date: "2025-11-10" },
];

export const seedPosts: Post[] = [
  {
    id: 1,
    title: "Sample article for local preview",
    slug: "sample-article",
    description: "This placeholder appears only when Supabase is not configured. Your real posts load from the database.",
    keywords: "Next.js, SEO",
    created_at: "2026-10-01T00:00:00Z",
    content:
      "## Why this exists\n\nThis post lets you preview the article layout before connecting Supabase.\n\n## Code blocks\n\n```ts\nexport const greet = (name: string) => `Hello, ${name}`;\n```\n\n## Tables\n\n| Feature | Status |\n| --- | --- |\n| SSR | Yes |\n| JSON-LD | Yes |\n\n> Quotes render like this.\n\n### A smaller heading\n\nRegular paragraph text with a [link](https://github.com/theajthakur).",
  },
];
