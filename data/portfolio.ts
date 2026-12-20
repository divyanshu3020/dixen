import { gifs } from "@/lib/media";

export interface SkillItem {
  name: string;
  icon: string;
  invert?: boolean;
}

export interface SkillGroup {
  label: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type?: "Full-time" | "Internship" | "Contract" | "Volunteer";
  current?: boolean;
  description: string;
  tags: string[];
  color: string;
}

export interface ProjectItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  /** Path to image (e.g. "/images/foo.png") or mp4 video (e.g. gifs.gif5) */
  media: string;
  color: string;
  link: string;
  /** Optional Bento width on desktop (defaults automatically if omitted) */
  span?: "wide" | "medium" | "third" | "half";
}

// ─────────────────────────────────────────────────────────────────────────────
// ADD NEW EXPERIENCE ENTRIES HERE (newest first)
// ─────────────────────────────────────────────────────────────────────────────
export const experiences: ExperienceItem[] = [
  {
    role: "Software Development Engineer (SDE-1)",
    company: "Cladbe / Property.new",
    period: "Apr 2026 – Present", // TODO: confirm exact full-time conversion month
    location: "On-site",
    type: "Full-time",
    current: true,
    description:
      "Converted from intern to full-time SDE-1. Owning end-to-end feature delivery across backend APIs, database schemas, media pipelines, and production Next.js surfaces while coordinating deployments and caching behavior.",
    tags: [
      "TypeScript",
      "Next.js",
      "Fastify",
      "PostgreSQL",
      "Cloudflare",
      "Docker",
    ],
    color: "#14b8a6",
  },
  {
    role: "Full Stack Developer Intern",
    company: "Cladbe / Property.new",
    period: "Jan 2026 – Mar 2026",
    location: "On-site",
    type: "Internship",
    description:
      "Translated Figma specs into production Next.js, React, Tailwind CSS, and Framer Motion views. Wired up Google Maps API, Payload Headless CMS content flows, Dockerized services, CI/CD checks, and Cloudflare CDN caching.",
    tags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Payload CMS",
      "Docker",
    ],
    color: "#0d9488",
  },
  {
    role: "Shopify Developer Intern",
    company: "Ellemora",
    period: "Dec 2025 – Jan 2026",
    location: "On-site",
    type: "Internship",
    description:
      "Built and refined Shopify storefront sections using Liquid templates and theme customization, focusing on mobile responsiveness, cleaner layout hierarchy, and storefront load performance.",
    tags: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
    color: "#a855f7",
  },
  {
    role: "Full Stack Developer (Volunteer)",
    company: "Ethical Learner",
    period: "2025", // TODO: add exact start – end months
    location: "Remote", // TODO: confirm Remote / Hybrid / On-site
    type: "Volunteer",
    description:
      "Volunteered to build user and admin dashboards, live class scheduling workflows, subscription handling, and Edge JWT authentication for learning flows.",
    tags: ["Next.js", "TypeScript", "Edge JWT", "Tailwind CSS"],
    color: "#f59e0b",
  },
  {
    role: "Full Stack Developer Intern",
    company: "EVO-A Pvt. Limited",
    period: "Jun 2025 – Nov 2025",
    location: "Hybrid",
    type: "Internship",
    description:
      "Led frontend delivery for 021-AI and implemented real-time chat flows with streaming responses and multi-role AI states. Iterated on prompt structure and Gemini API integration to make outputs more consistent.",
    tags: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Node.js"],
    color: "#38bdf8",
  },
  {
    role: "UI/UX Designer Intern",
    company: "EVO-A Pvt. Limited",
    period: "Apr 2025 – Jun 2025",
    location: "On-site",
    type: "Internship",
    description:
      "Put together core Figma components, user flows, and clickable prototypes for early product screens—giving me practical context on component states before moving into code.",
    tags: ["Figma", "UX Research", "UI Design", "Wireframing", "Prototyping"],
    color: "#818cf8",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ADD NEW PROJECT ENTRIES HERE
// ─────────────────────────────────────────────────────────────────────────────
export const projects: ProjectItem[] = [
  {
    number: "01",
    title: "URL Shortener",
    subtitle: "Backend × Infrastructure",
    description:
      "Split-service URL shortener using Snowflake Base62 IDs, ScyllaDB, Redis, Nginx gateway, and Docker Compose deployed on GCP with a Cloudflare Workers frontend.",
    tags: ["Fastify", "TypeScript", "ScyllaDB", "Redis", "GCP", "Cloudflare"],
    media: "/images/url-shortener.png", // TODO: replace with your actual image path or gif
    color: "#0ea5e9",
    link: "https://github.com/divyanshu3020", // TODO: replace with exact repo or live URL
    span: "wide",
  },
  {
    number: "02",
    title: "dev rag",
    subtitle: "AI × Full-Stack",
    description:
      "Cloudflare-deployed PDF Q&A utility featuring client-side PDF parsing, chunking, embeddings, configurable top-K vector search, and streaming Gemini responses.",
    tags: ["TypeScript", "RAG", "Vector Search", "Gemini API", "Cloudflare"],
    media: "/images/dev-rag.png", // TODO: replace with your actual image path or gif
    color: "#10b981",
    link: "https://github.com/divyanshu3020", // TODO: replace with exact repo or live URL
    span: "medium",
  },
  {
    number: "03",
    title: "Identity Service",
    subtitle: "Microservice × Backend",
    description:
      "Open-source Email OTP authentication microservice built with Fastify, Bun, Prisma, and PostgreSQL.",
    tags: ["Fastify", "Bun", "Prisma", "PostgreSQL", "TypeScript"],
    media: "/images/identity-service.png", // TODO: replace with your actual image path or gif
    color: "#6366f1",
    link: "https://github.com/divyanshu3020", // TODO: replace with exact repo URL
    span: "third",
  },
  {
    number: "04",
    title: "IZARA-AI",
    subtitle: "AI × Dev",
    description:
      "A minimalist, fast, and lightweight web app where you set mood and persona to resolve your queries.",
    tags: ["React", "Express", "Gemini API", "Tailwind"],
    media: gifs.gif5,
    color: "#10b981",
    link: "https://github.com/divyanshu3020/IZARA-AI",
    span: "third",
  },
  {
    number: "05",
    title: "D-Bank",
    subtitle: "Blockchain × Dev",
    description:
      "A decentralized banking app built with Motoko and deployed on the DFINITY Internet Computer.",
    tags: ["Motoko", "ICP", "DFX", "React"],
    media: "/images/dapp.png",
    color: "#c084fc",
    link: "https://github.com/divyanshu3020/Web3-blockchain-banking-DApp",
    span: "third",
  },
  {
    number: "06",
    title: "SignBridge",
    subtitle: "Communication × Design",
    description:
      "Real-time sign language detection concept backed by UX research to bridge deaf and hearing communities.",
    tags: ["Figma", "UX Research", "UI Design"],
    media: gifs.gif10,
    color: "#fb923c",
    link: "https://www.figma.com/design/a6VCNhB0LH8250bUB2XQvI/SHOWCASE?node-id=0-1&t=zZbVTAKwuRvHSwxl-1",
    span: "third",
  },
  {
    number: "07",
    title: "Tutor Platform",
    subtitle: "EdTech × Design",
    description:
      "End-to-end UX connecting students with nearby tutors — from onboarding flows to tutor profiles.",
    tags: ["Figma", "Prototyping", "UX Research"],
    media: gifs.gif12,
    color: "#38bdf8",
    link: "https://www.figma.com/design/a6VCNhB0LH8250bUB2XQvI/SHOWCASE?node-id=0-1&t=zZbVTAKwuRvHSwxl-1",
    span: "third",
  },
  {
    number: "08",
    title: "Easy To Live",
    subtitle: "Design × Dev",
    description:
      "Elegant, minimal landing page designed and built for a real estate client.",
    tags: ["React", "Tailwind", "JavaScript"],
    media: gifs.gif3,
    color: "#facc15",
    link: "https://github.com/divyanshu3020/easytolive-frontend",
    span: "third",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ADD OR EDIT TOOLKIT / SKILLS GROUPS HERE
// ─────────────────────────────────────────────────────────────────────────────
export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend & Storefronts",
    items: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        invert: true,
      },
      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "Tailwind",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "Framer",
        icon: "https://cdn.simpleicons.org/framer/ffffff",
      },
      {
        name: "Shopify / Liquid",
        icon: "https://cdn.simpleicons.org/shopify/95BF47",
      },
    ],
  },
  {
    label: "Backend & Runtimes",
    items: [
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Fastify",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastify/fastify-original.svg",
        invert: true,
      },
      {
        name: "Express",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
        invert: true,
      },
      {
        name: "Bun",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bun/bun-original.svg",
      },
      {
        name: "Go",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
      },
      {
        name: "Prisma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
        invert: true,
      },
    ],
  },
  {
    label: "Databases & Caching",
    items: [
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "ScyllaDB",
        icon: "https://cdn.simpleicons.org/scylladb/59C2E6",
      },
      {
        name: "Redis",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
      },
      {
        name: "Supabase",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
      },
    ],
  },
  {
    label: "Cloud, Edge & CI/CD",
    items: [
      {
        name: "GCP",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
      },
      {
        name: "Cloudflare",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
      },
      {
        name: "Nginx",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "GitHub Actions",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg",
      },
      {
        name: "Linux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
      },
    ],
  },
  {
    label: "AI & Retrieval",
    items: [
      {
        name: "Gemini API",
        icon: "https://cdn.simpleicons.org/googlegemini/c084fc",
      },
      {
        name: "Vector Search",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", // TODO: swap if you have a custom RAG/vector icon
      },
    ],
  },
  {
    label: "Design & Workflow",
    items: [
      {
        name: "Figma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        invert: true,
      },
      {
        name: "Notion",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg",
        invert: true,
      },
    ],
  },
];