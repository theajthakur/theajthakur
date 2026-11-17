// Single source of truth for identity, contact details and SEO copy.
// Changing a value here updates every page, JSON-LD block, OG image and feed.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://dev.vijstack.com").replace(/\/$/, "");

export const site = {
  name: "Vijay Singh",
  alternateName: "Vijay Thakur",
  handle: "theajthakur",
  brand: "VIJSTACK",
  siteName: "Vijay Thakur Portfolio",
  jobTitle: "Full Stack Web Developer & AI Automation Engineer",
  shortRole: "Full-stack web & AI automation developer",
  // Kept close to the old title on purpose: it already ranks.
  defaultTitle: "Best Freelance Web Developer & AI Automation Specialist | Vijay Thakur",
  titleTemplate: "%s | Vijay Thakur",
  description:
    "Hire Vijay Thakur (Vijay Singh), a freelance Full Stack Web Developer and AI automation specialist in Greater Noida, Delhi NCR. Next.js and React apps, FastAPI and NestJS backends, LangChain agents and n8n workflows, delivered for clients worldwide at fair rates.",
  lede:
    "I build fast, secure web applications and the AI systems behind them: from Next.js frontends to LLM agents, RAG pipelines and n8n workflows that do real work.",
  email: "vijaysingh.handler@gmail.com",
  phone: "+919695146906",
  phoneDisplay: "+91 96951 46906",
  whatsapp:
    "https://wa.me/919695146906?text=" +
    encodeURIComponent("Hi Vijay, I'm interested in your web development and AI automation services. Let's connect!"),
  address: {
    locality: "Greater Noida",
    region: "Uttar Pradesh",
    district: "Gautam Buddha Nagar",
    postalCode: "201308",
    country: "IN",
    countryName: "India",
  },
  geo: { latitude: 28.5672, longitude: 77.5376 },
  areaServed: ["Greater Noida", "Noida", "Delhi NCR", "India", "Worldwide"],
  social: {
    github: "https://github.com/theajthakur",
    linkedin: "https://www.linkedin.com/in/theajthakur",
    instagram: "https://instagram.com/aj_thakur_rock",
    x: "https://x.com/xvijaythakur",
  },
  twitterHandle: "@xvijaythakur",
  availability: "Taking on new projects",
  locale: "en_IN",
  exploring: ["DevOps and cloud infrastructure", "Vector databases and embeddings", "Generative AI and agent systems"],
  keywords: [
    "best freelance web developer",
    "affordable website freelancer",
    "hire web developer",
    "Next.js developer freelancer",
    "React developer India",
    "n8n automation freelancer",
    "LangChain developer India",
    "AI automation engineer",
    "FastAPI Python developer",
    "NestJS developer",
    "Full Stack Developer in Greater Noida",
    "Full Stack Developer in Delhi NCR",
    "web development freelancer India",
    "SaaS developer freelancer",
    "Vijay Thakur",
    "Vijay Singh developer",
    "theajthakur",
  ],
} as const;

export const navLinks = [
  { href: "/p/projects", label: "Work" },
  { href: "/blogs", label: "Writing" },
  { href: "/p/about", label: "About" },
  { href: "/p/skills", label: "Stack" },
  { href: "/p/contact", label: "Contact" },
] as const;

export type Service = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  deliverables: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    id: "web-apps",
    name: "Web applications",
    summary: "Production Next.js and React apps that load fast, rank well and hold up under real traffic.",
    detail:
      "Marketing sites, SaaS dashboards, multi-tenant platforms and real-time apps. Server rendering and clean metadata come as standard, so search engines and AI assistants can read what you publish.",
    deliverables: ["Next.js / React frontends", "Admin panels and dashboards", "SEO and Core Web Vitals work", "Payments with Razorpay or Stripe"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "ai-automation",
    name: "AI agents and automation",
    summary: "LLM features that do actual work: agents that call your APIs, answer from your data and take orders.",
    detail:
      "Retrieval-augmented chat over your documents, agentic commerce flows, LangGraph multi-step agents and n8n workflows that remove manual busywork between your tools.",
    deliverables: ["RAG over your own data", "LangChain / LangGraph agents", "n8n workflow automation", "OpenAI, Gemini and Vertex AI integration"],
    stack: ["LangChain", "LangGraph", "n8n", "Vector databases"],
  },
  {
    id: "backends",
    name: "Backends and APIs",
    summary: "Typed, documented APIs with auth, roles and analytics, deployed with Docker and CI.",
    detail:
      "REST and GraphQL services in FastAPI, NestJS or Express, backed by PostgreSQL and Redis. I handle authentication, role-based access, background jobs and the deployment pipeline.",
    deliverables: ["FastAPI / NestJS / Express APIs", "PostgreSQL schema design", "Auth and role-based access", "Docker, GitHub Actions, AWS, GCP"],
    stack: ["FastAPI", "NestJS", "PostgreSQL", "Redis"],
  },
];

export const engagements = [
  {
    name: "Freelance projects",
    text: "Fixed-scope or contract work with a clear timeline, weekly demos and code you own outright.",
  },
  {
    name: "Startup collaboration",
    text: "Early-stage teams who need an MVP shipped quickly, with a foundation that will not need rewriting at seed.",
  },
  {
    name: "Full-time roles",
    text: "Open to joining a product team full-time to work on large-scale web or AI systems.",
  },
];

export const processSteps = [
  { name: "Discovery call", text: "A free 30-minute call to understand the problem, the users and what success looks like." },
  { name: "Proposal", text: "A written scope with milestones, a fixed quote or weekly rate, and the stack I recommend and why." },
  { name: "Build", text: "Short iterations with a live preview link you can click through, plus a weekly progress note." },
  { name: "Launch and support", text: "Deployment, analytics, SEO checks and a support window after go-live." },
];

export const faqs = [
  {
    q: "How much does a website or web app cost?",
    a: "Every project is quoted on its scope after a free discovery call. You get a written, fixed quote with milestones before any work starts, so there are no surprises.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I work remotely with clients across India and internationally, and schedule calls to suit your time zone.",
  },
  {
    q: "Can you add AI to an existing product?",
    a: "Yes. I regularly add chat over your own data, agent workflows that call your existing APIs, and n8n automations, without rebuilding the product you already have.",
  },
  {
    q: "Which technologies do you use?",
    a: "Next.js, React and TypeScript on the frontend; FastAPI, NestJS, Node.js and PHP on the backend; PostgreSQL, Redis and MongoDB for data; and LangChain, LangGraph, n8n and vector databases for AI work.",
  },
  {
    q: "Will my site be SEO-friendly?",
    a: "Yes. Every build ships with server rendering, structured data, a dynamic sitemap, social preview images and Core Web Vitals checks, the same setup this site uses.",
  },
  {
    q: "How do we get started?",
    a: "Send a message through the contact form or WhatsApp with a short description of what you need, and I will get back to you to book a call.",
  },
];
