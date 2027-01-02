import type { ExperienceItem } from "../types";

const ethicalLearnerVolunteer: ExperienceItem = {
  slug: "ethical-learner-volunteer",
  role: "Full Stack Developer (Volunteer)",
  company: "Ethical Learner",
  companyLinks: [
    { label: "Ethical Learner", url: "https://ethicallearner.com/" },
  ],
  period: "Dec 2025 – Jun 2026",
  location: "Remote",
  type: "Volunteer",
  description:
    "Volunteered to build user and admin dashboards, live class scheduling workflows, subscription handling, and Edge JWT authentication for learning flows.",
  tags: ["Next.js", "TypeScript", "Edge JWT", "Tailwind CSS"],
  color: "#f59e0b",
  detail: {
    overview:
      "Remote volunteer full-stack work supporting an EdTech platform with user and admin dashboards, live class scheduling, subscription workflows, and edge-compatible authentication.",

    workingSpecs: [
      "Role: Full Stack Developer — Volunteer (Remote).",
      "Owned surfaces: User and admin dashboards, class scheduling flows, subscription handling, and route authentication.",
      "Core stack: Next.js, TypeScript, Edge JWT, Tailwind CSS.",
    ],

    issues: [
      {
        label: "Issue 01 · Role-Based Surfaces",
        title: "Separate User & Admin Learning Dashboards",
        problem:
          "Students and administrators needed distinct, clear dashboards to handle course content, progress, and platform operations.",
        thoughtProcess:
          "Designing clean role-separated dashboard views kept admin management tools isolated from learner workflows while sharing consistent UI components. TODO: Add any key layout or state-management details.",
        diagramPlaceholder:
          "Diagram slot — add a user vs admin dashboard component-mapping diagram here.",
        solution:
          "Built role-aware user and admin dashboards in Next.js, TypeScript, and Tailwind CSS.",
      },
      {
        label: "Issue 02 · Core Learning Workflows",
        title: "Live Class Scheduling & Subscriptions",
        problem:
          "Core learning flows depended on coordinating live class schedules alongside subscription access rules.",
        thoughtProcess:
          "Keeping scheduling and subscription checks tightly aligned with the user flow prevented confusing dead-ends between browsing, enrolling, and joining classes. TODO: Add specific edge cases you solved.",
        solution:
          "Implemented live class scheduling workflows and subscription handling integrated across the learning experience.",
      },
      {
        label: "Issue 03 · Route Protection",
        title: "Edge-Compatible JWT Authentication",
        problem:
          "Learning routes and user sessions needed fast authentication checks compatible with edge runtime execution.",
        thoughtProcess:
          "Using Edge JWT allowed lightweight token verification close to the request boundary without adding heavy runtime dependencies. TODO: Add token flow or middleware details.",
        diagramPlaceholder:
          "Diagram slot — add an Edge JWT auth middleware & request-lifecycle diagram here.",
        solution:
          "Implemented Edge JWT authentication protecting learning routes and user sessions.",
      },
    ],

    timeline: [],
  },
};

export default ethicalLearnerVolunteer;
