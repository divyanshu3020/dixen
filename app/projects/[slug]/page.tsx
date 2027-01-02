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

  const hasNewFlow = Boolean(
    project.caseStudy.objective ||
      project.caseStudy.stackChoices?.length ||
      project.caseStudy.steps?.length
  );

  const toc = [
    ...(project.caseStudy.objective
      ? [{ id: "objective", label: "Objective" }]
      : []),
    { id: "overview", label: hasNewFlow ? "Intro" : "Overview" },
    ...(project.caseStudy.stackChoices?.length
      ? [{ id: "stack-why", label: "Tech stack & why" }]
      : []),
    ...(project.caseStudy.steps?.length
      ? [{ id: "steps", label: "How it works" }]
      : []),
    ...(!hasNewFlow && project.caseStudy.flow?.length
      ? [{ id: "flow", label: "System flow" }]
      : []),
    ...(!hasNewFlow
      ? [
          { id: "focus", label: "Engineering focus" },
          { id: "architecture", label: "Architecture & delivery" },
        ]
      : []),
    ...(project.caseStudy.result ? [{ id: "result", label: "Result" }] : []),
    ...(project.caseStudy.scope ? [{ id: "scope", label: "Project scope" }] : []),
    ...(project.caseStudy.verificationNote
      ? [{ id: "verification", label: "Verification & benchmarks" }]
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
      className="min-h-screen bg-[#050507] text-[#f2f2f2] font-sans overflow-x-clip"
      style={{
        background: `radial-gradient(ellipse 60% 36% at 50% 0%, ${project.color}1c, transparent 70%), radial-gradient(ellipse 40% 30% at 90% 15%, rgba(168,85,247,0.08), transparent 70%), #050507`,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Signature dark glass top bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050507]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-12 sm:h-14 flex items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="text-xs sm:text-sm text-white/65 hover:text-white transition-colors shrink-0"
          >
            ← Projects
          </Link>
          <span className="text-xs font-mono text-white/35 truncate hidden sm:inline">
            {project.title}
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-white text-[#050507] hover:bg-purple-200 transition-colors shrink-0"
          >
            {project.linkLabel ?? "Open"} ↗
          </a>
        </div>
      </header>

      {/* 3-column layout on desktop: Left Outline · Center Article · Right Links & Tech */}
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

        {/* CENTER — Readable article only (zero redundancy) */}
        <article className="min-w-0 max-w-[680px] mx-auto w-full">
          <p className="font-comforter text-xl sm:text-2xl leading-none text-pink-300/85 mb-1">
            case study {project.number}
          </p>
          <p
            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] mb-2.5 sm:mb-3"
            style={{ color: project.color }}
          >
            {project.subtitle} · {project.caseStudy.role}
          </p>

          <h1 className="font-sans font-bold sm:font-extrabold text-[26px] sm:text-[42px] lg:text-[50px] text-white tracking-[-0.025em] sm:tracking-[-0.03em] leading-[1.12] sm:leading-[1.08] mb-3 sm:mb-4 break-words">
            {project.title}
          </h1>

          <p className="font-sans text-white/60 text-[14.5px] sm:text-[19px] leading-[1.55] pb-5 sm:pb-8 mb-5 sm:mb-8 border-b border-white/[0.09]">
            {project.description}
          </p>

          {/* Mobile-only compact Links & Technologies below title */}
          <div className="lg:hidden space-y-4 pb-5 mb-5 border-b border-white/[0.09]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px]">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4"
              >
                {project.linkLabel ?? "View Source"} ↗
              </a>
              {project.links?.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 underline underline-offset-4"
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-3.5 gap-y-2">
              {project.tags.map((tag) => {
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

          {/* Hero visual / diagram slot */}
          {project.media && (
            <figure className="mb-10">
              {isVideo ? (
                <video
                  src={project.media}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={project.mediaAlt ?? `${project.title} preview`}
                  className="w-full rounded-sm max-h-[480px] object-cover block"
                />
              ) : (
                <div className="relative w-full aspect-[16/9] overflow-hidden rounded-sm">
                  <Image
                    src={project.media}
                    alt={project.mediaAlt ?? `${project.title} preview`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 680px"
                    className="object-cover"
                  />
                </div>
              )}
              {project.mediaAlt && (
                <figcaption className="mt-2.5 text-center text-xs text-white/40 font-sans">
                  {project.mediaAlt}
                </figcaption>
              )}
            </figure>
          )}

          {/* Editorial body — lighter & tighter on mobile, generous on desktop */}
          <div className="font-sans text-[#d8d8de] text-[14.5px] sm:text-[17px] leading-[1.72] sm:leading-[1.78] space-y-8 sm:space-y-12">
            {project.caseStudy.objective && (
              <section id="objective" className="scroll-mt-24">
                <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-3">
                  Objective
                </h2>
                <p>{project.caseStudy.objective}</p>
              </section>
            )}

            <section id="overview" className="scroll-mt-24">
              {hasNewFlow && (
                <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-3">
                  Intro
                </h2>
              )}
              <p>{project.caseStudy.overview}</p>
            </section>

            {project.caseStudy.stackChoices &&
              project.caseStudy.stackChoices.length > 0 && (
                <section id="stack-why" className="scroll-mt-24">
                  <h2 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight mb-5">
                    Tech stack &amp; why
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                    {project.caseStudy.stackChoices.map((item) => {
                      const matched =
                        findSkillIcon(item.name) ??
                        findSkillIcon(item.name.split(/\s|\+/)[0]);
                      return (
                        <div
                          key={item.name}
                          className="pb-4 border-b border-white/[0.08]"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            {matched && (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={matched.icon}
                                alt=""
                                aria-hidden="true"
                                width={15}
                                height={15}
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
                            <span className="font-sans text-[15px] font-semibold text-white tracking-tight">
                              {item.name}
                            </span>
                          </div>
                          <p className="font-sans text-[13.5px] font-normal text-white/55 leading-relaxed">
                            {item.reason}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

            {project.caseStudy.steps && project.caseStudy.steps.length > 0 && (
              <section id="steps" className="scroll-mt-24">
                <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-5">
                  How it works
                </h2>
                <ol className="space-y-4">
                  {project.caseStudy.steps.map((step, idx) => (
                    <li
                      key={step.title}
                      className="flex items-start gap-4 pb-4 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                    >
                      <span
                        className="font-mono text-xs mt-1 shrink-0"
                        style={{ color: project.color }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-white leading-snug">
                          {step.title}
                        </p>
                        {step.note && (
                          <p className="text-[15px] text-white/65 leading-relaxed mt-1">
                            {step.note}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {!hasNewFlow &&
              project.caseStudy.flow &&
              project.caseStudy.flow.length > 0 && (
                <section id="flow" className="scroll-mt-24">
                  <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-4">
                    System flow
                  </h2>
                  <p
                    className="font-mono text-[13px] sm:text-[14px] text-white/80 leading-[2] border-l-2 pl-5 py-1"
                    style={{ borderColor: `${project.color}aa` }}
                  >
                    {project.caseStudy.flow.join("  →  ")}
                  </p>
                  <p className="mt-3 font-sans text-xs text-white/40 italic">
                    Diagram placeholder — add your request lifecycle &amp;
                    component-mapping images here whenever ready.
                  </p>
                </section>
              )}

            {!hasNewFlow && (
              <>
                <section id="focus" className="scroll-mt-24">
                  <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-4">
                    Engineering focus
                  </h2>
                  <ul className="space-y-4 list-disc pl-6 marker:text-white/35">
                    {project.caseStudy.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section id="architecture" className="scroll-mt-24">
                  <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-4">
                    Architecture &amp; delivery
                  </h2>
                  <ul className="space-y-4 list-disc pl-6 marker:text-white/35">
                    {project.caseStudy.architecture.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              </>
            )}

            {project.caseStudy.result && (
              <section id="result" className="scroll-mt-24">
                <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-3">
                  Result
                </h2>
                <p>{project.caseStudy.result}</p>
              </section>
            )}

            {project.caseStudy.scope && (
              <section id="scope" className="scroll-mt-24 space-y-6">
                <h2 className="font-sans text-2xl font-bold text-white tracking-tight">
                  Project scope &amp; decisions
                </h2>
                <p>{project.caseStudy.scope.objective}</p>

                <div>
                  <h3 className="font-sans text-base font-semibold text-white mb-2.5">
                    What was implemented
                  </h3>
                  <ul className="space-y-2.5 list-disc pl-6 marker:text-emerald-400/70">
                    {project.caseStudy.scope.implemented.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-sans text-base font-semibold text-white mb-2.5">
                    Out of scope
                  </h3>
                  <ul className="space-y-2.5 list-disc pl-6 marker:text-white/35">
                    {project.caseStudy.scope.outOfScope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-sans text-base font-semibold text-white mb-2.5">
                    Production considerations
                  </h3>
                  <ul className="space-y-2.5 list-disc pl-6 marker:text-purple-300/70">
                    {project.caseStudy.scope.productionConsiderations.map(
                      (item) => (
                        <li key={item}>{item}</li>
                      )
                    )}
                  </ul>
                </div>
              </section>
            )}

            {project.caseStudy.verificationNote && (
              <section id="verification" className="scroll-mt-24">
                <h2 className="font-sans text-2xl font-bold text-white tracking-tight mb-3">
                  Verification &amp; benchmarks
                </h2>
                <blockquote className="border-l-2 border-white/25 pl-5 italic text-white/65">
                  {project.caseStudy.verificationNote}
                </blockquote>
              </section>
            )}
          </div>

          {/* Flat Prev / Next — side-by-side on mobile & desktop */}
          <nav
            aria-label="Project navigation"
            className="mt-12 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-2 gap-4 items-start font-sans"
          >
            <Link href={`/projects/${prevProject.slug}`} className="group min-w-0">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-white/35 block mb-1">
                ← Previous
              </span>
              <span className="text-sm sm:text-base font-medium text-white/80 group-hover:text-white transition-colors block leading-snug">
                {prevProject.title}
              </span>
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group text-right min-w-0"
            >
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-white/35 block mb-1">
                Next →
              </span>
              <span className="text-sm sm:text-base font-medium text-white/80 group-hover:text-white transition-colors block leading-snug">
                {nextProject.title}
              </span>
            </Link>
          </nav>
        </article>

        {/* RIGHT RAIL — Desktop only (mobile renders compact inline version under title) */}
        <aside className="hidden lg:block sticky top-24 space-y-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-purple-300/70 mb-3">
              Links &amp; repos
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-purple-300 underline underline-offset-4 transition-colors"
                >
                  {project.linkLabel ?? "View Source"} ↗
                </a>
              </li>
              {project.links?.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/65 hover:text-white underline underline-offset-4 transition-colors"
                  >
                    {item.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-white/10">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-3.5">
              Technologies
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 lg:block lg:space-y-2.5">
              {project.tags.map((tag) => {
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
