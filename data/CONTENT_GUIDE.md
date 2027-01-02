# Content Guide — Adding Projects & Experience

Every experience and project lives in its **own file** under `data/`, so adding or editing a story never requires scrolling through a giant file.

```text
data/
├── types.ts             # Shared TypeScript interfaces
├── skills.ts            # Homepage Toolkit rows & icons
├── portfolio.ts         # Re-export barrel (do not edit usually)
├── CONTENT_GUIDE.md     # This guide
├── experience/
│   ├── index.ts         # Ordering (newest first) + getExperienceBySlug()
│   └── <slug>.ts        # One file per role
└── projects/
    ├── index.ts         # Ordering on homepage bento grid + getProjectBySlug()
    └── <slug>.ts        # One file per project
```

---

## Page Layout & Design Semantics

Both `/projects/[slug]` and `/experience/[slug]` use a **3-column editorial layout** on the portfolio's `#050507` obsidian canvas with ambient accent glow:

- **Left sticky rail (`Outline`)** — auto-generated from your section headings (no manual config needed).
- **Center column (`max-w-[680px]`)** — readable story only (eyebrow, `<h1>` headline, prose, diagrams, prev/next nav). Uses **`font-comforter`** for the eyebrow and crisp **`Geist` (`font-sans`)** for headings and body (`16px–17px`, `leading-[1.78]`).
- **Right sticky rail (always visible, zero boxes)** — external links / company links, Technologies with icons, and your circular avatar.

> **Important CSS note:** Keep `overflow-x-clip` (never `overflow-x-hidden`) on `<main>` and `body` so both sticky sidebars stay pinned while scrolling.

> **Icons:** Skill icons are matched automatically by name via `lib/skillIcons.ts` from `data/skills.ts`. Match the exact spelling (e.g. `"TypeScript"`, `"Next.js"`, `"PostgreSQL"`, `"Tailwind CSS"`). In `stackChoices`, compound names like `"Cloudflare Workers"` or `"Fastify + TypeScript"` automatically fall back to the first word for icon lookup.

---

## 1. Adding a New Experience

1. Create `data/experience/<your-slug>.ts` (copy `cladbe-property-new-sde1.ts`).
2. Import and add it to `experiences` in `data/experience/index.ts` (keep **newest first**).
3. It automatically gets:
   - A clean, scannable row on the homepage Experience timeline
   - Its own SSG page at `/experience/<your-slug>`
   - An entry in `/sitemap.xml`

### Recommended Experience Story Flow

```text
Overview → Working specs → Issues (The issue · Thought process · Diagram · How I solved it · Results) → Measurement note
```

### Experience fields & semantics

| Field | Where it appears | Notes |
| --- | --- | --- |
| `slug` | URL `/experience/<slug>` | Lowercase, kebab-case, unique |
| `role` | `<h1>` headline & homepage row | Plain text (e.g. `"Software Development Engineer (SDE-1)"`) |
| `company` | Header bar & prev/next footer | Full display name |
| `companyLinks` | **Clickable company links** on homepage & **right sticky rail** | Array of `{ label: string, url: string }` (supports dual names like `Cladbe` + `Property.new`) |
| `period` | Meta line under eyebrow | e.g. `"Apr 2026 – Present"` |
| `location` | Meta line | `"On-site"`, `"Remote"`, or `"Hybrid"` |
| `type` | Meta line | `"Full-time"`, `"Internship"`, `"Contract"`, or `"Volunteer"` |
| `current` | Pink dot on homepage | Optional boolean |
| `description` | Homepage Experience row (clamped to 2 lines) | Keep concise and scannable |
| `tags` | Homepage row & **right sticky rail** (with icons) | Auto-matched via `lib/skillIcons.ts` |
| `color` | Ambient background glow, eyebrow & accents | Hex color (e.g. `"#14b8a6"`) |
| `detail.overview` | First paragraph (`#overview`) + Outline `"Overview"` | Sets the scene for the role |
| `detail.workingSpecs` | `"Working specs"` bullet list (`#specs`) + Outline `"Working specs"` | Optional scope, owned surfaces, core stack |
| `detail.issues` | Each issue becomes an `<h2>` section (`#issue-0`, `#issue-1`, ...) + Outline entry | Structured storytelling (see below) |
| `detail.methodologyNote` | `"Measurement note"` blockquote (`#notes`) + Outline `"Notes"` | Optional baseline/context for metrics |
| `detail.timeline` | Legacy fallback | Leave `[]` when using `detail.issues` |

### `detail.issues` item fields

