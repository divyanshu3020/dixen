import type { ExperienceItem } from "../types";
import cladbePropertyNewSde1 from "./cladbe-property-new-sde1";
import cladbePropertyNewIntern from "./cladbe-property-new-intern";
import ellemoraShopifyIntern from "./ellemora-shopify-intern";
import ethicalLearnerVolunteer from "./ethical-learner-volunteer";
import evoAFullstackIntern from "./evo-a-fullstack-intern";
import evoAUiuxIntern from "./evo-a-uiux-intern";

// Ordered newest first — add new experience files above and include them here.
export const experiences: ExperienceItem[] = [
  cladbePropertyNewSde1,
  cladbePropertyNewIntern,
  ellemoraShopifyIntern,
  ethicalLearnerVolunteer,
  evoAFullstackIntern,
  evoAUiuxIntern,
];

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return experiences.find((exp) => exp.slug === slug);
}
