"use client";

import { useEffect, useState } from "react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PATH = "/sept_2026_cv.pdf";

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [loaded, setLoaded] = useState(false);

  const [isMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      /iPhone|iPad|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth < 768
    );
  });

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-sm"
      style={{ animation: "fadeInUp 0.16s ease" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full rounded-2xl border border-white/15 bg-[#09090d] overflow-hidden flex flex-col shadow-2xl ${
          isMobile ? "max-w-sm" : "max-w-[820px] h-[88vh] max-h-[960px]"
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
            <span className="font-sans text-white text-sm font-semibold tracking-tight truncate">
              Resume — Divyanshu Singh
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 text-white/80 hover:text-white text-xs font-medium transition-colors"
            >
              Open ↗
            </a>
            <a
              href={RESUME_PATH}
              download="Divyanshu-Singh-Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-black hover:bg-purple-200 text-xs font-semibold transition-colors"
            >
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white/70 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile: fanned stacked resume card deck + instant native open/download */}
        {isMobile ? (
          <div className="relative p-6 pt-8 flex flex-col items-center text-center gap-5 overflow-hidden">
            {/* Ambient glow behind the card fan */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-56 h-32 rounded-full blur-3xl opacity-35"
              style={{
                background:
                  "linear-gradient(120deg, #a855f7 0%, #14b8a6 55%, #ec4899 100%)",
              }}
            />

            {/* Fanned 3-card CV deck */}
            <div className="relative w-64 h-36 select-none" aria-hidden="true">
              {/* Back card — Experience */}
              <div
                className="absolute left-3 top-1 w-52 h-28 rounded-xl border border-purple-300/30 p-3 text-left shadow-xl"
                style={{
                  transform: "rotate(-10deg) translateY(4px)",
                  background:
                    "linear-gradient(135deg, rgba(107,33,168,0.92), rgba(59,7,100,0.92))",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-purple-200/90">
                    Cladbe / Property.new
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-300" />
                </div>
                <p className="font-sans text-[11px] font-semibold text-white mt-1">
                  SDE-1 · Full-time
                </p>
              </div>

              {/* Middle card — Impact */}
              <div
                className="absolute right-2 top-3 w-52 h-28 rounded-xl border border-teal-300/30 p-3 text-left shadow-xl"
                style={{
                  transform: "rotate(-3deg)",
                  background:
                    "linear-gradient(135deg, rgba(17,94,89,0.95), rgba(6,78,59,0.92))",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-teal-200/90">
                    Impact
                  </span>
                  <span className="font-mono text-[9px] text-teal-200">↗</span>
                </div>
                <p className="font-sans text-[11px] font-semibold text-white mt-1">
                  90% Payload Cut · 40+ Modals
                </p>
              </div>

              {/* Front card — Stylized CV sheet */}
              <div
                className="absolute left-1/2 -translate-x-1/2 bottom-0 w-56 h-[106px] rounded-xl border border-white/25 p-3.5 text-left shadow-2xl"
                style={{
                  transform: "translateX(-48%) rotate(4deg)",
                  background:
                    "linear-gradient(145deg, #f8fafc 0%, #ede9fe 65%, #e2e8f0 100%)",
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p className="font-sans text-[12px] font-bold text-[#09090d] leading-none">
                      Divyanshu Singh
                    </p>
                    <p className="font-mono text-[8.5px] uppercase tracking-wider text-[#52525b] mt-1">
                      Software Development Engineer
                    </p>
                  </div>
                  <span className="px-1.5 py-0.5 rounded bg-[#09090d] text-white font-mono text-[8px] font-semibold uppercase tracking-wider">
                    PDF
                  </span>
                </div>
                {/* Crisp mini resume skeleton lines */}
                <div className="space-y-1.5 mt-2.5">
                  <div className="h-1.5 w-full rounded-full bg-[#09090d]/18" />
                  <div className="h-1.5 w-4/5 rounded-full bg-[#09090d]/14" />
                  <div className="flex gap-1.5 pt-0.5">
                    <div className="h-1.5 w-10 rounded-full bg-purple-600/45" />
                    <div className="h-1.5 w-12 rounded-full bg-teal-600/40" />
                    <div className="h-1.5 w-8 rounded-full bg-[#09090d]/14" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <p className="font-sans text-white font-semibold text-base">
                Divyanshu Singh — CV
              </p>
              <p className="font-mono text-[11px] text-white/45">
                PDF · 54 KB · opens instantly
              </p>
            </div>

            <div className="w-full flex flex-col gap-2.5">
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-purple-200 transition-colors"
              >
                Open PDF ↗
              </a>
              <a
                href={RESUME_PATH}
                download="Divyanshu-Singh-Resume.pdf"
                className="w-full py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Download CV
              </a>
            </div>
          </div>
        ) : (
          /* Desktop: <object> with <iframe> + link fallback for maximum browser compatibility */
          <div className="relative flex-1 overflow-hidden bg-[#111118]">
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/45 pointer-events-none">
                <div className="w-6 h-6 rounded-full border-2 border-white/15 border-t-purple-400 animate-spin" />
                <p className="font-mono text-[11px] uppercase tracking-widest">
                  Loading resume...
                </p>
              </div>
            )}
            <object
              data={`${RESUME_PATH}#toolbar=0&navpanes=0&view=FitH`}
              type="application/pdf"
              aria-label="Divyanshu Singh — Resume"
              onLoad={() => setLoaded(true)}
              className="w-full h-full block relative z-10"
            >
              <iframe
                src={`${RESUME_PATH}#toolbar=0&navpanes=0&view=FitH`}
                title="Divyanshu Singh — Resume"
                onLoad={() => setLoaded(true)}
                className="w-full h-full border-0 block"
              >
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <p className="text-white/75 text-sm">
                    Your browser couldn&apos;t preview the PDF inline.
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={RESUME_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold"
                    >
                      Open PDF ↗
                    </a>
                    <a
                      href={RESUME_PATH}
                      download="Divyanshu-Singh-Resume.pdf"
                      className="px-4 py-2 rounded-full border border-white/20 text-white text-xs font-medium"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </iframe>
            </object>
          </div>
        )}
        <div className="px-4 sm:px-5 py-2 border-t border-white/10 bg-[#07070a] text-center shrink-0">
          <p className="font-sans text-[11px] text-white/45">
            My resume is tailored to the role I&apos;m applying for. This
            portfolio is the complete record of my projects and experience.
          </p>
        </div>
      </div>
    </div>
  );
}
