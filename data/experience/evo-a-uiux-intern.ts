import type { ExperienceItem } from "../types";

const evoAUiuxIntern: ExperienceItem = {
  slug: "evo-a-uiux-intern",
  role: "UI/UX Designer Intern",
  company: "EVO-A Pvt. Limited",
  companyLinks: [
    { label: "EVO-A Pvt. Limited", url: "https://www.evoa.co.in/" },
  ],
  period: "Apr 2025 – Jun 2025",
  location: "On-site",
  type: "Internship",
  description:
    "Put together core Figma components, user flows, and clickable prototypes for early product screens—giving me practical context on component states before moving into code.",
  tags: ["Figma", "UX Research", "UI Design", "Wireframing", "Prototyping"],
  color: "#818cf8",
  detail: {
    overview:
      "My starting role at EVO-A, establishing core Figma components, user flows, and clickable prototypes for early product screens — building the design intuition that directly informs how I engineer frontends today.",

    workingSpecs: [
      "Role: UI/UX Designer Intern (On-site).",
      "Owned surfaces: Early product wireframes, user flows, core Figma component library, and clickable prototypes.",
      "Core stack: Figma, UX Research, UI Design, Wireframing, Prototyping.",
    ],

    issues: [
      {
        label: "Issue 01 · Product Clarity",
        title: "Mapping Early User Flows & Edge Cases",
        problem:
          "Early product screens lacked clear navigation paths and documented user journeys before moving into high-fidelity UI or development.",
        thoughtProcess:
          "Starting with low-fidelity wireframes and user flows exposed friction points and edge cases early — before spending time on visual polish or engineering rework. TODO: Add a specific flow problem you resolved.",
        diagramPlaceholder:
          "Diagram slot — add a user flow or wireframe progression screenshot from Figma here.",
        solution:
          "Mapped out wireframes and core user flows clarifying navigation and screen states ahead of visual design.",
      },
      {
        label: "Issue 02 · Design-to-Dev Handoff",
        title: "Reusable Figma Components & Clickable Prototypes",
        problem:
          "Designing isolated screens without reusable components creates inconsistent states and slows down handoff to developers.",
        thoughtProcess:
          "Building reusable Figma components with explicit interactive states — and linking them into clickable prototypes — made both design reviews and eventual engineering handoff straightforward. TODO: Add notes on the component states you defined.",
        solution:
          "Created core Figma components and clickable prototypes documenting interactive states before moving into code.",
      },
    ],

    timeline: [],
  },
};

export default evoAUiuxIntern;
