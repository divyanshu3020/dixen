import type { ExperienceItem } from "../types";

const evoAFullstackIntern: ExperienceItem = {
  slug: "evo-a-fullstack-intern",
  role: "Full Stack Developer Intern",
  company: "EVO-A Pvt. Limited",
  companyLinks: [
    { label: "EVO-A Pvt. Limited", url: "https://www.evoa.co.in/" },
  ],
  period: "Jun 2025 – Nov 2025",
  location: "Hybrid",
  type: "Internship",
  description:
    "Led frontend delivery for 021-AI and implemented real-time chat flows with streaming responses and multi-role AI states. Iterated on prompt structure and Gemini API integration to make outputs more consistent.",
  tags: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Node.js"],
  color: "#38bdf8",
  detail: {
    overview:
      "After starting as a UI/UX Designer Intern at EVO-A, I transitioned into full-stack development — leading frontend delivery for 021-AI and building real-time streaming AI chat flows backed by Supabase and Google Gemini.",

    workingSpecs: [
      "Role: Full Stack Developer Intern (Hybrid), transitioned from UI/UX Designer Intern.",
      "Owned surfaces: 021-AI frontend delivery, real-time streaming chat UI, prompt/Gemini integration, and Supabase wiring.",
      "Core stack: Next.js, TypeScript, Supabase, Gemini API, Node.js.",
    ],

    issues: [
      {
        label: "Issue 01 · Product Delivery",
        title: "Leading 021-AI Frontend Delivery",
        problem:
          "021-AI needed interactive, responsive frontend screens built reliably from early product designs.",
        thoughtProcess:
          "Coming from the UI/UX side gave me clear context on component states and edge cases before writing code, making handoff and iteration much faster. TODO: Add specific UI architecture decisions.",
        diagramPlaceholder:
          "Diagram slot — add a 021-AI frontend component architecture diagram here.",
        solution:
          "Led frontend delivery for 021-AI using Next.js and TypeScript.",
      },
      {
        label: "Issue 02 · Real-Time UX",
        title: "Streaming AI Chat & Multi-Role States",
        problem:
          "Waiting for complete LLM responses before rendering makes chat interfaces feel slow, and multi-role AI flows needed clear state transitions.",
        thoughtProcess:
          "Streaming tokens progressively and explicitly modeling multi-role chat states kept the experience responsive and predictable during generation. TODO: Add streaming handling or cancellation edge cases you ran into.",
        diagramPlaceholder:
          "Diagram slot — add a streaming chat request-lifecycle diagram (UI → API → Gemini → stream) here.",
        solution:
          "Implemented real-time chat flows with streaming responses and multi-role AI states.",
      },
      {
        label: "Issue 03 · Output Consistency",
        title: "Prompt Structure & Gemini API Integration",
        problem:
          "Raw model responses could vary unpredictably across queries without well-structured prompts and clean persistence.",
        thoughtProcess:
          "Iterating systematically on prompt structure alongside clean API wiring helped make responses more consistent across different roles and contexts. TODO: Add concrete examples of prompt adjustments you made.",
        solution:
          "Iterated on prompt structures and Gemini API integration while connecting Supabase-backed persistence.",
      },
    ],

    timeline: [],
  },
};

export default evoAFullstackIntern;
