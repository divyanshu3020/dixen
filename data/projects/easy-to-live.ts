import { gifs } from "@/lib/media";
import type { ProjectItem } from "../types";

const easyToLive: ProjectItem = {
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
  };

export default easyToLive;
