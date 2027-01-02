import { gifs } from "@/lib/media";
import type { ProjectItem } from "../types";

const tutorPlatform: ProjectItem = {
    number: "07",
    slug: "tutor-platform",
    title: "Tutor Platform",
    subtitle: "EdTech × Design",
    description:
      "End-to-end UX connecting students with nearby tutors — from onboarding flows to tutor profiles.",
    tags: ["Figma", "Prototyping", "UX Research"],
    media: gifs.gif12,
    mediaAlt: "Tutor Platform EdTech onboarding and profile UX design preview",
    color: "#38bdf8",
    link: "https://www.figma.com/design/a6VCNhB0LH8250bUB2XQvI/SHOWCASE?node-id=0-1&t=zZbVTAKwuRvHSwxl-1",
    linkLabel: "Figma Showcase",
    span: "third",
    caseStudy: {
      overview:
        "An end-to-end EdTech UX design case study helping students discover and connect with nearby tutors through structured onboarding and clear tutor profiles.",
      focus: [
        "Streamlined onboarding flows reducing friction for new students.",
        "Information-rich yet scannable tutor profile layouts.",
        "Interactive prototypes validating core discovery journeys.",
      ],
      architecture: [
        "User flows, wireframes, and component systems in Figma.",
        "Clickable prototypes covering discovery-to-connection workflows.",
      ],
      role: "UI/UX Designer",
      category: "UI/UX Design",
    },
  };

export default tutorPlatform;
