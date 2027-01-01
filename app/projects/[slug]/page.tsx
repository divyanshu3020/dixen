import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/portfolio";
import { findSkillIcon } from "@/lib/skillIcons";
import { SITE } from "@/lib/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: `${project.description} Built with ${project.tags.join(", ")}.`,
    keywords: [
      project.title,
      ...project.tags,
      project.subtitle,
      SITE.name,
      SITE.stageName,
      "Case Study",
    ],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${SITE.name}`,
      description: project.description,
      url: `${SITE.url}/projects/${project.slug}`,
      type: "article",
      siteName: `${SITE.name} — ${SITE.stageName}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${SITE.name}`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const isVideo = Boolean(project.media?.endsWith(".mp4"));

  const toc = [
    { id: "overview", label: "Overview" },
    ...(project.caseStudy.flow?.length
      ? [{ id: "flow", label: "System Flow" }]
      : []),
    { id: "focus", label: "Engineering Focus" },
    { id: "architecture", label: "Architecture" },
    ...(project.caseStudy.scope ? [{ id: "scope", label: "Project Scope" }] : []),
    ...(project.caseStudy.verificationNote
      ? [{ id: "verification", label: "Verification" }]
      : []),
  ];

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE.url}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${SITE.url}/projects/${project.slug}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        headline: `${project.title} — ${project.subtitle}`,
        description: project.caseStudy.overview,
        url: `${SITE.url}/projects/${project.slug}`,
        sameAs: project.link,
        keywords: project.tags.join(", "),
        author: { "@type": "Person", name: SITE.name, url: SITE.url },
        genre: project.caseStudy.category,
      },
    ],
  };

  return (
    <main
      className="min-h-screen bg-[#050507] text-white font-sans relative overflow-x-hidden"
      style={{
        background: `radial-gradient(ellipse 55% 38% at 50% 0%, ${project.color}1c, transparent 70%), #050507`,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Minimal top bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050507]/85 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="text-xs sm:text-sm font-medium text-white/75 hover:text-white transition-colors shrink-0"
          >
            ← Projects
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 truncate hidden sm:inline">
            /projects/{project.slug}
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold transition-colors shrink-0 hover:text-white"
            style={{ color: project.color }}
          >
            {project.linkLabel ?? "External"} ↗
          </a>
        </div>
      </header>

      {/* 3-Column Medium-Style Case Study Shell */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 flex flex-col lg:flex-row lg:items-start gap-10 xl:gap-14">
        {/* LEFT RAIL — Sticky Table of Contents */}
        <aside className="hidden lg:block w-52 shrink-0 sticky top-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mb-3">
            On this page
          </p>
          <nav aria-label="Article sections" className="border-l border-white/10">
            <ul className="space-y-1">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block pl-4 py-1 text-[13px] text-white/55 hover:text-white border-l border-transparent hover:border-purple-400 -ml-px transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* CENTER COLUMN — Medium-style readable blog article */}
        <article className="min-w-0 flex-1 max-w-[760px] mx-auto w-full">
          {/* Article Header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: project.color,
                  boxShadow: `0 0 10px ${project.color}`,
                }}
              />
              <span
                className="font-mono text-[11px] uppercase tracking-[0.18em]"
                style={{ color: project.color }}
              >
                {project.number} · {project.subtitle}
              </span>
            </div>

            <h1
              className="font-docallisme text-white leading-[0.95] tracking-wide mb-4 break-words"
              style={{ fontSize: "clamp(36px, 6vw, 64px)" }}
            >
              {project.title}
            </h1>

            <p className="text-white/70 text-base sm:text-[19px] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Mobile quick links (visible only below lg) */}
          <div className="lg:hidden flex flex-wrap items-center gap-2.5 pb-6 mb-6 border-b border-white/10">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-xs font-semibold bg-white text-black"
            >
              {project.linkLabel ?? "View"} ↗
            </a>
            {project.links?.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full text-xs font-mono border border-white/15 text-white/80"
              >
                {item.label} ↗
              </a>
            ))}
          </div>

          {/* Media / Diagram Stage */}
          {project.media && (
            <figure className="mb-10 rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0f]">
              {isVideo ? (
                <video
                  src={project.media}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={project.mediaAlt ?? `${project.title} preview`}
                  className="w-full max-h-[480px] object-cover block"
                />
              ) : (
                <div className="relative w-full aspect-[16/9]">
                  <Image
                    src={project.media}
                    alt={project.mediaAlt ?? `${project.title} preview`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover"
                  />
                </div>
              )}
              {project.mediaAlt && (
                <figcaption className="px-4 py-2.5 text-[11px] font-mono text-white/40 border-t border-white/[0.06]">
                  {project.mediaAlt}
                </figcaption>
              )}
            </figure>
          )}

          {/* Prose Sections */}
          <div className="space-y-10 text-white/80 leading-[1.78]">
            <section id="overview" className="scroll-mt-24">
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                Overview
              </h2>
              <p className="text-[15px] sm:text-[17px] text-white/75">
                {project.caseStudy.overview}
              </p>
            </section>

            {project.caseStudy.flow && project.caseStudy.flow.length > 0 && (
              <section id="flow" className="scroll-mt-24">
                <h2 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                  Request / System Flow
                </h2>
                <div className="p-5 rounded-2xl border border-white/10 bg-[#08090e]">
                  <ol className="flex flex-wrap items-center gap-2">
                    {project.caseStudy.flow.map((step, idx) => (
                      <li key={step} className="flex items-center gap-2">
                        <span
                          className="px-3 py-1.5 rounded-lg border text-xs font-mono text-white/90 bg-white/[0.025]"
                          style={{ borderColor: `${project.color}55` }}
                        >
                          {step}
                        </span>
                        {idx < project.caseStudy.flow!.length - 1 && (
                          <span
                            className="font-mono text-xs text-white/35"
                            aria-hidden="true"
                          >
                            →
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-4 text-[11px] font-mono text-white/35">
                    Diagram slot — add request lifecycle &amp; component-mapping
                    images here when ready.
                  </p>
                </div>
              </section>
            )}

            <section id="focus" className="scroll-mt-24">
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                Engineering Focus
              </h2>
              <ul className="space-y-3">
                {project.caseStudy.focus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] sm:text-[16px] text-white/75"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                      style={{ background: project.color }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="architecture" className="scroll-mt-24">
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                Architecture &amp; Delivery
              </h2>
              <ul className="space-y-3">
                {project.caseStudy.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] sm:text-[16px] text-white/75"
                  >
                    <span className="font-mono text-xs text-white/40 mt-1.5 shrink-0">
                      →
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.caseStudy.scope && (
              <section
                id="scope"
                className="scroll-mt-24 p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-5"
              >
                <h2 className="font-sans text-xl font-bold text-white tracking-tight">
                  Project Scope &amp; Engineering Decisions
                </h2>
                <p className="text-[15px] text-white/75">
                  {project.caseStudy.scope.objective}
                </p>

                <div className="space-y-4 pt-3 border-t border-white/10">
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300/90 mb-2">
                      Implemented
                    </h3>
                    <ul className="space-y-1.5">
                      {project.caseStudy.scope.implemented.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-white/75"
                        >
                          <span className="text-emerald-400 shrink-0">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 mb-2">
                      Out of Scope
                    </h3>
                    <ul className="space-y-1.5">
                      {project.caseStudy.scope.outOfScope.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-white/65"
                        >
                          <span className="text-white/35 shrink-0">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-purple-300/90 mb-2">
                      Production Considerations
                    </h3>
                    <ul className="space-y-1.5">
                      {project.caseStudy.scope.productionConsiderations.map(
                        (item) => (
                          <li key={item} className="text-sm text-white/65">
                            → {item}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </section>
            )}

            {project.caseStudy.verificationNote && (
              <section
                id="verification"
                className="scroll-mt-24 px-5 py-4 rounded-xl border border-white/10 bg-white/[0.015]"
              >
                <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-1.5">
                  Verification &amp; Benchmarks
                </h2>
                <p className="text-sm text-white/65 leading-relaxed">
                  {project.caseStudy.verificationNote}
                </p>
              </section>
            )}
          </div>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="p-4 rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.02] transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 block mb-1">
                ← Previous
              </span>
              <span className="text-base font-semibold text-white">
                {prevProject.title}
              </span>
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="p-4 rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.02] sm:text-right transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 block mb-1">
                Next →
              </span>
              <span className="text-base font-semibold text-white">
                {nextProject.title}
              </span>
            </Link>
          </nav>
        </article>

        {/* RIGHT RAIL — Sticky Artifacts, Links & Metadata */}
        <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 space-y-5">
          {/* Details */}
          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-1">
                Role
              </p>
              <p className="text-sm font-medium text-white/90">
                {project.caseStudy.role}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-1">
                Category
              </p>
              <p className="text-sm font-medium text-white/90">
                {project.caseStudy.category}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-1">
                Author
              </p>
              <p className="text-sm font-medium text-white/90">
                {SITE.name}
                <span className="block text-xs text-white/45">
                  {SITE.stageName}
                </span>
              </p>
            </div>
          </div>

          {/* Artifacts / Links */}
          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-2">
              Links &amp; Repos
            </p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-white text-black hover:bg-purple-200 text-xs font-semibold transition-colors"
            >
              <span>{project.linkLabel ?? "View Source"}</span>
              <span>↗</span>
            </a>
            {project.links?.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-3.5 py-2 rounded-xl border border-white/12 bg-white/[0.02] hover:border-purple-400/55 text-xs font-mono text-white/80 hover:text-white transition-colors"
              >
                <span className="truncate">{item.label}</span>
                <span>↗</span>
              </a>
            ))}
          </div>

          {/* Stack */}
          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-3">
              Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => {
                const matched = findSkillIcon(tag);
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/12 bg-white/[0.03] font-mono text-[11px] text-white/80"
                  >
                    {matched && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={matched.icon}
                        alt=""
                        aria-hidden="true"
                        width={12}
                        height={12}
                        loading="lazy"
                        decoding="async"
                        className="shrink-0"
                        style={{
                          filter: matched.invert
                            ? "invert(1) brightness(0.95)"
                            : "none",
                        }}
                      />
                    )}
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
