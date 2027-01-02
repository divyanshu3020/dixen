import { skillGroups } from "@/data/portfolio";
import Reveal from "@/components/ui/Reveal";

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full bg-[#050507] py-10 sm:py-14 px-4 sm:px-8 border-y border-white/10"
      style={{
        background:
          "radial-gradient(ellipse 55% 50% at 85% 50%, rgba(168,85,247,0.1), transparent 70%), #050507",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <div>
            <p className="font-comforter text-pink-300/90 text-2xl leading-none mb-1">
              tools of the trade
            </p>
            <h2 className="font-docallisme text-white text-3xl sm:text-5xl leading-none tracking-wide">
              Toolkit
            </h2>
          </div>
          <p className="font-mono text-[11px] text-white/40 uppercase tracking-widest">
            at a glance
          </p>
        </Reveal>

        {/* Single-column top-to-bottom scannable rows, tightly optimized */}
        <div className="border-t border-white/10">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-4 py-3 sm:py-2.5 border-b border-white/10 items-start sm:items-center"
            >
              <p className="sm:col-span-3 font-mono text-[10px] uppercase tracking-[0.18em] text-purple-300/85">
                {group.label}
              </p>

              <div className="sm:col-span-9 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      width={15}
                      height={15}
                      loading="lazy"
                      decoding="async"
                      className="shrink-0"
                      style={{
                        filter: skill.invert
                          ? "invert(1) brightness(0.95)"
                          : "none",
                      }}
                    />
                    <span className="font-sans text-[13px] font-medium whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
