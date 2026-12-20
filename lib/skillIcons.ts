import { skillGroups, type SkillItem } from "@/data/portfolio";

// Normalized lookup map built automatically from skillGroups in data/portfolio.ts
const SKILL_ICON_MAP = new Map<string, SkillItem>();
for (const group of skillGroups) {
  for (const item of group.items) {
    SKILL_ICON_MAP.set(item.name.toLowerCase(), item);
  }
}

// Common tag aliases so slight naming differences match automatically
const TAG_ALIASES: Record<string, string> = {
  "tailwind css": "tailwind",
  shopify: "shopify / liquid",
  liquid: "shopify / liquid",
  "framer motion": "framer",
  "framer-motion": "framer",
  postgres: "postgresql",
  rag: "vector search",
};

export function findSkillIcon(tag: string): SkillItem | undefined {
  const key = tag.toLowerCase().trim();
  const direct = SKILL_ICON_MAP.get(key);
  if (direct) return direct;
  const alias = TAG_ALIASES[key];
  if (alias) return SKILL_ICON_MAP.get(alias);
  return undefined;
}
