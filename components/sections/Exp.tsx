import Link from "next/link";
import { experiences } from "@/data/portfolio";
import { findSkillIcon } from "@/lib/skillIcons";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full bg-[#050507] py-14 sm:py-24 px-4 sm:px-8 overflow-x-clip"
      style={{
        background:
          "radial-gradient(ellipse 55% 45% at 15% 25%, rgba(168,85,247,0.09), transparent 70%), radial-gradient(ellipse 45% 40% at 88% 75%, rgba(236,72,153,0.07), transparent 70%), #050507",
      }}
    >
      <div className="max-w-3xl mx-auto">
        <Reveal className="mb-8 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="font-comforter text-pink-300/90 text-2xl leading-none mb-1">
              the journey so far
            </p>
            <h2 className="font-docallisme text-white text-3xl sm:text-5xl leading-none tracking-wide">
              Experience
            </h2>
          </div>
          <p className="font-mono text-[11px] text-white/40 uppercase tracking-widest">
            newest first ↓
          </p>
        </Reveal>

        {/* Clean mobile-first vertical timeline */}
        <div className="relative pl-5 sm:pl-8">
          <div
            className="absolute left-[5px] sm:left-[6px] top-3 bottom-3 w-px -translate-x-1/2 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, #ec4899 0%, #a855f7 35%, rgba(255,255,255,0.12) 100%)",
            }}
          />

          <div className="flex flex-col">
            {experiences.map((exp, i) => {
              const isCurrent = Boolean(exp.current);

              return (
                <Reveal
                  key={exp.slug}
                  delay={i * 35}
                  className="group relative py-5 sm:py-6 border-b border-white/[0.08] last:border-b-0"
                >
                  {/* Timeline node dead-centered on rail */}
                  <span
                    className={`absolute left-[-15px] sm:left-[-26px] top-[26px] sm:top-[30px] -translate-x-1/2 rounded-full ${
                      isCurrent
                        ? "w-2.5 h-2.5 bg-pink-400 ring-4 ring-pink-500/20"
                        : "w-2 h-2 bg-[#050507] border border-purple-400/70 group-hover:border-pink-400"
                    } transition-colors`}
                  />

                  {/* Quiet meta line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] sm:text-[11px] text-white/45 mb-1.5">
                    <span className={isCurrent ? "text-pink-300" : undefined}>
                      {exp.period}
                    </span>
                    <span className="text-white/20">·</span>
                    <span>{exp.type ?? "Role"}</span>
                    <span className="text-white/20">·</span>
                    <span>{exp.location}</span>
                  </div>

                  {/* Role & clickable Company (stacked on mobile, inline on desktop) */}
                  <h3 className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2 gap-y-0.5 font-sans leading-snug mb-2">
                    <span className="text-white font-semibold text-base sm:text-xl">
                      {exp.role}
                    </span>
                    <span className="hidden sm:inline text-white/30 font-normal">
                      at
                    </span>
                    <span className="text-purple-300 text-sm sm:text-base font-medium">
                      {exp.companyLinks && exp.companyLinks.length > 0
                        ? exp.companyLinks.map((cl, idx) => (
                            <span key={cl.url}>
                              <a
                                href={cl.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-pink-300 underline decoration-purple-400/30 underline-offset-4 transition-colors"
                              >
                                {cl.label}
                              </a>
                              {idx < exp.companyLinks!.length - 1 && (
                                <span className="text-white/30"> / </span>
                              )}
                            </span>
                          ))
                        : exp.company}
                    </span>
                  </h3>

                  {/* Concise summary */}
                  <p className="font-sans text-white/60 text-[13.5px] sm:text-sm leading-relaxed max-w-2xl line-clamp-3 sm:line-clamp-2">
                    {exp.description}
                  </p>

                  {/* Compact verified highlights (shown only when present, e.g. SDE-1) */}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5 max-w-2xl">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-sans text-[13px] text-white/75 leading-relaxed"
                        >
                          <span className="w-1 h-1 rounded-full bg-teal-400/80 mt-[9px] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Skill icons + clear Read story tap target (stacks cleanly on mobile) */}
                  <div className="mt-4 flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      {exp.tags.map((tag) => {
                        const matched = findSkillIcon(tag);
                        return (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] sm:text-[11px] text-white/45"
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
                                className="shrink-0 opacity-80"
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
                    <Link
                      href={`/experience/${exp.slug}`}
                      className="inline-flex items-center py-0.5 font-sans text-xs font-medium text-purple-300/95 hover:text-white transition-colors shrink-0"
                    >
                      Read story →
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
