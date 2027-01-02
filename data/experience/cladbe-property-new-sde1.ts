import type { ExperienceItem } from "../types";

const cladbePropertyNewSde1: ExperienceItem = {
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
    // 1. Overview of the role
    overview:
      "After converting from a full-stack internship into a full-time SDE-1 role, I started owning end-to-end feature delivery at Property.new — across production Next.js surfaces, Fastify backend APIs, PostgreSQL schemas, media delivery pipelines, and deployment/caching behavior.",

    // 2. Working specs (scope, ownership, day-to-day setup)
    workingSpecs: [
      "Role: Full-time SDE-1 (On-site), converted from Full Stack Developer Intern.",
      "Owned surfaces: Production Next.js web app, backend APIs, PostgreSQL schemas, media pipeline, and caching/deployment behavior.",
      "Core stack: TypeScript, Next.js, Fastify, PostgreSQL, Cloudflare (R2 / CDN), Imgproxy / Bunny.net, Docker.",
    ],

    // 3. Issues I faced -> thought process -> system design diagram -> how I solved it -> results
    issues: [
      {
        label: "Issue 01 · Frontend Performance",
        title: "Heavy Initial Payloads & Main-Thread Blocking",
        problem:
          "Production pages were shipping large initial network payloads (18.5 MB) and doing excessive client-side JavaScript work on the main thread, including eagerly loading UI modals that most visitors didn't immediately open.",
        thoughtProcess:
          "Instead of micro-optimizing small components, I looked at what was actually forced onto the client on first load. Anything that didn't need browser interactivity belonged on the server via React Server Components, and heavy interactive modals should only load on demand. TODO: Add any extra trade-offs or profiling observations you noticed here.",
        diagramPlaceholder:
          "Diagram slot — add a before/after RSC component-mapping or bundle split diagram in public/images/ and set diagramImage.",
        solution:
          "Migrated heavy client-rendered surfaces to React Server Components and lazy-loaded 40+ UI modals so only essential code is shipped and executed on initial render.",
        results: [
          {
            value: "90%",
            label: "Network payload reduction",
            sub: "18.5 MB → 1.8 MB",
          },
          {
            value: "79%",
            label: "Main-thread execution cut",
            sub: "Browser JS work",
          },
          {
            value: "40+",
            label: "Lazy-loaded modals",
            sub: "RSC migration",
          },
        ],
      },
      {
        label: "Issue 02 · Media Infrastructure",
        title: "Custom Media Storage & Delivery Pipeline",
        problem:
          "Production real estate surfaces rely heavily on images and media assets, requiring reliable storage, controlled access, and optimized delivery without slowing down page loads.",
        thoughtProcess:
          "I wanted clean separation between object storage, access control, and image transformation/delivery so media could be served safely and efficiently. TODO: Add the exact alternatives you considered and why you picked R2 + Imgproxy / Bunny.net.",
        diagramPlaceholder:
          "Diagram slot — add your Cloudflare R2 signed-URL upload & Imgproxy / Bunny.net request-lifecycle diagram here.",
        solution:
          "Built a custom Cloudflare R2 media pipeline using signed URLs paired with Imgproxy and Bunny.net integration for optimized production asset delivery.",
      },
      {
        label: "Issue 03 · Backend & Data Layer",
        title: "Fragmented API Calls & Heavy Client-Side Stats",
        problem:
          "Property statistics and related data required multiple fragmented API calls and unnecessary computation outside the database, increasing payload and processing overhead.",
        thoughtProcess:
          "Aggregations belong close to the data. Moving statistics computation into PostgreSQL and consolidating endpoints reduces round-trips and simplifies frontend state. TODO: Add any specific query/schema details you want to highlight.",
        diagramPlaceholder:
          "Diagram slot — add a before/after API consolidation & DB-side aggregation flow diagram here.",
        solution:
          "Consolidated fragmented API calls and shifted heavy property statistics calculations into database-side aggregations in PostgreSQL.",
      },
    ],

    // Kept empty since this role now uses the structured `issues` story flow above
    timeline: [],

    // Optional closing context / methodology note
    methodologyNote:
      "Performance figures (90% network payload reduction from 18.5 MB → 1.8 MB and 79% main-thread execution reduction) are reported from production optimization work as noted in the resume. TODO: Add exact DevTools / Lighthouse baseline conditions and measurement dates.",
  },
};

export default cladbePropertyNewSde1;
