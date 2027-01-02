# Divyanshu Singh — Divv the Dev

> Software Development Engineer (SDE) — building scalable web apps, backend microservices, media pipelines, and AI/RAG tools.

**[→ Live Site](https://dixen.vercel.app)** · **[→ Resume (PDF)](https://dixen.vercel.app/sept_2026_cv.pdf)**

---

## Highlights

- **Dedicated Project Case Studies (`/projects/[slug]`)** — 8 statically generated pages covering objective, intro, tech stack & rationale (2-column grid with icons), step-by-step outlines, scope, and verification notes.
- **Dedicated Experience Stories (`/experience/[slug]`)** — 6 statically generated pages written as engineering stories (*Overview → Working specs → Issue → Thought process → Diagram slot → How I solved it → Results*) with clickable company websites.
- **3-Column Editorial Layout** — Minimal sticky **Outline** rail on the left, clean `Geist`-set readable article in the center (`max-w-[680px]`), and always-visible sticky links/company & tech icons on the right.
- **AI & Search Ready** — Dynamic `opengraph-image`, `robots.txt` (explicitly welcoming search & AI crawlers), `sitemap.xml`, JSON-LD (`Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`, `CreativeWork`), `llms.txt`, and `llms-full.txt`.
- **Interactive Footer & Spray Wall** — Persistent guestbook, vibe check, likes, and a community spray-paint canvas backed by **Upstash Redis** (`/spraywall` is `noindex` so it doesn't clutter search).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack, SSG) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS v4** |
| Persistence | **Upstash Redis** (Spray Wall, Guestbook, Likes, Vibes) |
| Fonts | Geist · Geist Mono · Comforter Brush · Docallisme on Street |
| Deploy | **Vercel** |

---

## Aesthetic

`#050507` obsidian canvas · `#f4f4f6` typography · purple (`#a855f7`) & pink (`#ec4899`) ambient accents, with per-project and per-role accent glows.

---

## Project Structure

```text
app/
├── page.tsx                  # Homepage (Hero · Hand · Skills · Experience · Projects · Footer)
├── layout.tsx                # Metadata, fonts, Google verification & JSON-LD @graph
├── opengraph-image.tsx       # Dynamic 1200×630 OG preview image
├── robots.ts                 # Search & AI crawler rules
├── sitemap.ts                # Dynamic sitemap for /, /experience/* & /projects/*
├── experience/[slug]/        # SSG editorial experience stories
├── projects/[slug]/          # SSG project case studies
├── spraywall/                # Community spray wall gallery (noindex)
└── api/                      # Redis-backed guestbook, likes, spray & vibes routes

components/
├── sections/                 # Hero · Hand · Skills · Exp · Proj · Footer · Navbar
└── ui/                       # Reveal · ResumeModal · Iconset · videoWithFallback

data/
├── types.ts                  # Shared TypeScript interfaces
├── skills.ts                 # Homepage Toolkit rows & icons
├── portfolio.ts              # Barrel re-export for experience, projects & skills
├── CONTENT_GUIDE.md          # Local field reference & editing guide
├── experience/               # One file per role + index.ts
└── projects/                 # One file per project + index.ts

lib/
├── site.ts                   # Single source of truth for identity, URL & SEO constants
├── redis.ts                  # Upstash Redis client
├── skillIcons.ts             # Automatic tag-to-icon matcher
└── media.ts                  # Video media paths

public/
├── llms.txt & llms-full.txt  # Structured context for AI answer engines
├── images/ & videos/         # Portfolio assets
├── fonts/                    # Local display font
└── sept_2026_cv.pdf          # Resume PDF (tailored subset; site is the complete record)
```

---

## Local Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint check
npm run build    # Production build
```

---

## ⚠️ Contributions

This is a personal portfolio. **Contributions are not accepted.**  
No PRs. No issues. No forks for reuse.  
Feel free to get inspired — just build your own story.

---

*Designed & developed by Divyanshu Singh (Divv the Dev).*
