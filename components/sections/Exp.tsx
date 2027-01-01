import Link from "next/link";
import { experiences } from "@/data/portfolio";
import { findSkillIcon } from "@/lib/skillIcons";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full bg-[#050507] py-12 sm:py-24 px-5 sm:px-8 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 55% 45% at 15% 25%, rgba(168,85,247,0.11), transparent 70%), radial-gradient(ellipse 45% 40% at 88% 75%, rgba(236,72,153,0.09), transparent 70%), #050507",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <Reveal className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="font-comforter text-pink-300/90 text-2xl leading-none mb-1">
              the journey so far
            </p>
            <h2 className="font-docallisme text-white text-3xl sm:text-5xl leading-none tracking-wide">
              Experience
            </h2>
          </div>
          <p className="font-mono text-[11px] text-white/45 uppercase tracking-widest">
            newest first ↓
          </p>
        </Reveal>

        {/* Chronological vertical rail */}
        <div className="relative pl-7 sm:pl-9">
          <div
            className="absolute left-[8px] sm:left-[10px] top-3 bottom-3 w-px -translate-x-1/2 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, #ec4899 0%, #a855f7 35%, rgba(255,255,255,0.14) 100%)",
            }}
          />

          <div className="flex flex-col">
            {experiences.map((exp, i) => {
              const isCurrent = Boolean(exp.current);
              const isIntern = exp.type === "Internship";

              return (
                <Reveal
                  key={`${exp.company}-${exp.role}`}
                  delay={i * 40}
                  className="group relative py-5 border-b border-white/10 last:border-b-0"
                >
                  {/* Timeline node — dead-centered on the rail */}
                  <span
                    className={`absolute left-[-20px] sm:left-[-26px] top-[26px] -translate-x-1/2 rounded-full ${
                      isCurrent
                        ? "w-3.5 h-3.5 bg-pink-500 ring-4 ring-pink-500/20"
                        : "w-2.5 h-2.5 bg-[#050507] border-2 border-purple-400/75 group-hover:border-pink-400"
                    } transition-colors`}
                    style={
                      isCurrent
                        ? { boxShadow: "0 0 16px rgba(236,72,153,0.75)" }
                        : undefined
                    }
                  />

                  {/* Top metadata line */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2">
                    <span
                      className={`font-mono text-xs font-medium ${
                        isCurrent ? "text-pink-300" : "text-white/65"
                      }`}
                    >
                      {exp.period}
                    </span>

                    {isCurrent && (
                      <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-pink-300">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-pink-400"
                          style={{
                            animation: "neonPulse 2s ease-in-out infinite",
                          }}
                        />
                        Current
                      </span>
                    )}

                    {exp.type && (
                      <span
                        className={`font-sans text-[10px] font-medium uppercase tracking-[0.14em] px-2 py-0.5 rounded-full ${
                          isIntern
                            ? "text-white/60 bg-white/[0.06]"
                            : "text-purple-200 bg-purple-500/18"
                        }`}
                      >
                        {exp.type}
                      </span>
                    )}

                    <span className="font-sans text-[11px] text-white/35">
                      {exp.location}
                    </span>
                  </div>

                  {/* Role & Company */}
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mb-2">
                    <h3 className="font-sans text-white font-semibold text-lg sm:text-xl leading-tight group-hover:text-pink-200 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-white/25">at</span>
                    <p className="font-sans text-purple-300 text-sm sm:text-base font-medium">
                      {exp.companyLinks && exp.companyLinks.length > 0 ? (
                        exp.companyLinks.map((cl, idx) => (
                          <span key={cl.url}>
                            <a
                              href={cl.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-pink-300 underline decoration-purple-400/35 underline-offset-4 transition-colors"
                            >
                              {cl.label}
                            </a>
                            {idx < exp.companyLinks!.length - 1 && (
                              <span className="text-white/30"> / </span>
                            )}
                          </span>
                        ))
                      ) : (
                        exp.company
                      )}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-white/65 text-sm leading-relaxed max-w-2xl">
                    {exp.description}
                  </p>

                  {/* Verified highlights / measurable outcomes */}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5 max-w-2xl">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-sans text-[13px] text-white/80 leading-relaxed"
                        >
                          <span className="w-1 h-1 rounded-full bg-pink-400 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Auto-mapped skill icons + deep-dive page link */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      {exp.tags.map((tag) => {
                        const matched = findSkillIcon(tag);
                        return (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/55 hover:text-white/90 transition-colors"
                          >
                            {matched && (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={matched.icon}
                                alt=""
                                aria-hidden="true"
                                width={13}
                                height={13}
                                loading="lazy"
                                decoding="async"
                                className="shrink-0 opacity-85"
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
                      className="font-mono text-[11px] font-medium text-purple-300 hover:text-pink-300 transition-colors shrink-0"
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
