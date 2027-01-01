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
    return {
      title: "Project Not Found",
    };
  }

  const url = `${SITE.url}/projects/${project.slug}`;

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: `${project.description} Built with ${project.tags.join(", ")}.`,
    keywords: [
      project.title,
      ...project.tags,
      project.subtitle,
      SITE.name,
      "Case Study",
    ],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${SITE.name}`,
      description: project.description,
      url,
      type: "article",
      siteName: `${SITE.name} — ${SITE.alternateName}`,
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

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE.url,
          },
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
        author: {
          "@type": "Person",
          name: SITE.name,
          url: SITE.url,
        },
        genre: project.caseStudy.category,
      },
    ],
  };

  return (
    <main
      className="min-h-screen bg-[#050507] text-white font-sans relative overflow-x-hidden"
      style={{
        background: `radial-gradient(ellipse 55% 40% at 50% 0%, ${project.color}1f, transparent 70%), #050507`,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Sticky minimal header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050507]/85 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="text-xs sm:text-sm font-medium text-white/75 hover:text-white transition-colors"
          >
            ← All Projects
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 truncate">
            /projects/{project.slug}
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold transition-colors shrink-0 hover:text-white"
            style={{ color: project.color }}
          >
            {project.linkLabel ?? "External ↗"}
          </a>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        {/* Eyebrow & Title */}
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
              className="font-mono text-xs uppercase tracking-[0.18em]"
              style={{ color: project.color }}
            >
              {project.number} · {project.subtitle}
            </span>
          </div>

          <h1
            className="font-docallisme text-white leading-[0.95] tracking-wide mb-4"
            style={{ fontSize: "clamp(38px, 7vw, 72px)" }}
          >
            {project.title}
          </h1>

          <p className="text-white/75 text-base sm:text-lg leading-relaxed max-w-2xl">
            {project.description}
          </p>
        </div>

        {/* Metadata bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-5 border-y border-white/10 mb-10">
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
          <div className="col-span-2 sm:col-span-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-1">
              Author
            </p>
            <p className="text-sm font-medium text-white/90">{SITE.name}</p>
          </div>
        </div>

        {/* Media showcase (only rendered when a verified media asset exists) */}
        {project.media && (
          <div className="mb-10 rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0f]">
            {isVideo ? (
              <video
                src={project.media}
                autoPlay
                loop
                muted
                playsInline
                aria-label={project.mediaAlt ?? `${project.title} preview`}
                className="w-full max-h-[460px] object-cover block"
              />
            ) : (
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={project.media}
                  alt={project.mediaAlt ?? `${project.title} preview`}
                  fill
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        )}

        {/* Overview */}
        <section className="mb-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300/85 mb-3">
            Overview
          </h2>
          <p className="text-white/80 text-base leading-relaxed">
            {project.caseStudy.overview}
          </p>
        </section>

        {/* Key Focus & Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <section className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-300/90 mb-4">
              Key Engineering &amp; Design Focus
            </h2>
            <ul className="space-y-3">
              {project.caseStudy.focus.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                    style={{ background: project.color }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300/90 mb-4">
              Architecture &amp; Delivery
            </h2>
            <ul className="space-y-3">
              {project.caseStudy.architecture.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed"
                >
                  <span className="font-mono text-[11px] text-white/40 mt-0.5 shrink-0">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Tech stack */}
        <section className="mb-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 mb-3">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {project.tags.map((tag) => {
              const matched = findSkillIcon(tag);
              return (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.03] font-mono text-xs text-white/85"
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
        </section>

        {/* Actions */}
        <div className="flex flex-col gap-5 pb-12 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full text-sm font-semibold bg-white text-black hover:bg-purple-200 transition-colors"
            >
              {project.linkLabel ?? "View Source"} ↗
            </a>
            <a
              href={SITE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-sm font-medium border border-white/15 text-white/85 hover:text-white hover:border-white/35 transition-colors"
            >
              Resume (PDF) ↗
            </a>
            <Link
              href="/#contact"
              className="text-sm font-medium text-white/65 hover:text-white border-b border-white/20 hover:border-purple-400 pb-0.5 transition-colors"
            >
              Discuss this project
            </Link>
          </div>

          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mr-1">
                Repositories:
              </span>
              {project.links.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono border border-white/12 bg-white/[0.03] text-white/80 hover:text-white hover:border-purple-400/60 transition-colors"
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Previous / Next navigation */}
        <nav
          aria-label="Project navigation"
          className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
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
    </main>
  );
}
