import type { ProjectItem } from "../types";
import divxurlshortner from "./divxurlshortner";
import divxrag from "./divxrag";
import divxidentity from "./divxidentity";
import izaraAi from "./izara-ai";
import dBank from "./d-bank";
import signbridge from "./signbridge";
import tutorPlatform from "./tutor-platform";
import easyToLive from "./easy-to-live";

// Display order on homepage bento grid — add new project files above and include them here.
export const projects: ProjectItem[] = [
  divxurlshortner,
  divxrag,
  divxidentity,
  izaraAi,
  dBank,
  signbridge,
  tutorPlatform,
  easyToLive,
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
