import type { ProjectItem } from "../types";

const divxidentity: ProjectItem = {
  number: "03",
  slug: "divxidentity",
  title: "divxidentity",
  subtitle: "Microservice × Backend",
  // TODO: Add screenshot/demo media in public/images/ or public/videos/ when ready
  description:
    "Open-source Email OTP authentication microservice built with Fastify, Bun, Prisma, and PostgreSQL.",
  tags: ["Fastify", "Bun", "Prisma", "PostgreSQL", "TypeScript"],
  color: "#6366f1",
  link: "https://github.com/divyanshu3020/Identity-service",
  linkLabel: "GitHub Repository",
  span: "third",
  caseStudy: {
    objective:
      "I wanted to separate passwordless Email OTP authentication into its own reusable backend service so multiple apps wouldn't have to rebuild verification logic from scratch.",

    overview:
      "divxidentity is an open-source Email OTP authentication microservice built with Fastify on Bun, backed by Prisma and PostgreSQL, with baseline request protection via IP rate limiting and Helmet headers.",

    stackChoices: [
      {
        name: "Fastify + TypeScript",
        reason: "Minimal overhead and clean route/plugin structure for a focused auth microservice.",
      },
      {
        name: "Bun",
        reason: "Fast TypeScript runtime to keep the standalone service lightweight.",
      },
      {
        name: "Prisma + PostgreSQL",
        reason: "Type-safe schema access and reliable relational persistence for OTP & verification records.",
      },
    ],

    steps: [
      {
        title: "Incoming request passes IP rate limiting & Helmet headers",
      },
      {
        title: "Fastify OTP endpoint handles email verification request",
      },
      {
        title: "Prisma writes/validates OTP records in PostgreSQL",
      },
      {
        title: "Service returns auth verification result to the caller app",
      },
    ],

    result:
      "Published as an open-source standalone microservice ready to inspect and integrate across apps.",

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
      "Source repository is linked on the right for inspecting routes, middleware, and schema design. Automated test coverage metrics and formal threat-model documentation are pending.",
    role: "Backend Engineer",
    category: "Backend & Infrastructure",
  },
};

export default divxidentity;
