import type { ExperienceItem } from "../types";

const ellemoraShopifyIntern: ExperienceItem = {
  slug: "ellemora-shopify-intern",
  role: "Shopify Developer Intern",
  company: "Ellemora",
  companyLinks: [{ label: "Ellemora", url: "https://ellemora.com/" }],
  period: "Dec 2025 – Jan 2026",
  location: "On-site",
  type: "Internship",
  description:
    "Built and refined Shopify storefront sections using Liquid templates and theme customization, focusing on mobile responsiveness, cleaner layout hierarchy, and storefront load performance.",
  tags: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
  color: "#a855f7",
  detail: {
    overview:
      "A focused storefront engineering internship improving Ellemora's Shopify theme with custom Liquid sections, cleaner visual hierarchy, and mobile-first responsiveness.",

    workingSpecs: [
      "Role: Shopify Developer Intern (On-site).",
      "Owned surfaces: Custom Shopify storefront sections, theme templates, and mobile layout polish.",
      "Core stack: Shopify, Liquid, JavaScript, HTML, CSS.",
    ],

    issues: [
      {
        label: "Issue 01 · Storefront Customization",
        title: "Building Reusable Liquid Theme Sections",
        problem:
          "Standard storefront sections didn't always match the desired brand presentation or layout flexibility needed for merchandising.",
        thoughtProcess:
          "Using modular Liquid sections instead of hardcoding edits inside theme layouts kept changes manageable and easier to reuse across the store. TODO: Add any specific section or Liquid quirk you solved.",
        diagramPlaceholder:
          "Diagram slot — add a Shopify theme section / template hierarchy diagram or before/after screenshot here.",
        solution:
          "Built and refined reusable Shopify storefront sections using Liquid templates and theme customization.",
      },
      {
        label: "Issue 02 · Mobile UX & Load Speed",
        title: "Responsive Hierarchy & Cleaner Markup",
        problem:
          "Storefront sections needed tighter mobile responsiveness and cleaner visual hierarchy without adding unnecessary weight to page loads.",
        thoughtProcess:
          "Streamlining markup and prioritizing clear spacing across breakpoints improved readability and kept storefront assets lightweight. TODO: Add any before/after observations or metrics if measured.",
        solution:
          "Refined layout hierarchy across mobile and desktop breakpoints and streamlined storefront markup for better load performance.",
      },
    ],

    timeline: [],
  },
};

export default ellemoraShopifyIntern;
