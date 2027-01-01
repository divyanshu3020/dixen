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

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  /** Optional path to image (e.g. "/images/foo.png") or mp4 video (e.g. gifs.gif5) */
  media?: string;
  /** Descriptive alt text for SEO & accessibility when media is an image */
  mediaAlt?: string;
  color: string;
  link: string;
  /** Optional label for the primary external link (e.g. "Live Demo", "GitHub Repo") */
  linkLabel?: string;
  /** Optional additional links (e.g. split microservice repos, live site + source) */
  links?: ProjectLink[];
  /** Optional Bento width on desktop (defaults automatically if omitted) */
  span?: "wide" | "medium" | "third" | "half";
  /** Structured case-study details rendered on /projects/[slug] */
  caseStudy: {
    overview: string;
    focus: string[];
    architecture: string[];
    role: string;
    category: "Backend & Infrastructure" | "AI & Full-Stack" | "Web3" | "UI/UX Design" | "Frontend";
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// ADD NEW EXPERIENCE ENTRIES HERE (newest first)
// ─────────────────────────────────────────────────────────────────────────────
export const experiences: ExperienceItem[] = [
  {
    role: "Software Development Engineer (SDE-1)",
    company: "Cladbe / Property.new",
    period: "Apr 2026 – Present",
    location: "On-site",
    type: "Full-time",
    current: true,
    // TODO: Add verified measurable outcomes/impact metrics after preparing copy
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
    period: "Dec 2025 – Jun 2026",
    location: "Remote",
    type: "Volunteer",
    // TODO: Add verified measurable outcomes/impact metrics after preparing copy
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
    slug: "divxurlshortner",
    title: "divxurlshortner",
    subtitle: "Backend × Infrastructure",
    // TODO: Add screenshot/demo media in public/images/ or public/videos/ when ready
    // TODO: Add verified measurable outcomes (e.g. latency, cache hit rate) after deployment
    description:
      "Split-service URL shortener using Snowflake Base62 IDs, ScyllaDB, Redis, Nginx gateway, and Docker Compose deployed on GCP with a Cloudflare Workers frontend.",
    tags: ["Fastify", "TypeScript", "ScyllaDB", "Redis", "GCP", "Cloudflare"],
    color: "#0ea5e9",
    link: "https://url-frontend.divyanshus068.workers.dev/",
    linkLabel: "Live Site",
    links: [
      {
        label: "Frontend Repo",
        url: "https://github.com/divyanshu3020/url-frontend",
      },
      {
        label: "Generation Service Repo",
        url: "https://github.com/divyanshu3020/url-generation-service",
      },
      {
        label: "Resolver Service Repo",
        url: "https://github.com/divyanshu3020/url-resolver-service",
      },
    ],
    span: "wide",
    caseStudy: {
      overview:
        "A split-service URL shortener (divxurlshortner) engineered around distributed ID generation, low-latency redirects, and clean separation between edge frontend delivery and containerized backend microservices.",
      focus: [
        "Collision-free short codes generated with Snowflake IDs encoded in Base62.",
        "Read-heavy redirect path backed by Redis caching in front of ScyllaDB.",
        "Split microservice architecture separating URL generation, resolution, and frontend delivery.",
      ],
      architecture: [
        "Cloudflare Workers frontend (url-frontend) serving user-facing interactions at the edge.",
        "Nginx gateway routing traffic to Fastify TypeScript generation and resolver services.",
        "ScyllaDB for durable high-throughput URL mappings and Redis for hot-key caching.",
        "Packaged with Docker Compose and deployed on Google Cloud Platform (GCP).",
      ],
      role: "Backend & Infrastructure Engineer",
      category: "Backend & Infrastructure",
    },
  },
  {
    number: "02",
    slug: "divxrag",
    title: "divxrag",
    subtitle: "AI × Full-Stack",
    // TODO: Add screenshot/demo media in public/images/ or public/videos/ when ready
    // TODO: Add verified measurable outcomes (e.g. PDF size limits, chunking/retrieval details)
    description:
      "Cloudflare-deployed PDF Q&A utility featuring client-side PDF parsing, chunking, embeddings, configurable top-K vector search, and streaming Gemini responses.",
    tags: ["TypeScript", "RAG", "Vector Search", "Gemini API", "Cloudflare"],
    color: "#10b981",
    link: "https://divxrag.divyanshus068.workers.dev/",
    linkLabel: "Live Site",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/divyanshu3020/divxrag",
      },
    ],
    span: "medium",
    caseStudy: {
      overview:
        "A Retrieval-Augmented Generation (RAG) utility (divxrag) deployed on Cloudflare that lets users upload PDFs and ask grounded questions with real-time streaming answers powered by Google Gemini.",
      focus: [
        "Client-side PDF parsing and text chunking to keep document ingestion lightweight.",
        "Embedding generation paired with configurable top-K vector similarity search.",
        "Streaming Gemini responses so answers start appearing immediately.",
      ],
      architecture: [
        "Browser-side PDF extraction and chunking pipeline.",
        "Vector search layer with tunable top-K retrieval for answer grounding.",
        "Google Gemini API integration with streamed token output.",
        "Edge deployment on Cloudflare Workers.",
      ],
      role: "Full Stack & AI Engineer",
      category: "AI & Full-Stack",
    },
  },
  {
    number: "03",
    slug: "divxidentity",
    title: "divxidentity",
    subtitle: "Microservice × Backend",
    // TODO: Add screenshot/demo media in public/images/ or public/videos/ when ready
    // TODO: Add verified measurable outcomes after preparing copy
    description:
      "Open-source Email OTP authentication microservice built with Fastify, Bun, Prisma, and PostgreSQL.",
    tags: ["Fastify", "Bun", "Prisma", "PostgreSQL", "TypeScript"],
    color: "#6366f1",
    link: "https://github.com/divyanshu3020/Identity-service",
    linkLabel: "GitHub Repository",
    span: "third",
    caseStudy: {
      overview:
        "A standalone, open-source Email OTP authentication microservice (divxidentity) designed to be plugged into web apps without rebuilding passwordless verification flows from scratch.",
      focus: [
        "Passwordless Email OTP generation, validation, and lifecycle management.",
        "Lightweight HTTP API layer powered by Fastify running on the Bun runtime.",
        "Relational persistence and type-safe schema access using Prisma and PostgreSQL.",
      ],
      architecture: [
        "Fastify TypeScript API executed on Bun.",
        "Prisma ORM managing OTP and user verification records in PostgreSQL.",
        "Reusable microservice boundary suitable for multi-app auth integration.",
      ],
      role: "Backend Engineer",
      category: "Backend & Infrastructure",
    },
  },
  {
    number: "04",
    slug: "izara-ai",
    title: "IZARA-AI",
    subtitle: "AI × Dev",
    description:
      "A minimalist, fast, and lightweight web app where you set mood and persona to resolve your queries.",
    tags: ["React", "Express", "Gemini API", "Tailwind"],
    media: gifs.gif5,
    mediaAlt: "IZARA-AI minimalist persona-based AI chat web app preview",
    color: "#10b981",
    link: "https://github.com/divyanshu3020/IZARA-AI",
    linkLabel: "GitHub Repository",
    span: "third",
    caseStudy: {
      overview:
        "A fast, distraction-free AI query assistant where users configure mood and persona parameters to shape how responses are framed and delivered.",
      focus: [
        "Persona and mood customization to tailor AI output style.",
        "Minimalist interface built for speed and clarity.",
        "Lightweight full-stack request flow connecting React frontend to Gemini API.",
      ],
      architecture: [
        "React and Tailwind CSS client interface.",
        "Express server handling API proxying and prompt construction.",
        "Google Gemini API for response generation.",
      ],
      role: "Full Stack Developer",
      category: "AI & Full-Stack",
    },
  },
  {
    number: "05",
    slug: "d-bank",
    title: "D-Bank",
    subtitle: "Blockchain × Dev",
    description:
      "A decentralized banking app built with Motoko and deployed on the DFINITY Internet Computer.",
    tags: ["Motoko", "ICP", "DFX", "React"],
    media: "/images/dapp.png",
    mediaAlt: "D-Bank decentralized banking application on Internet Computer",
    color: "#c084fc",
    link: "https://github.com/divyanshu3020/Web3-blockchain-banking-DApp",
    linkLabel: "GitHub Repository",
    span: "third",
    caseStudy: {
      overview:
        "A decentralized banking dApp exploring on-chain balance management and smart-contract execution using Motoko on the DFINITY Internet Computer (ICP).",
      focus: [
        "On-chain banking logic written as Motoko canisters.",
        "Local and canister deployment workflows managed with DFX.",
        "React frontend interacting directly with deployed ICP canisters.",
      ],
      architecture: [
        "Motoko canister smart contract storing account state.",
        "DFINITY Internet Computer (ICP) runtime and DFX toolchain.",
        "React web UI for user actions and balance updates.",
      ],
      role: "Blockchain & Frontend Developer",
      category: "Web3",
    },
  },
  {
    number: "06",
    slug: "signbridge",
    title: "SignBridge",
    subtitle: "Communication × Design",
    description:
      "Real-time sign language detection concept backed by UX research to bridge deaf and hearing communities.",
    tags: ["Figma", "UX Research", "UI Design"],
    media: gifs.gif10,
    mediaAlt: "SignBridge sign language communication UX concept preview",
    color: "#fb923c",
    link: "https://www.figma.com/design/a6VCNhB0LH8250bUB2XQvI/SHOWCASE?node-id=0-1&t=zZbVTAKwuRvHSwxl-1",
    linkLabel: "Figma Showcase",
    span: "third",
    caseStudy: {
      overview:
        "A UX research-driven product concept focused on real-time sign language detection to improve everyday communication between deaf and hearing communities.",
      focus: [
        "Accessibility-first interaction design grounded in user research.",
        "Clear visual hierarchy designed for fast comprehension during live communication.",
        "End-to-end interface concepts and flows created in Figma.",
      ],
      architecture: [
        "UX research defining core communication friction points.",
        "Wireframes and high-fidelity UI screens in Figma.",
      ],
      role: "UI/UX Designer",
      category: "UI/UX Design",
    },
  },
  {
    number: "07",
    slug: "tutor-platform",
    title: "Tutor Platform",
    subtitle: "EdTech × Design",
    description:
      "End-to-end UX connecting students with nearby tutors — from onboarding flows to tutor profiles.",
    tags: ["Figma", "Prototyping", "UX Research"],
    media: gifs.gif12,
    mediaAlt: "Tutor Platform EdTech onboarding and profile UX design preview",
    color: "#38bdf8",
    link: "https://www.figma.com/design/a6VCNhB0LH8250bUB2XQvI/SHOWCASE?node-id=0-1&t=zZbVTAKwuRvHSwxl-1",
    linkLabel: "Figma Showcase",
    span: "third",
    caseStudy: {
      overview:
        "An end-to-end EdTech UX design case study helping students discover and connect with nearby tutors through structured onboarding and clear tutor profiles.",
      focus: [
        "Streamlined onboarding flows reducing friction for new students.",
        "Information-rich yet scannable tutor profile layouts.",
        "Interactive prototypes validating core discovery journeys.",
      ],
      architecture: [
        "User flows, wireframes, and component systems in Figma.",
        "Clickable prototypes covering discovery-to-connection workflows.",
      ],
      role: "UI/UX Designer",
      category: "UI/UX Design",
    },
  },
  {
    number: "08",
    slug: "easy-to-live",
    title: "Easy To Live",
    subtitle: "Design × Dev",
    description:
      "Elegant, minimal landing page designed and built for a real estate client.",
    tags: ["React", "Tailwind", "JavaScript"],
    media: gifs.gif3,
    mediaAlt: "Easy To Live minimal real estate landing page preview",
    color: "#facc15",
    link: "https://github.com/divyanshu3020/easytolive-frontend",
    linkLabel: "GitHub Repository",
    span: "third",
    caseStudy: {
      overview:
        "A clean, minimal real estate landing page designed and implemented end-to-end to present listings and brand positioning with visual clarity.",
      focus: [
        "Clean editorial layout focused on readability and visual trust.",
        "Responsive sections tailored for both desktop and mobile visitors.",
        "Fast, lightweight React and Tailwind CSS implementation.",
      ],
      architecture: [
        "Component-driven React frontend.",
        "Tailwind CSS styling system for rapid, consistent UI delivery.",
      ],
      role: "Designer & Frontend Developer",
      category: "Frontend",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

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