import type { ComponentType, SVGProps } from "react";
import {
  AWS, CPlusPlus, Django, Docker, ExpressJsDark, FastAPI, Git, GoogleCloud, GraphQL, JavaScript, Linux, MongoDB,
  MySQL, NestJS, NextJs, NodeJs, OpenAI, PHP, PostgreSQL, Python, React as ReactIcon, Redis, Redux, TailwindCSS,
  TypeScript,
} from "developer-icons";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };
type Icon = ComponentType<IconProps>;

const line = (children: React.ReactNode): Icon =>
  function LineIcon({ size = 24, ...p }) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8}
        strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>{children}</svg>
    );
  };

const SeoIcon = line(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" /></>);
const VectorDbIcon = line(<><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" /><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></>);
const N8nIcon = line(<><circle cx="4.5" cy="12" r="2" /><circle cx="12" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><circle cx="19.5" cy="12" r="2" /><path d="M6.4 11 10.2 7M6.4 13l3.8 4M13.8 7l3.8 4M13.8 17l3.8-4" /></>);
const LangchainIcon = line(<><path d="M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 0 1 0 10h-2M8 12h8" /></>);
const LanggraphIcon = line(<><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><circle cx="12" cy="6" r="2" /><path d="M11 8 7 16M13 8l4 8M8 18h8" /></>);
const RagIcon = line(<><path d="M4 6h10M4 10h10M4 14h6" /><rect x="13" y="13" width="8" height="8" rx="2" /><path d="M10 18H4" /></>);
const VertexIcon = line(<><path d="M12 3 21 20H3z" /><circle cx="12" cy="14" r="2.5" /></>);
const EmbeddingsIcon = line(<><path d="M3 3v18h18" /><circle cx="8" cy="14" r="1.3" /><circle cx="11" cy="10" r="1.3" /><circle cx="15" cy="13" r="1.3" /><circle cx="18" cy="7" r="1.3" /></>);

export type SkillLevel = 1 | 2 | 3 | 4;
export const levelText: Record<SkillLevel, string> = { 1: "Familiar", 2: "Working knowledge", 3: "Advanced", 4: "Expert" };

export type SkillCategory = "Languages" | "Frontend" | "Backend" | "Databases" | "DevOps" | "AI & Automation";
export const skillCategories: SkillCategory[] = ["Languages", "Frontend", "Backend", "Databases", "DevOps", "AI & Automation"];

export const categoryText: Record<SkillCategory, string> = {
  Languages: "The languages I write production code in, typed wherever possible.",
  Frontend: "Frameworks and styling systems for fast, accessible interfaces.",
  Backend: "Runtimes and frameworks for APIs, auth and background work.",
  Databases: "Relational, document, cache and vector storage.",
  DevOps: "Containers, cloud hosting, CI/CD and server administration.",
  "AI & Automation": "LLM orchestration, retrieval, agents and workflow automation.",
};

export type Skill = {
  name: string;
  level: SkillLevel;
  category: SkillCategory;
  description: string;
  icon: Icon;
  /** Monochrome black brand marks that need inverting in dark mode */
  mono?: boolean;
};

export const skills: Skill[] = [
  { name: "JavaScript", icon: JavaScript, level: 4, category: "Languages", description: "Core language for modern web development." },
  { name: "TypeScript", icon: TypeScript, level: 4, category: "Languages", description: "Typed JavaScript that keeps large codebases safe to change." },
  { name: "Python", icon: Python, level: 3, category: "Languages", description: "Backend services, scripting and machine-learning work." },
  { name: "C++", icon: CPlusPlus, level: 2, category: "Languages", description: "Systems programming and competitive problem solving." },
  { name: "Next.js", icon: NextJs, level: 4, category: "Frontend", description: "Production React framework with server rendering and static generation.", mono: true },
  { name: "React", icon: ReactIcon, level: 4, category: "Frontend", description: "Component-based UI library for complex interfaces." },
  { name: "Tailwind CSS", icon: TailwindCSS, level: 4, category: "Frontend", description: "Utility-first CSS for building custom designs quickly." },
  { name: "Redux", icon: Redux, level: 2, category: "Frontend", description: "Predictable state management for large React apps." },
  { name: "SEO", icon: SeoIcon, level: 2, category: "Frontend", description: "Technical SEO: structured data, metadata, sitemaps and Core Web Vitals." },
  { name: "Node.js", icon: NodeJs, level: 4, category: "Backend", description: "JavaScript server runtime for APIs and real-time services." },
  { name: "NestJS", icon: NestJS, level: 3, category: "Backend", description: "Structured, modular framework for enterprise Node.js apps." },
  { name: "Express.js", icon: ExpressJsDark, level: 4, category: "Backend", description: "Minimal routing framework for Node.js APIs.", mono: true },
  { name: "FastAPI", icon: FastAPI, level: 3, category: "Backend", description: "Fast, typed Python framework for REST APIs." },
  { name: "PHP", icon: PHP, level: 3, category: "Backend", description: "Core PHP for web applications and backend systems." },
  { name: "Django", icon: Django, level: 2, category: "Backend", description: "Batteries-included Python web framework." },
  { name: "GraphQL", icon: GraphQL, level: 2, category: "Backend", description: "Typed query APIs, used in Leetalysis." },
  { name: "PostgreSQL", icon: PostgreSQL, level: 4, category: "Databases", description: "Reliable, feature-rich relational database." },
  { name: "MongoDB", icon: MongoDB, level: 3, category: "Databases", description: "Document database for flexible JSON data." },
  { name: "Redis", icon: Redis, level: 3, category: "Databases", description: "In-memory store for caching, queues and sessions." },
  { name: "MySQL", icon: MySQL, level: 3, category: "Databases", description: "Widely deployed relational database." },
  { name: "Vector databases", icon: VectorDbIcon, level: 3, category: "Databases", description: "Indexing and querying embeddings for semantic search." },
  { name: "Docker", icon: Docker, level: 3, category: "DevOps", description: "Containers that run the same everywhere." },
  { name: "Git and GitHub", icon: Git, level: 4, category: "DevOps", description: "Version control, reviews and GitHub Actions CI." },
  { name: "AWS", icon: AWS, level: 2, category: "DevOps", description: "EC2, S3, RDS and serverless deployments.", mono: true },
  { name: "Google Cloud", icon: GoogleCloud, level: 2, category: "DevOps", description: "Hosting and compute on GCP, including VPS deployments." },
  { name: "Linux and SSH", icon: Linux, level: 3, category: "DevOps", description: "Server administration and shell scripting." },
  { name: "n8n", icon: N8nIcon, level: 2, category: "AI & Automation", description: "Node-based workflow automation between APIs and tools." },
  { name: "LangChain", icon: LangchainIcon, level: 2, category: "AI & Automation", description: "Chaining LLMs with tools, memory and your data." },
  { name: "LangGraph", icon: LanggraphIcon, level: 2, category: "AI & Automation", description: "Stateful, multi-step and multi-agent flows." },
  { name: "RAG", icon: RagIcon, level: 3, category: "AI & Automation", description: "Grounding LLM answers in your own documents." },
  { name: "OpenAI", icon: OpenAI, level: 3, category: "AI & Automation", description: "GPT models, function calling and structured outputs.", mono: true },
  { name: "Vertex AI", icon: VertexIcon, level: 2, category: "AI & Automation", description: "Google Cloud's platform for Gemini and ML models." },
  { name: "Embeddings", icon: EmbeddingsIcon, level: 3, category: "AI & Automation", description: "Vector representations for similarity search." },
];
