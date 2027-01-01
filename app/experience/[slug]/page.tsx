import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { experiences, getExperienceBySlug } from "@/data/portfolio";
import { findSkillIcon } from "@/lib/skillIcons";
import { SITE } from "@/lib/site";

interface ExperiencePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return experiences.map((exp) => ({ slug: exp.slug }));
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);

  if (!exp) {
    return { title: "Experience Not Found" };
  }

  return {
    title: `${exp.role} at ${exp.company}`,
    description: `${exp.role} at ${exp.company} (${exp.period}). ${exp.description}`,
    keywords: [exp.company, exp.role, ...exp.tags, SITE.name, SITE.stageName],
    alternates: {
      canonical: `/experience/${exp.slug}`,
    },
    openGraph: {
      title: `${exp.role} at ${exp.company} | ${SITE.name}`,
      description: exp.description,
      url: `${SITE.url}/experience/${exp.slug}`,
      type: "article",
      siteName: `${SITE.name} — ${SITE.stageName}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${exp.role} at ${exp.company} | ${SITE.name}`,
      description: exp.description,
    },
  };
}

export default async function ExperienceDetailPage({
  params,
}: ExperiencePageProps) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);

  if (!exp) {
    notFound();
  }

  const currentIndex = experiences.findIndex((e) => e.slug === exp.slug);
  const prevExp =
    experiences[(currentIndex - 1 + experiences.length) % experiences.length];
  const nextExp = experiences[(currentIndex + 1) % experiences.length];

  const toc = [
    { id: "overview", label: "Overview" },
    ...(exp.detail.timeline.length
      ? [{ id: "story", label: "What I Worked On" }]
      : []),
    ...(exp.detail.diagramNote ? [{ id: "diagrams", label: "Diagrams" }] : []),
    ...(exp.detail.methodologyNote
      ? [{ id: "notes", label: "Notes" }]
      : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Experience",
            item: `${SITE.url}/#experience`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${exp.role} at ${exp.company}`,
            item: `${SITE.url}/experience/${exp.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main
      className="min-h-screen bg-[#050507] text-white font-sans relative overflow-x-hidden"
      style={{
        background: `radial-gradient(ellipse 55% 38% at 50% 0%, ${exp.color}1c, transparent 70%), #050507`,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Minimal top bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050507]/85 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-4">
          <Link
            href="/#experience"
            className="text-xs sm:text-sm font-medium text-white/75 hover:text-white transition-colors shrink-0"
          >
            ← Experience
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 truncate hidden sm:inline">
            /experience/{exp.slug}
          </span>
          <a
            href={SITE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold transition-colors shrink-0 hover:text-white"
            style={{ color: exp.color }}
          >
            Resume ↗
          </a>
        </div>
      </header>

      {/* 3-Column Medium-Style Experience Story Shell */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 flex flex-col lg:flex-row lg:items-start gap-10 xl:gap-14">
        {/* LEFT RAIL — Sticky TOC */}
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

        {/* CENTER COLUMN — Medium-style readable article */}
        <article className="min-w-0 flex-1 max-w-[760px] mx-auto w-full">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: exp.color,
                  boxShadow: `0 0 10px ${exp.color}`,
                }}
              />
              <span
                className="font-mono text-[11px] uppercase tracking-[0.18em]"
                style={{ color: exp.color }}
              >
                {exp.companyLinks && exp.companyLinks.length > 0
                  ? exp.companyLinks.map((cl, idx) => (
                      <span key={cl.url}>
                        <a
                          href={cl.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-white underline decoration-current/40 underline-offset-4 transition-colors"
                        >
                          {cl.label}
                        </a>
                        {idx < exp.companyLinks!.length - 1 && " / "}
                      </span>
                    ))
                  : exp.company}
              </span>
              {exp.current && (
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300">
                  Current
                </span>
              )}
            </div>

            <h1
              className="font-docallisme text-white leading-[0.95] tracking-wide mb-4"
              style={{ fontSize: "clamp(32px, 5.5vw, 58px)" }}
            >
              {exp.role}
            </h1>

            <p className="text-white/60 font-mono text-xs">
              {exp.period} · {exp.type ?? "Role"} · {exp.location}
            </p>
          </div>

          {/* Prose Content */}
          <div className="space-y-10 text-white/80 leading-[1.78]">
            <section id="overview" className="scroll-mt-24">
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                Overview
              </h2>
              <p className="text-[15px] sm:text-[17px] text-white/75">
                {exp.detail.overview}
              </p>
            </section>

            {/* Work Progression Narrative */}
            <section id="story" className="scroll-mt-24">
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-5">
                What I Worked On
              </h2>

              <div className="relative pl-6 sm:pl-8 space-y-8">
                <div
                  className="absolute left-[7px] top-2 bottom-2 w-px pointer-events-none"
                  style={{
                    background: `linear-gradient(to bottom, ${exp.color}, rgba(168,85,247,0.35), rgba(255,255,255,0.08))`,
                  }}
                />

                {exp.detail.timeline.map((step) => (
                  <div key={step.phase} className="relative">
                    <span
                      className="absolute -left-[22px] sm:-left-[30px] top-2 w-2.5 h-2.5 rounded-full border-2 border-[#050507]"
                      style={{
                        background: exp.color,
                        boxShadow: `0 0 10px ${exp.color}aa`,
                      }}
                    />
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.18em] block mb-1"
                      style={{ color: exp.color }}
                    >
                      {step.phase}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[15px] sm:text-[16px] text-white/75 leading-[1.75] mb-3">
                      {step.detail}
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {step.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] text-white/45"
                        >
                          #{tag.toLowerCase().replace(/\s+/g, "-")}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Diagram placeholder slot for request lifecycle & component mapping */}
            {exp.detail.diagramNote && (
              <section
                id="diagrams"
                className="scroll-mt-24 p-6 rounded-2xl border border-dashed border-white/15 bg-white/[0.015]"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-2">
                  Architecture &amp; Lifecycle Diagrams
                </p>
                <p className="text-sm text-white/55 leading-relaxed">
                  {exp.detail.diagramNote}
                </p>
              </section>
            )}

            {/* Measurement note */}
            {exp.detail.methodologyNote && (
              <section
                id="notes"
                className="scroll-mt-24 px-5 py-4 rounded-xl border border-white/10 bg-white/[0.015]"
              >
                <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-1.5">
                  Measurement &amp; Context Note
                </h2>
                <p className="text-sm text-white/65 leading-relaxed">
                  {exp.detail.methodologyNote}
                </p>
              </section>
            )}
          </div>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Experience navigation"
            className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <Link
              href={`/experience/${prevExp.slug}`}
              className="p-4 rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.02] transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 block mb-1">
                ← Previous
              </span>
              <span className="text-sm font-semibold text-white block">
                {prevExp.role}
              </span>
              <span className="text-xs text-purple-300/80">
                {prevExp.company}
              </span>
            </Link>
            <Link
              href={`/experience/${nextExp.slug}`}
              className="p-4 rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.02] sm:text-right transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 block mb-1">
                Next →
              </span>
              <span className="text-sm font-semibold text-white block">
                {nextExp.role}
              </span>
              <span className="text-xs text-purple-300/80">
                {nextExp.company}
              </span>
            </Link>
          </nav>
        </article>

        {/* RIGHT RAIL — Sticky Artifacts, Company Links & Metrics */}
        <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 space-y-5">
          {/* Metrics artifact (when present, e.g., Property.new SDE-1) */}
          {exp.detail.metrics && exp.detail.metrics.length > 0 && (
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-pink-300/85">
                Impact Snapshot
              </p>
              {exp.detail.metrics.map((m) => (
                <div
                  key={m.label}
                  className="pb-3 border-b border-white/[0.08] last:pb-0 last:border-b-0"
                >
                  <p
                    className="font-sans text-2xl font-bold leading-none"
                    style={{ color: exp.color }}
                  >
                    {m.value}
                  </p>
                  <p className="text-xs font-medium text-white/85 mt-1">
                    {m.label}
                  </p>
                  {m.sub && (
                    <p className="font-mono text-[10px] text-white/40 mt-0.5">
                      {m.sub}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Company Links */}
          {exp.companyLinks && exp.companyLinks.length > 0 && (
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-2">
                Company Website
              </p>
              {exp.companyLinks.map((cl) => (
                <a
                  key={cl.url}
                  href={cl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2 rounded-xl border border-white/12 bg-white/[0.02] hover:border-purple-400/55 text-xs font-medium text-white/85 hover:text-white transition-colors"
                >
                  <span>{cl.label}</span>
                  <span>↗</span>
                </a>
              ))}
            </div>
          )}

          {/* Stack */}
          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-3">
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-2">
              {exp.tags.map((tag) => {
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
