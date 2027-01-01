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

export interface ExperienceTimelineStep {
  phase: string;
  title: string;
  detail: string;
  tags: string[];
}

export interface ExperienceItem {
  slug: string;
  role: string;
  company: string;
  /** Clickable company website links (supports dual names like Cladbe / Property.new) */
  companyLinks?: { label: string; url: string }[];
  period: string;
  location: string;
  type?: "Full-time" | "Internship" | "Contract" | "Volunteer";
  current?: boolean;
  description: string;
  /** Optional concise bullet highlights (verified outcomes & production work) */
  highlights?: string[];
  tags: string[];
  color: string;
  /** Detailed breakdown rendered on /experience/[slug] */
  detail: {
    overview: string;
    metrics?: { value: string; label: string; sub?: string }[];
    timeline: ExperienceTimelineStep[];
    /** Optional diagram/image slots for request lifecycle or component mapping */
    diagramNote?: string;
    methodologyNote?: string;
  };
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
    /** Optional linear architecture flow steps rendered as a diagram */
    flow?: string[];
    /** Optional honest scope breakdown (objective, implemented, out of scope, production next steps) */
    scope?: {
      objective: string;
      implemented: string[];
      outOfScope: string[];
      productionConsiderations: string[];
    };
    /** Optional honest note on verification, benchmarks, and pending measurements */
    verificationNote?: string;
    role: string;
    category: "Backend & Infrastructure" | "AI & Full-Stack" | "Web3" | "UI/UX Design" | "Frontend";
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// ADD NEW EXPERIENCE ENTRIES HERE (newest first)
// ─────────────────────────────────────────────────────────────────────────────
export const experiences: ExperienceItem[] = [
  {
    slug: "cladbe-property-new-sde1",
    role: "Software Development Engineer (SDE-1)",
    company: "Cladbe / Property.new",
    companyLinks: [
      { label: "Cladbe", url: "https://cladbe.com" },
      { label: "Property.new", url: "https://property.new" },
    ],
    period: "Apr 2026 – Present",
    location: "On-site",
    type: "Full-time",
    current: true,
    // TODO: Add measurement baseline/methodology note for the 90% and 79% reductions
    description:
      "Converted from intern to full-time SDE-1. Owning end-to-end feature delivery across backend APIs, database schemas, media pipelines, and production Next.js surfaces while coordinating deployments and caching behavior.",
    highlights: [
      "Cut network payload by 90% (18.5 MB → 1.8 MB) and main-thread execution by 79% through React Server Components migration and lazy-loading 40+ UI modals.",
      "Built a custom Cloudflare R2 media pipeline with signed URLs and Imgproxy / Bunny.net integration.",
      "Moved heavy property statistics and aggregations into database-side calculations and consolidated API calls.",
    ],
    tags: [
      "TypeScript",
      "Next.js",
      "Fastify",
      "PostgreSQL",
      "Cloudflare",
      "Docker",
    ],
    color: "#14b8a6",
    detail: {
      overview:
        "Converted from a full-stack internship into a full-time SDE-1 role owning production feature delivery across Property.new's Next.js frontend, backend APIs, PostgreSQL schemas, and media delivery infrastructure.",
      metrics: [
        { value: "90%", label: "Network Payload Cut", sub: "18.5 MB → 1.8 MB" },
        { value: "79%", label: "Main-Thread Exec Cut", sub: "Browser JS work" },
        { value: "40+", label: "Lazy-Loaded Modals", sub: "RSC migration" },
      ],
      timeline: [
        {
          phase: "01 · Frontend Perf",
          title: "React Server Components & Modal Lazy-Loading",
          detail:
            "Migrated heavy client-rendered surfaces to React Server Components and lazy-loaded 40+ UI modals to dramatically shrink initial network payloads and main-thread JavaScript execution.",
          tags: ["Next.js", "React", "TypeScript"],
        },
        {
          phase: "02 · Media Infra",
          title: "Cloudflare R2 Pipeline & Signed URL Delivery",
          detail:
            "Built a custom media pipeline on Cloudflare R2 with signed URLs paired with Imgproxy and Bunny.net integration for optimized production asset delivery.",
          tags: ["Cloudflare", "Docker"],
        },
        {
          phase: "03 · Backend & Data",
          title: "DB-Side Statistics & API Consolidation",
          detail:
            "Consolidated fragmented API calls and shifted heavy property statistics calculations into database-side aggregations, reducing client-side processing and payload overhead.",
          tags: ["Fastify", "PostgreSQL", "TypeScript"],
        },
      ],
      diagramNote:
        "Add request lifecycle, R2 signed-URL media flow, and RSC component-mapping diagrams here when ready.",
      methodologyNote:
        "Performance figures (90% network payload reduction from 18.5 MB → 1.8 MB and 79% main-thread execution reduction) are reported from production optimization work as noted in the resume. TODO: Add exact DevTools / Lighthouse baseline conditions and measurement dates.",
    },
  },
  {
    slug: "cladbe-property-new-intern",
    role: "Full Stack Developer Intern",
    company: "Cladbe / Property.new",
    companyLinks: [
      { label: "Cladbe", url: "https://cladbe.com" },
      { label: "Property.new", url: "https://property.new" },
    ],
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
    detail: {
      overview:
        "Initial internship at Cladbe / Property.new focused on turning Figma designs into production Next.js interfaces, integrating CMS and map APIs, and supporting Dockerized CI/CD and Cloudflare caching workflows — leading directly to a full-time SDE-1 conversion.",
      timeline: [
        {
          phase: "01 · UI Delivery",
          title: "Figma-to-Production Next.js Surfaces",
          detail:
            "Translated Figma specs into responsive production views built with Next.js, React, Tailwind CSS, and Framer Motion.",
          tags: ["Next.js", "React", "Tailwind CSS"],
        },
        {
          phase: "02 · Integrations",
          title: "Google Maps API & Payload Headless CMS",
          detail:
            "Connected interactive Google Maps views and Payload Headless CMS content flows to power dynamic property pages.",
          tags: ["Node.js", "Express", "Payload CMS"],
        },
        {
          phase: "03 · Delivery Ops",
          title: "Dockerized Services, CI/CD & CDN Caching",
          detail:
            "Contributed to Dockerized service setup, automated CI/CD checks, and Cloudflare CDN caching rules for production releases.",
          tags: ["Docker"],
        },
      ],
    },
  },
  {
    slug: "ellemora-shopify-intern",
    role: "Shopify Developer Intern",
    company: "Ellemora",
    companyLinks: [{ label: "Ellemora", url: "https://ellemora.com/" }],
    period: "Dec 2025 – Jan 2026",
    location: "On-site",
    type: "Internship",
    description:
      "Built and refined Shopify storefront sections using Liquid templates and theme customization, focusing on mobile responsiveness, cleaner layout hierarchy, and storefront load performance.",
    tags: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
    color: "#a855f7",
    detail: {
      overview:
        "Focused storefront engineering internship improving Ellemora's Shopify theme with custom Liquid sections, cleaner visual hierarchy, and mobile-first responsiveness.",
      timeline: [
        {
          phase: "01 · Theme Build",
          title: "Custom Liquid Storefront Sections",
          detail:
            "Built reusable Shopify sections and customized theme templates using Liquid, HTML, CSS, and JavaScript.",
          tags: ["Shopify", "Liquid", "JavaScript"],
        },
        {
          phase: "02 · UX & Perf",
          title: "Mobile Responsiveness & Storefront Polish",
          detail:
            "Refined layout hierarchy across breakpoints and streamlined storefront markup to improve perceived load speed.",
          tags: ["HTML", "CSS"],
        },
      ],
    },
  },
  {
    slug: "ethical-learner-volunteer",
    role: "Full Stack Developer (Volunteer)",
    company: "Ethical Learner",
    companyLinks: [
      { label: "Ethical Learner", url: "https://ethicallearner.com/" },
    ],
    period: "Dec 2025 – Jun 2026",
    location: "Remote",
    type: "Volunteer",
    // TODO: Add verified measurable outcomes/impact metrics after preparing copy
    description:
      "Volunteered to build user and admin dashboards, live class scheduling workflows, subscription handling, and Edge JWT authentication for learning flows.",
    tags: ["Next.js", "TypeScript", "Edge JWT", "Tailwind CSS"],
    color: "#f59e0b",
    detail: {
      overview:
        "Remote volunteer full-stack work supporting an EdTech platform with dashboards, live class scheduling, subscription workflows, and edge-compatible authentication.",
      timeline: [
        {
          phase: "01 · Dashboards",
          title: "User & Admin Learning Dashboards",
          detail:
            "Built role-aware user and admin dashboards to manage learning content, students, and course operations.",
          tags: ["Next.js", "TypeScript", "Tailwind CSS"],
        },
        {
          phase: "02 · Workflows",
          title: "Live Class Scheduling & Subscriptions",
          detail:
            "Implemented live class scheduling flows and subscription handling integrated into core platform journeys.",
          tags: ["Next.js", "TypeScript"],
        },
        {
          phase: "03 · Auth",
          title: "Edge JWT Authentication",
          detail:
            "Implemented Edge-compatible JWT authentication protecting learning routes and user sessions.",
          tags: ["Edge JWT", "TypeScript"],
        },
      ],
    },
  },
  {
    slug: "evo-a-fullstack-intern",
    role: "Full Stack Developer Intern",
    company: "EVO-A Pvt. Limited",
    companyLinks: [{ label: "EVO-A Pvt. Limited", url: "https://www.evoa.co.in/" }],
    period: "Jun 2025 – Nov 2025",
    location: "Hybrid",
    type: "Internship",
    description:
      "Led frontend delivery for 021-AI and implemented real-time chat flows with streaming responses and multi-role AI states. Iterated on prompt structure and Gemini API integration to make outputs more consistent.",
    tags: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Node.js"],
    color: "#38bdf8",
    detail: {
      overview:
        "Transitioned from UI/UX design intern to full-stack developer intern at EVO-A, leading frontend delivery for 021-AI and building streaming AI chat experiences backed by Supabase and Google Gemini.",
      timeline: [
        {
          phase: "01 · Frontend Lead",
          title: "Led 021-AI Frontend Delivery",
          detail:
            "Owned core Next.js and TypeScript frontend screens for 021-AI, translating product designs into interactive production UI.",
          tags: ["Next.js", "TypeScript"],
        },
        {
          phase: "02 · Streaming AI",
          title: "Real-Time Streaming Chat & Multi-Role States",
          detail:
            "Implemented streaming chat flows with multi-role AI states so responses appeared progressively with clear state transitions.",
          tags: ["Gemini API", "Node.js"],
        },
        {
          phase: "03 · Quality & Data",
          title: "Prompt Iteration & Supabase Integration",
          detail:
            "Iterated on prompt structures for more consistent Gemini API outputs while wiring up Supabase-backed persistence.",
          tags: ["Supabase", "Gemini API"],
        },
      ],
    },
  },
  {
    slug: "evo-a-uiux-intern",
    role: "UI/UX Designer Intern",
    company: "EVO-A Pvt. Limited",
    companyLinks: [{ label: "EVO-A Pvt. Limited", url: "https://www.evoa.co.in/" }],
    period: "Apr 2025 – Jun 2025",
    location: "On-site",
    type: "Internship",
    description:
      "Put together core Figma components, user flows, and clickable prototypes for early product screens—giving me practical context on component states before moving into code.",
    tags: ["Figma", "UX Research", "UI Design", "Wireframing", "Prototyping"],
    color: "#818cf8",
    detail: {
      overview:
        "My starting role at EVO-A, establishing component systems, user flows, and interactive prototypes in Figma — building the design intuition that now informs my frontend engineering work.",
      timeline: [
        {
          phase: "01 · Research & Flows",
          title: "Wireframing & Core User Flows",
          detail:
            "Mapped out early product screens and user journeys to clarify navigation and edge cases before UI polish.",
          tags: ["UX Research", "Wireframing"],
        },
        {
          phase: "02 · Design System",
          title: "Reusable Figma Components & Prototypes",
          detail:
            "Built reusable Figma components and clickable prototypes documenting interactive states ahead of engineering handoff.",
          tags: ["Figma", "UI Design", "Prototyping"],
        },
      ],
    },
  },
];

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return experiences.find((exp) => exp.slug === slug);
}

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
      flow: [
        "Client",
        "Cloudflare Workers (url-frontend)",
        "Nginx Gateway",
        "Fastify Generation / Resolver Services",
        "Redis Hot-Key Cache",
        "ScyllaDB Storage",
      ],
      verificationNote:
        "Live app and all three microservice repositories are linked below for inspection. Formal load-test benchmarks (p50/p95/p99 redirect latency, cache hit ratio, RPS) have not been published yet and will be added once measured reproducibly.",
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
      flow: [
        "PDF Upload",
        "Client-Side Parsing & Chunking",
        "Embeddings",
        "Top-K Vector Search",
        "Streaming Gemini API",
        "Grounded Answer UI",
      ],
      verificationNote:
        "Live deployment on Cloudflare Workers and source repository are linked below. Formal retrieval evaluation metrics (recall@K, latency, token cost per query) have not been benchmarked yet.",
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
        "Protected with IP rate limiting and Helmet security headers.",
        "Lightweight HTTP API layer powered by Fastify running on the Bun runtime.",
        "Relational persistence and type-safe schema access using Prisma and PostgreSQL.",
      ],
      architecture: [
        "Fastify TypeScript API executed on Bun with Helmet headers and IP rate limiting.",
        "Prisma ORM managing OTP and user verification records in PostgreSQL.",
        "Reusable microservice boundary suitable for multi-app auth integration.",
      ],
      flow: [
        "Client App",
        "IP Rate Limit & Helmet",
        "Fastify OTP API (Bun)",
        "Prisma ORM",
        "PostgreSQL",
      ],
      scope: {
        objective:
          "Built to implement a reusable, standalone Email OTP authentication microservice — separating authentication concerns from individual apps and exploring Fastify, Bun, Prisma, and PostgreSQL.",
        implemented: [
          "Email-based OTP authentication API flows.",
          "Relational persistence using Prisma ORM and PostgreSQL.",
          "Lightweight microservice structure built with Fastify on the Bun runtime.",
          "Baseline request protection with IP rate limiting and Helmet security headers.",
        ],
        outOfScope: [
          "Built with a focused service/learning scope rather than as a fully hardened, enterprise-grade identity platform.",
          "Advanced security features beyond the initial service scope (such as full audit logging, multi-factor methods, and automated abuse detection) were not part of the first release.",
        ],
        productionConsiderations: [
          "Before deploying for high-stakes production traffic: add thorough automated security tests, monitoring/alerting, replay & brute-force hardening, and strict OTP lifecycle documentation.",
        ],
      },
      verificationNote:
        "Source repository is linked below for inspecting routes, middleware, and schema design. Automated test coverage metrics and formal threat-model documentation are pending.",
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