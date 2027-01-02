export interface SkillItem {
  name: string;
  icon: string;
  invert?: boolean;
}

export interface SkillGroup {
  label: string;
  items: SkillItem[];
}

export interface ExperienceTimelineStep {
  phase: string;
  title: string;
  detail: string;
  tags: string[];
}

export interface CompanyLink {
  label: string;
  url: string;
}

export interface ExperienceMetric {
  value: string;
  label: string;
  sub?: string;
}

export interface ExperienceIssue {
  /** Short title shown as H2 and in the left Outline rail */
  title: string;
  /** Small eyebrow label above H2, e.g. "Issue 01 · Frontend Performance" */
  label: string;
  /** What the issue / bottleneck was */
  problem: string;
  /** Thought process, trade-offs & architectural reasoning */
  thoughtProcess: string;
  /** Optional path to system design diagram image in /public/images/... */
  diagramImage?: string;
  diagramAlt?: string;
  /** Shown as a subtle slot note until diagramImage is provided */
  diagramPlaceholder?: string;
  /** How it was actually implemented & solved */
  solution: string;
  /** Optional measurable results for this specific issue */
  results?: ExperienceMetric[];
}

export interface ExperienceItem {
  slug: string;
  role: string;
  company: string;
  /** Clickable company website links (supports dual names like Cladbe / Property.new) */
  companyLinks?: CompanyLink[];
  period: string;
  location: string;
  type?: "Full-time" | "Internship" | "Contract" | "Volunteer";
  current?: boolean;
  description: string;
  /** Optional concise bullet highlights (verified outcomes & production work) */
  highlights?: string[];
  tags: string[];
  color: string;
  /** Detailed breakdown rendered on /experience/[slug] */
  detail: {
    overview: string;
    /** Optional working specs (scope, owned surfaces, environment) */
    workingSpecs?: string[];
    metrics?: ExperienceMetric[];
    /** Optional problem -> thought process -> diagram -> solution -> results narrative */
    issues?: ExperienceIssue[];
    timeline: ExperienceTimelineStep[];
    /** Optional diagram/image slots for request lifecycle or component mapping */
    diagramNote?: string;
    methodologyNote?: string;
  };
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectStackChoice {
  name: string;
  reason: string;
}

export interface ProjectStep {
  title: string;
  /** Optional short note only when this step had something interesting to explain or solve */
  note?: string;
}

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  /** Optional path to image (e.g. "/images/foo.png") or mp4 video (e.g. gifs.gif5) */
  media?: string;
  /** Descriptive alt text for SEO & accessibility when media is an image */
  mediaAlt?: string;
  color: string;
  link: string;
  /** Optional label for the primary external link (e.g. "Live Site", "GitHub Repo") */
  linkLabel?: string;
  /** Optional additional links (e.g. split microservice repos, live site + source) */
  links?: ProjectLink[];
  /** Optional Bento width on desktop (defaults automatically if omitted) */
  span?: "wide" | "medium" | "third" | "half";
  /** Structured case-study details rendered on /projects/[slug] */
  caseStudy: {
    /** 1. What this project is trying to solve / what I wanted to make */
    objective?: string;
    /** 2. Intro / overview */
    overview: string;
    /** 3. Tech stack and why each piece was chosen */
    stackChoices?: ProjectStackChoice[];
    /** 4. Scannable outline of steps figured out (+ optional note per step) */
    steps?: ProjectStep[];
    /** 5. Outcome / what shipped */
    result?: string;
    focus: string[];
    architecture: string[];
    /** Optional linear architecture flow steps rendered as a diagram */
    flow?: string[];
    /** Optional honest scope breakdown (objective, implemented, out of scope, production next steps) */
    scope?: {
      objective: string;
      implemented: string[];
      outOfScope: string[];
      productionConsiderations: string[];
    };
    /** Optional honest note on verification, benchmarks, and pending measurements */
    verificationNote?: string;
    role: string;
    category:
      | "Backend & Infrastructure"
      | "AI & Full-Stack"
      | "Web3"
      | "UI/UX Design"
      | "Frontend";
  };
}
