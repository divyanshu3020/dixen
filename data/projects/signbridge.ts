import { gifs } from "@/lib/media";
import type { ProjectItem } from "../types";

const signbridge: ProjectItem = {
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
  };

export default signbridge;
