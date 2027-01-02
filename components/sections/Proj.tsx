"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, type ProjectItem } from "@/data/portfolio";
import { findSkillIcon } from "@/lib/skillIcons";
import VideoWithFallback from "@/components/ui/videoWithFallback";
import Reveal from "@/components/ui/Reveal";

function getBentoSpan(project: ProjectItem): string {
  switch (project.span) {
    case "wide":
      return "md:col-span-2 lg:col-span-7";
    case "medium":
      return "lg:col-span-5";
    case "third":
      return "lg:col-span-4";
    case "half":
    default:
      return "lg:col-span-6";
  }
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const isVideo = Boolean(project.media?.endsWith(".mp4"));
  const [mediaFailed, setMediaFailed] = useState(false);
  const [mobilePreview, setMobilePreview] = useState(false);
  const canReveal = !mediaFailed && Boolean(project.media);
  const isTopRow = project.span === "wide" || project.span === "medium";
  const showMediaOnly = canReveal && mobilePreview;
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <div
      className={`group relative flex flex-col justify-between h-full ${
        isTopRow
          ? "min-h-[200px] sm:min-h-[235px]"
          : "min-h-[190px] sm:min-h-[215px]"
      } rounded-2xl overflow-hidden bg-[#09090e] border border-white/[0.08] transition-all duration-250 hover:border-white/25 hover:-translate-y-0.5`}
    >
      {/* Background media — reveals on hover (desktop) OR Preview tap (touch) */}
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-300 ${
          !canReveal
            ? "opacity-100"
            : showMediaOnly
              ? "opacity-100"
              : "opacity-35 md:group-hover:opacity-100"
        }`}
      >
        {canReveal && project.media ? (
          isVideo ? (
            <VideoWithFallback src={project.media} opacity={1} />
          ) : (
            <Image
              src={project.media}
              alt={project.mediaAlt ?? project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
              className="object-cover"
              onError={() => setMediaFailed(true)}
            />
          )
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 80% 70% at 88% 12%, ${project.color}22, transparent 62%), #09090e`,
            }}
          />
        )}
      </div>

      {/* Dark gradient overlay */}
      <div
        className={`absolute inset-0 z-[1] transition-opacity duration-300 pointer-events-none ${
          showMediaOnly
            ? "opacity-0"
            : canReveal
              ? "md:group-hover:opacity-0"
              : ""
        }`}
        style={{
          background: `linear-gradient(135deg, rgba(7,7,11,0.94) 0%, rgba(9,9,14,0.82) 55%, ${project.color}18 100%)`,
        }}
      />

      {/* Top accent bar unique to each project */}
      <div
        className="absolute top-0 left-5 right-5 h-[1.5px] opacity-55 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to right, ${project.color}, transparent 75%)`,
        }}
      />

      {/* Full-card link routes to the dedicated case-study page */}
      <Link
        href={caseStudyHref}
        aria-label={`Read ${project.title} case study`}
        className="absolute inset-0 z-[5]"
      />

      {/* Floating pill shown on desktop hover OR active mobile preview */}
      {canReveal && (
        <div
          className={`pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between transition-opacity duration-300 ${
            showMediaOnly
              ? "opacity-100"
              : "opacity-0 md:group-hover:opacity-100"
          }`}
        >
          <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 font-sans text-xs font-semibold text-white">
            {project.title}
          </span>
          <div className="flex items-center gap-2 pointer-events-auto">
            {showMediaOnly && (
              <button
                type="button"
                onClick={() => setMobilePreview(false)}
                className="md:hidden px-3 py-1 rounded-full bg-black/80 border border-white/20 font-sans text-xs font-medium text-white/85 cursor-pointer"
              >
                Info
              </button>
            )}
            <Link
              href={caseStudyHref}
              className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 font-sans text-xs font-semibold"
              style={{ color: project.color }}
            >
              Case study →
            </Link>
          </div>
        </div>
      )}

      {/* Card content */}
      <div
        className={`relative z-10 pointer-events-none flex flex-col justify-between h-full p-4 sm:p-6 gap-3.5 sm:gap-4 transition-opacity duration-300 ${
          showMediaOnly
            ? "opacity-0"
            : canReveal
              ? "md:group-hover:opacity-0"
              : ""
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{
                background: project.color,
                boxShadow: `0 0 8px ${project.color}`,
              }}
            />
            <span
              className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase"
              style={{ color: project.color }}
            >
              {project.subtitle}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {canReveal && (
              <button
                type="button"
                onClick={() => setMobilePreview(true)}
                className="md:hidden pointer-events-auto px-2.5 py-0.5 rounded-full border border-white/15 bg-black/60 font-mono text-[10px] text-white/75 active:bg-white/10 cursor-pointer"
              >
                Preview
              </button>
            )}
            <span className="font-mono text-[11px] text-white/35">
              {project.number}
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-sans text-white font-bold text-xl sm:text-2xl tracking-tight leading-snug mb-1.5">
            {project.title}
          </h3>
          <p className="font-sans text-white/65 text-[13px] leading-relaxed line-clamp-3 max-w-lg">
            {project.description}
          </p>
        </div>

        <div className="flex items-end justify-between gap-3 pt-3 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0">
            {project.tags.map((tag) => {
              const matched = findSkillIcon(tag);
              return (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] text-white/60"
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
          <span
            className="font-sans text-xs font-semibold group-hover:translate-x-0.5 transition-transform shrink-0"
            style={{ color: project.color }}
          >
            Case study →
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full bg-[#050507] py-12 sm:py-24 px-4 sm:px-8 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 sm:mb-10">
          <div>
            <p className="font-comforter text-pink-300/90 text-2xl leading-none mb-1">
              selected work
            </p>
            <h2 className="font-docallisme text-white text-3xl sm:text-5xl leading-none tracking-wide">
              Projects
            </h2>
          </div>
          <p className="font-mono text-[11px] text-white/45 uppercase tracking-widest">
            {projects.length} builds &amp; case studies
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 auto-rows-auto md:auto-rows-fr">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={i * 35}
              className={`${getBentoSpan(project)} h-full`}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
