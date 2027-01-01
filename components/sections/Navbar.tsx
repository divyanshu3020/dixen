"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ResumeModal from "@/components/ui/ResumeModal";
import { LetsIconsView } from "@/components/ui/Iconset";

export default function Navbar() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <nav
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] sm:w-[calc(100%-48px)] max-w-5xl h-14 rounded-full border border-white/10"
        style={{
          background: "rgba(5,5,7,0.78)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div className="flex justify-between items-center h-full px-4 sm:px-6">
          <Link href="/" className="flex items-center shrink-0" aria-label="Home">
            <Image
              src="/images/dori.png"
              alt="Divv the Dev logo"
              width={44}
              height={44}
              priority
              className="object-contain w-10 h-10 sm:w-11 sm:h-11"
            />
          </Link>

          <Link
            href="/spraywall"
            className="hidden sm:flex items-center text-white/55 hover:text-pink-400 transition-colors text-xs font-medium tracking-widest uppercase"
          >
            /sprayGallery
          </Link>

          <button
            onClick={() => setResumeOpen(true)}
            className="group flex items-center gap-2 px-4 py-1.5 rounded-full cursor-pointer text-white/85 hover:text-white bg-white/[0.06] hover:bg-purple-500/20 border border-white/10 hover:border-purple-400/40 transition-colors shrink-0"
          >
            <span className="text-xs font-medium tracking-widest uppercase">
              Resume
            </span>
            <LetsIconsView
              color="currentColor"
              className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100"
            />
          </button>
        </div>
      </nav>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
