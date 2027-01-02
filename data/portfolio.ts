// Barrel re-export — edit individual files under:
//   data/experience/<slug>.ts
//   data/projects/<slug>.ts
//   data/skills.ts
// See data/CONTENT_GUIDE.md for field semantics and how to add new entries.

export type {
  CompanyLink,
  ExperienceItem,
  ExperienceTimelineStep,
  ProjectItem,
  ProjectLink,
  SkillGroup,
  SkillItem,
} from "./types";

export { experiences, getExperienceBySlug } from "./experience";
export { projects, getProjectBySlug } from "./projects";
export { skillGroups } from "./skills";
