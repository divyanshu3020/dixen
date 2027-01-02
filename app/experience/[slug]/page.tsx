import type { Metadata } from "next";
import Image from "next/image";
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

  const hasIssues = Boolean(exp.detail.issues?.length);
  const toc = [
    { id: "overview", label: "Overview" },
    ...(exp.detail.workingSpecs?.length
      ? [{ id: "specs", label: "Working specs" }]
      : []),
    ...(hasIssues
      ? exp.detail.issues!.map((issue, idx) => ({
          id: `issue-${idx}`,
          label: issue.title,
        }))
      : [
          ...(exp.detail.metrics?.length
            ? [{ id: "impact", label: "Key impact" }]
            : []),
          ...exp.detail.timeline.map((step, idx) => ({
            id: `section-${idx}`,
            label: step.title,
          })),
          ...(exp.detail.diagramNote
            ? [{ id: "diagrams", label: "Diagrams" }]
            : []),
        ]),
    ...(exp.detail.methodologyNote ? [{ id: "notes", label: "Notes" }] : []),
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
      className="min-h-screen bg-[#050507] text-[#f2f2f2] font-sans overflow-x-clip"
      style={{
        background: `radial-gradient(ellipse 60% 36% at 50% 0%, ${exp.color}1c, transparent 70%), radial-gradient(ellipse 40% 30% at 90% 15%, rgba(236,72,153,0.07), transparent 70%), #050507`,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Signature dark glass top bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050507]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-12 sm:h-14 flex items-center justify-between gap-3">
          <Link
            href="/#experience"
            className="text-xs sm:text-sm text-white/65 hover:text-white transition-colors shrink-0"
          >
            ← Experience
          </Link>
          <span className="text-xs font-mono text-white/35 truncate hidden sm:inline">
            {exp.company}
          </span>
          <a
            href={SITE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-white text-[#050507] hover:bg-purple-200 transition-colors shrink-0"
          >
            Resume ↗
          </a>
        </div>
      </header>

      {/* 3-column layout on desktop: Left Outline · Center Story · Right Company & Tech */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-[190px_minmax(0,1fr)_220px] gap-8 lg:gap-10 xl:gap-14 items-start">
        {/* LEFT RAIL — Minimal sticky topic outline */}
        <aside className="hidden lg:block sticky top-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-purple-300/70 mb-4">
            Outline
          </p>
          <nav
            aria-label="Article outline"
            className="border-l border-white/10"
          >
            <ul className="space-y-1.5">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block pl-3.5 py-1 text-[13px] leading-snug text-white/50 hover:text-white border-l-2 border-transparent hover:border-purple-400 -ml-px transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* CENTER — Readable story only (zero redundancy) */}
        <article className="min-w-0 max-w-[680px] mx-auto w-full">
          <p className="font-comforter text-xl sm:text-2xl leading-none text-pink-300/85 mb-1">
            work story
          </p>
          <p
            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] mb-2.5 sm:mb-3"
            style={{ color: exp.color }}
          >
            {exp.period} · {exp.type ?? "Role"} · {exp.location}
          </p>

          <h1 className="font-sans font-bold sm:font-extrabold text-[24px] sm:text-[40px] lg:text-[46px] text-white tracking-[-0.025em] sm:tracking-[-0.03em] leading-[1.15] sm:leading-[1.08] pb-5 sm:pb-8 mb-5 sm:mb-8 border-b border-white/[0.09] break-words">
            {exp.role}
          </h1>

          {/* Mobile-only compact Company links & Technologies below title */}
          <div className="lg:hidden space-y-4 pb-5 mb-5 border-b border-white/[0.09]">
            {exp.companyLinks && exp.companyLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px]">
                {exp.companyLinks.map((cl) => (
                  <a
                    key={cl.url}
                    href={cl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4"
                  >
                    {cl.label} ↗
                  </a>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-x-3.5 gap-y-2">
              {exp.tags.map((tag) => {
                const matched = findSkillIcon(tag);
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/70"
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
                        className="shrink-0 opacity-90"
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

          {/* Mobile collapsible outline */}
          <details className="lg:hidden mb-7 pb-4 border-b border-white/[0.09]">
            <summary className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55 cursor-pointer select-none">
              Outline ({toc.length} sections)
            </summary>
            <ul className="mt-3 space-y-2 pl-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[13.5px] text-white/70 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          {/* Editorial body — lighter & tighter on mobile, generous on desktop */}
          <div className="font-sans text-[#d8d8de] text-[14.5px] sm:text-[17px] leading-[1.72] sm:leading-[1.78] space-y-8 sm:space-y-12">
            <section id="overview" className="scroll-mt-24">
              <p>{exp.detail.overview}</p>
            </section>

            {/* Working specs (when provided) */}
            {exp.detail.workingSpecs && exp.detail.workingSpecs.length > 0 && (
              <section id="specs" className="scroll-mt-24">
                <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-4">
                  Working specs
                </h2>
                <ul className="space-y-3 list-disc pl-6 marker:text-white/35">
                  {exp.detail.workingSpecs.map((item) => (
                    <li key={item} className="text-[17px] sm:text-[18px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Structured problem -> thought process -> diagram -> solution -> results narrative */}
            {hasIssues ? (
              exp.detail.issues!.map((issue, idx) => (
                <section
                  key={issue.title}
                  id={`issue-${idx}`}
                  className="scroll-mt-24 pt-10 border-t border-white/10 space-y-6"
                >
                  <div>
                    <p
                      className="font-mono text-[11px] uppercase tracking-[0.16em] mb-2"
                      style={{ color: exp.color }}
                    >
                      {issue.label}
                    </p>
                    <h2 className="font-sans text-2xl sm:text-[28px] font-bold text-white tracking-tight leading-snug">
                      {issue.title}
                    </h2>
                  </div>

                  <div>
                    <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.1em] text-white/50 mb-2">
                      The issue
                    </h3>
                    <p>{issue.problem}</p>
                  </div>

                  <div>
                    <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.1em] text-white/50 mb-2">
                      Thought process
                    </h3>
                    <p>{issue.thoughtProcess}</p>
                  </div>

                  {issue.diagramImage ? (
                    <figure className="py-2">
                      <div className="relative w-full aspect-[16/9] overflow-hidden rounded-sm">
                        <Image
                          src={issue.diagramImage}
                          alt={
                            issue.diagramAlt ??
                            `${issue.title} system design diagram`
                          }
                          fill
                          sizes="(max-width: 768px) 100vw, 680px"
                          className="object-contain bg-black/40"
                        />
                      </div>
                      {issue.diagramAlt && (
                        <figcaption className="mt-2.5 text-center font-sans text-xs text-white/40">
                          {issue.diagramAlt}
                        </figcaption>
                      )}
                    </figure>
                  ) : issue.diagramPlaceholder ? (
                    <blockquote
                      className="border-l-2 pl-5 py-1 italic font-sans text-sm text-white/45"
                      style={{ borderColor: `${exp.color}80` }}
                    >
                      {issue.diagramPlaceholder}
                    </blockquote>
                  ) : null}

                  <div>
                    <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.1em] text-white/50 mb-2">
                      How I solved it
                    </h3>
                    <p>{issue.solution}</p>
                  </div>

                  {issue.results && issue.results.length > 0 && (
                    <div className="pt-4 pb-2 border-t border-white/[0.08] font-sans grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {issue.results.map((m) => (
                        <div key={m.label}>
                          <p
                            className="text-3xl font-bold leading-none"
                            style={{ color: exp.color }}
                          >
                            {m.value}
                          </p>
                          <p className="text-sm text-white/80 mt-1.5">
                            {m.label}
                          </p>
                          {m.sub && (
                            <p className="text-xs text-white/40 mt-0.5">
                              {m.sub}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))
            ) : (
              <>
                {/* Impact numbers as clean flat editorial row */}
                {exp.detail.metrics && exp.detail.metrics.length > 0 && (
                  <section
                    id="impact"
                    className="scroll-mt-24 py-6 border-y border-white/10 font-sans grid grid-cols-1 sm:grid-cols-3 gap-6"
                  >
                    {exp.detail.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="text-3xl font-bold text-white leading-none">
                          {m.value}
                        </p>
                        <p className="text-sm text-white/75 mt-1.5">
                          {m.label}
                        </p>
                        {m.sub && (
                          <p className="text-xs text-white/40 mt-0.5">
                            {m.sub}
                          </p>
                        )}
                      </div>
                    ))}
                  </section>
                )}

                {/* Milestones as clean headings + readable serif paragraphs */}
                {exp.detail.timeline.map((step, idx) => (
                  <section
                    key={step.phase}
                    id={`section-${idx}`}
                    className="scroll-mt-24"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/35 mb-2">
                      {step.phase}
                    </p>
                    <h2 className="font-sans text-2xl sm:text-[26px] font-bold text-white tracking-tight leading-snug mb-3">
                      {step.title}
                    </h2>
                    <p>{step.detail}</p>
                  </section>
                ))}

                {/* Quiet diagram placeholder */}
                {exp.detail.diagramNote && (
                  <section id="diagrams" className="scroll-mt-24">
                    <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-3">
                      Architecture &amp; lifecycle diagrams
                    </h2>
                    <blockquote className="border-l-2 border-white/25 pl-5 italic text-white/55 text-[17px]">
                      {exp.detail.diagramNote}
                    </blockquote>
                  </section>
                )}
              </>
            )}

            {/* Measurement / context note */}
            {exp.detail.methodologyNote && (
              <section id="notes" className="scroll-mt-24">
                <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-3">
                  Measurement note
                </h2>
                <blockquote className="border-l-2 border-white/25 pl-4 sm:pl-5 italic text-white/60 text-[13.5px] sm:text-[16px]">
                  {exp.detail.methodologyNote}
                </blockquote>
              </section>
            )}
          </div>

          {/* Flat Prev / Next — side-by-side on mobile & desktop */}
          <nav
            aria-label="Experience navigation"
            className="mt-12 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-2 gap-4 items-start font-sans"
          >
            <Link href={`/experience/${prevExp.slug}`} className="group min-w-0">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-white/35 block mb-1">
                ← Previous
              </span>
              <span className="text-sm sm:text-base font-medium text-white/80 group-hover:text-white transition-colors block leading-snug">
                {prevExp.role}
              </span>
              <span className="text-[11px] sm:text-xs text-white/40 block mt-0.5">
                {prevExp.company}
              </span>
            </Link>
            <Link
              href={`/experience/${nextExp.slug}`}
              className="group text-right min-w-0"
            >
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-white/35 block mb-1">
                Next →
              </span>
              <span className="text-sm sm:text-base font-medium text-white/80 group-hover:text-white transition-colors block leading-snug">
                {nextExp.role}
              </span>
              <span className="text-[11px] sm:text-xs text-white/40 block mt-0.5">
                {nextExp.company}
              </span>
            </Link>
          </nav>
        </article>

        {/* RIGHT RAIL — Desktop only (mobile renders compact inline version under title) */}
        <aside className="hidden lg:block sticky top-24 space-y-8">
          {exp.companyLinks && exp.companyLinks.length > 0 && (
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-purple-300/70 mb-3">
                Company
              </p>
              <ul className="space-y-2.5 text-sm">
                {exp.companyLinks.map((cl) => (
                  <li key={cl.url}>
                    <a
                      href={cl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-purple-300 underline underline-offset-4 transition-colors"
                    >
                      {cl.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-6 border-t border-white/10">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-3.5">
              Technologies
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 lg:block lg:space-y-2.5">
              {exp.tags.map((tag) => {
                const matched = findSkillIcon(tag);
                return (
                  <li
                    key={tag}
                    className="flex items-center gap-2.5 font-mono text-xs text-white/75"
                  >
                    {matched && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={matched.icon}
                        alt=""
                        aria-hidden="true"
                        width={14}
                        height={14}
                        loading="lazy"
                        decoding="async"
                        className="shrink-0 opacity-90"
                        style={{
                          filter: matched.invert
                            ? "invert(1) brightness(0.95)"
                            : "none",
                        }}
                      />
                    )}
                    <span>{tag}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="pt-6 border-t border-white/10">
            <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 ring-1 ring-white/15">
              <Image
                src="/images/meava.png"
                alt={SITE.name}
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
