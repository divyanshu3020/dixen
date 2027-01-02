import { gifs } from "@/lib/media";
import type { ProjectItem } from "../types";

const izaraAi: ProjectItem = {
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
  };

export default izaraAi;