| Field | Where it appears | Notes |
| --- | --- | --- |
| `label` | Small colored eyebrow above `<h2>` | e.g. `"Issue 01 · Frontend Performance"` |
| `title` | `<h2>` heading & **left Outline** | Short, descriptive title |
| `problem` | Under **"The issue"** | What problem or bottleneck existed |
| `thoughtProcess` | Under **"Thought process"** | Your reasoning, trade-offs, system design |
| `diagramImage` | Inline `<figure>` image | Optional path in `/public/images/...` |
| `diagramAlt` | Image `alt` text & `<figcaption>` | Write descriptively for SEO & accessibility |
| `diagramPlaceholder` | Subtle left-bordered note | Shown only when `diagramImage` is not set yet |
| `solution` | Under **"How I solved it"** | What you implemented & shipped |
| `results` | Flat 3-column metrics row | Optional `{ value, label, sub? }[]` — only real verified numbers |

---

## 2. Adding a New Project

1. Create `data/projects/<your-slug>.ts` (copy `divxrag.ts` or `divxurlshortner.ts`).
2. Import and add it to `projects` in `data/projects/index.ts`.
3. It automatically gets:
   - A card on the homepage Projects bento grid
   - Its own SSG page at `/projects/<your-slug>`
   - An entry in `/sitemap.xml` and JSON-LD `ItemList`

### Recommended Project Story Flow

```text
Objective → Intro → Tech stack & why (2-col grid + icons) → How it works (numbered outline) → Result → (optional) Project scope & Verification
```

### Project fields & semantics

| Field | Where it appears | Notes |
| --- | --- | --- |
| `number` | Eyebrow (`case study 01`) & card corner | Zero-padded string (`"01"`, `"02"`, ...) |
| `slug` | URL `/projects/<slug>` | Lowercase, kebab-case, unique |
| `title` | `<h1>` headline & homepage card | Follow `divx*` naming convention for new builds |
| `subtitle` | Eyebrow (`Backend × Infrastructure`) | Short category label |
| `description` | Lead subtitle under `<h1>` & homepage card | 1–2 crisp sentences |
| `media` | Hero image/video in article & hover preview on card | Optional path (`/images/...` or `gifs.*`). Omit if no asset exists yet (no 404s) |
| `mediaAlt` | Image `alt` text & `<figcaption>` | Write descriptively for SEO & accessibility |
| `link` | Primary CTA button (top bar & **right sticky rail**) | Live site URL or main repo URL |
| `linkLabel` | Label for `link` | e.g. `"Live Site"`, `"GitHub Repository"`, `"Figma Showcase"` |
| `links` | Extra links in **right sticky rail** (`Links & repos`) | Optional `{ label, url }[]` — great for split microservices |
| `tags` | Homepage card & **right sticky rail** (with icons) | Auto-matched via `lib/skillIcons.ts` |
| `span` | Homepage bento card width | `"wide"`, `"medium"`, `"third"`, or `"half"` |
| `color` | Ambient glow, eyebrow & step number accent | Hex color |
| `caseStudy.objective` | **"Objective"** (`#objective`) + Outline | What you wanted to make / solve |
| `caseStudy.overview` | **"Intro"** (`#overview`) + Outline | Concise narrative intro |
| `caseStudy.stackChoices` | **"Tech stack & why"** (`#stack-why`) — compact 2-col grid with icons | Optional `{ name, reason }[]` |
| `caseStudy.steps` | **"How it works"** (`#steps`) — numbered outline (`01`, `02`, ...) | Optional `{ title, note? }[]` — add `note` only where something interesting was solved |
| `caseStudy.result` | **"Result"** (`#result`) + Outline | What shipped / outcome |
| `caseStudy.scope` | **"Project scope & decisions"** (`#scope`) + Outline | Optional `{ objective, implemented, outOfScope, productionConsiderations }` |
| `caseStudy.verificationNote` | **"Verification & benchmarks"** blockquote (`#verification`) + Outline | Optional honesty note for benchmarks/tests |
| `caseStudy.focus` / `architecture` / `flow` | Fallback sections | Used automatically if `objective` / `stackChoices` / `steps` are omitted |
| `caseStudy.role` | Eyebrow metadata | e.g. `"Backend & Infrastructure Engineer"` |
| `caseStudy.category` | JSON-LD `genre` | Union type in `data/types.ts` |

---

## 3. Keeping Everything in Sync

When you add or rename a project or role, also update:
- `public/llms.txt` and `public/llms-full.txt` (keeps AI crawlers up to date)
- `lib/site.ts` (if you want new project names in global SEO keywords)
