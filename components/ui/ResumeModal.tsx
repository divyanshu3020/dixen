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

        {/* Mobile: instant native open/download (skips slow Google Docs proxy) */}
        {isMobile ? (
          <div className="p-6 flex flex-col items-center text-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-purple-300">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <div>
              <p className="font-sans text-white font-semibold text-base">
                Divyanshu Singh — CV
              </p>
              <p className="font-mono text-[11px] text-white/45 mt-1">
                PDF · 54 KB · opens instantly
              </p>
            </div>
            <p className="font-sans text-[11px] text-white/50 leading-relaxed max-w-xs">
              My resume is tailored to the role I&apos;m applying for. This
              portfolio holds the complete record of my work and experience.
            </p>
            <div className="w-full flex flex-col gap-2.5 mt-1">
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
