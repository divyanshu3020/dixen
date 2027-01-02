import type { ExperienceItem } from "../types";

const cladbePropertyNewIntern: ExperienceItem = {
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
      "My initial internship at Cladbe / Property.new focused on turning Figma designs into production Next.js interfaces, integrating map and headless CMS flows, and supporting Dockerized CI/CD and Cloudflare CDN caching — leading directly to a full-time SDE-1 conversion.",

    workingSpecs: [
      "Role: Full Stack Developer Intern (On-site), converted to full-time SDE-1 in Apr 2026.",
      "Owned surfaces: Production Next.js views, Google Maps & Payload CMS integrations, and deployment support.",
      "Core stack: Next.js, React, Tailwind CSS, Framer Motion, Node.js, Express, Payload CMS, Docker, Cloudflare.",
    ],

    issues: [
      {
        label: "Issue 01 · UI Delivery",
        title: "Translating Design Specs Into Production Next.js Views",
        problem:
          "Product screens needed to move faithfully from Figma specs into responsive, production-ready web pages with smooth motion and consistent layout behavior.",
        thoughtProcess:
          "I structured components around the actual design tokens and states from Figma so screens stayed maintainable and consistent across breakpoints rather than one-off patches. TODO: Add specific challenges or edge cases you handled.",
        diagramPlaceholder:
          "Diagram slot — add a component-mapping diagram from Figma screens to Next.js routes/components here.",
        solution:
          "Built production Next.js, React, Tailwind CSS, and Framer Motion surfaces directly from Figma specs.",
      },
      {
        label: "Issue 02 · External Integrations",
        title: "Wiring Interactive Maps & Headless CMS Flows",
        problem:
          "Dynamic property pages needed both interactive location exploration and flexible content management without hardcoding copy or listing metadata.",
        thoughtProcess:
          "Keeping content in Payload Headless CMS while isolating Google Maps API interactions made property pages easier to update and reason about. TODO: Add any data-flow or caching trade-offs you ran into.",
        diagramPlaceholder:
          "Diagram slot — add your Payload CMS + Google Maps API request lifecycle diagram here.",
        solution:
          "Integrated Google Maps API and Payload Headless CMS content flows powering dynamic property pages.",
      },
      {
        label: "Issue 03 · Release & Delivery",
        title: "Consistent Deployments & CDN Caching",
        problem:
          "Moving features reliably from development to production required reproducible service environments, automated checks, and proper edge caching behavior.",
        thoughtProcess:
          "Containerizing services with Docker and layering CI/CD checks with Cloudflare CDN caching reduced environment drift and kept release workflows predictable. TODO: Add pipeline details you want to highlight.",
        solution:
          "Contributed to Dockerized service setup, automated CI/CD checks, and Cloudflare CDN caching rules for production releases.",
      },
    ],

    timeline: [],
  },
};

export default cladbePropertyNewIntern;
