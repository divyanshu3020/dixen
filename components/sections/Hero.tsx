"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";

const HERO_LINKS = [
  {
    name: "GitHub",
    url: "https://github.com/divyanshu3020",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/divyanshu3020",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Figma",
    url: "https://www.figma.com/design/a6VCNhB0LH8250bUB2XQvI/SHOWCASE?node-id=0-1&t=zZbVTAKwuRvHSwxl-1",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15.332 8.668a3.333 3.333 0 0 0 0-6.663H8.668a3.333 3.333 0 0 0 0 6.663 3.333 3.333 0 0 0 0 6.665 3.333 3.333 0 0 0 0 6.664A3.334 3.334 0 0 0 12 18.664V8.668h3.332zm0 0a3.334 3.334 0 1 1 0 6.667 3.334 3.334 0 0 1 0-6.667z" />
      </svg>
    ),
  },
  {
    name: "X",
    url: "https://x.com/Divyans25218905",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/di.vyanshu341/",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    name: "Email",
    url: "mailto:divyanshus068@gmail.com",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <header
      className="relative w-full overflow-hidden bg-[#050507]"
      style={{
        background:
          "radial-gradient(ellipse 55% 45% at 50% 32%, rgba(168,85,247,0.12), transparent 70%), #050507",
      }}
    >
      <Navbar />

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 min-h-[100svh] pt-24 pb-10 flex flex-col items-center justify-center text-center">
        {/* Clean portrait */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-1 ring-white/20 mb-5">
          <Image
            src="/images/meava.png"
            alt="Divyanshu Singh"
            fill
            priority
            sizes="(max-width: 640px) 80px, 96px"
            className="object-cover"
          />
        </div>

        {/* Quiet current-role + canonical brand kicker */}
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mb-3 inline-flex flex-wrap items-center justify-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full bg-purple-400"
            style={{ animation: "neonPulse 2.4s ease-in-out infinite" }}
          />
          <span>Divv the Dev</span>
          <span className="text-white/25">·</span>
          <span>SDE-1 @ Cladbe / Property.new</span>
        </p>

        {/* Handwritten starter + crisp display name */}
        <p className="font-comforter text-white/60 text-2xl sm:text-3xl leading-none mb-1">
          hey, i&apos;m
        </p>
        <h1
          className="font-docallisme uppercase select-none leading-[0.88] break-words max-w-full"
          style={{
            fontSize: "clamp(38px, 11vw, 112px)",
            background:
              "linear-gradient(125deg, #ffffff 0%, #e4e4e7 45%, #c084fc 80%, #ffffff 100%)",
            backgroundSize: "240% auto",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "colorFlow 9s linear infinite",
            padding: "0.04em 0.06em",
          }}
        >
          Divyanshu Singh
        </h1>

        {/* Clear scannable role + concise bio */}
        <p className="font-sans text-white/90 text-base sm:text-lg font-medium mt-4">
          Software Development Engineer (SDE)
        </p>
        <p className="font-sans text-white/55 text-sm leading-relaxed max-w-md mt-2">
          Building scalable web apps, backend microservices, and AI/RAG tools with
          TypeScript, Next.js, Fastify, and Figma.
        </p>

        {/* Primary CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-2.5 rounded-full text-sm font-sans font-semibold bg-white text-black hover:bg-purple-200 transition-colors"
          >
            View Projects
          </a>
          <a
            href="/sept_2026_cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full text-sm font-sans font-medium border border-white/20 text-white/85 hover:text-white hover:border-purple-400/70 transition-colors"
          >
            Resume ↗
          </a>
          <a
            href="#contact"
            className="text-sm font-sans font-medium text-white/75 hover:text-white border-b border-white/25 hover:border-purple-400 pb-0.5 transition-colors"
          >
            Get in touch ↗
          </a>
          <Link
            href="/spraywall"
            className="sm:hidden text-sm font-sans font-medium text-white/60 border-b border-white/20 pb-0.5"
          >
            /sprayGallery
          </Link>
        </div>

        {/* Platform / Social Icon Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {HERO_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target={item.url.startsWith("http") ? "_blank" : undefined}
              rel={
                item.url.startsWith("http") ? "noopener noreferrer" : undefined
              }
              aria-label={item.name}
              title={item.name}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/65 hover:text-white hover:border-purple-400/60 hover:-translate-y-0.5 transition-all"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Quiet scroll cue */}
        <a
          href="#experience"
          className="mt-10 inline-flex flex-col items-center gap-1 text-white/35 hover:text-white/70 transition-colors"
        >
          <span className="font-comforter text-lg leading-none">scroll</span>
          <span className="w-px h-5 bg-gradient-to-b from-white/35 to-transparent" />
        </a>
      </div>
    </header>
  );
}
