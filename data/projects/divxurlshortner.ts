import type { ProjectItem } from "../types";

const divxurlshortner: ProjectItem = {
  number: "01",
  slug: "divxurlshortner",
  title: "divxurlshortner",
  subtitle: "Backend × Infrastructure",
  // TODO: Add screenshot/demo media in public/images/ or public/videos/ when ready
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
    objective:
      "I wanted to build a URL shortener as a real split-service backend system — separating short-code generation from read-heavy redirects, with distributed IDs, caching, and a gateway in front.",

    overview:
      "divxurlshortner splits link creation, link resolution, and the web UI into independent services: a Cloudflare Workers frontend talking to containerized Fastify services behind Nginx on GCP, backed by Redis and ScyllaDB.",

    stackChoices: [
      {
        name: "Fastify + TypeScript",
        reason: "Fast, lightweight HTTP services with strict typing across both generation and resolver backends.",
      },
      {
        name: "ScyllaDB",
        reason: "Built for high-throughput, low-latency key-value style lookups for URL mappings.",
      },
      {
        name: "Redis",
        reason: "Hot-key caching in front of ScyllaDB so repeated redirects avoid hitting the database.",
      },
      {
        name: "Nginx + Docker Compose on GCP",
        reason: "Single gateway entry point routing traffic cleanly to containerized backend services.",
      },
      {
        name: "Cloudflare Workers",
        reason: "Serves the frontend at the edge independently from the backend containers.",
      },
    ],

    steps: [
      {
        title: "Frontend request enters via Cloudflare Workers (url-frontend)",
      },
      {
        title: "Nginx gateway routes writes vs reads to the right service",
      },
      {
        title: "Generation service creates a Snowflake ID & encodes it in Base62",
        note: "Gives collision-free short codes without checking the database on every write.",
      },
      {
        title: "Stores the mapping in ScyllaDB",
      },
      {
        title: "Resolver service checks Redis cache first on redirect",
        note: "Falls back to ScyllaDB only on cache miss.",
      },
    ],

    result:
      "Shipped the live frontend on Cloudflare Workers and three separate open-source repositories (frontend, generation service, resolver service) running containerized on GCP.",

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
      "Live app and all three microservice repositories are linked on the right. Formal load-test benchmarks (p50/p95/p99 redirect latency, cache hit ratio, RPS) have not been published yet and will be added once measured reproducibly.",
    role: "Backend & Infrastructure Engineer",
    category: "Backend & Infrastructure",
  },
};

export default divxurlshortner;
