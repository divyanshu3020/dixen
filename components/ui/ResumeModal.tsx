"use client";

import { useEffect, useState } from "react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PATH = "/sept_2026_cv.pdf";

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [pdfState] = useState<{ src: string; isMobile: boolean }>(() => {
    if (typeof window === "undefined") {
      return { src: "", isMobile: false };
    }
    const mobile =
      /iPhone|iPad|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth < 768;

    if (mobile) {
      const fullUrl = `${window.location.origin}${RESUME_PATH}`;
      return {
        isMobile: true,
        src: `https://docs.google.com/viewer?embedded=true&url=${encodeURIComponent(fullUrl)}`,
      };
    }

    return {
      isMobile: false,
      src: `${RESUME_PATH}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`,
    };
  });

  const { src: pdfSrc, isMobile } = pdfState;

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
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-8 bg-black/80 backdrop-blur-sm"
      style={{ animation: "fadeInUp 0.2s ease" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[820px] h-[88vh] max-h-[960px] rounded-2xl border border-white/10 bg-[#090912] overflow-hidden flex flex-col shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-docallisme text-white/85 text-sm sm:text-base uppercase tracking-wider">
              Resume
            </span>
            <span className="hidden sm:inline text-xs text-white/30 tracking-widest uppercase">
              · Divyanshu Singh
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_PATH}
              download
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-400/10 hover:bg-emerald-400/20 border border-emerald-400/25 text-emerald-400 text-xs font-semibold tracking-wider transition-colors"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download
            </a>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg
                width="14"
                height="14"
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

        {/* PDF viewer */}
        <div className="relative flex-1 overflow-hidden">
          {isMobile && (
            <div className="absolute bottom-3 inset-x-0 text-center text-[11px] text-white/40 pointer-events-none z-10 px-4">
              Tap Download if preview loads slowly on mobile
            </div>
          )}
          <iframe
            src={pdfSrc}
            title="Divyanshu Singh — Resume"
            className="w-full h-full border-0 block"
            style={{ background: isMobile ? "#fff" : "transparent" }}
          />
        </div>
      </div>
    </div>
  );
}
