"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

export default function Hand() {
  return (
    <section
      className="relative bg-[#050507] w-full overflow-hidden py-10 sm:py-20"
      style={{
        background:
          "radial-gradient(ellipse 55% 50% at 50% 50%, rgba(168,85,247,0.13), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 30%, rgba(236,72,153,0.09), transparent 70%), #050507",
      }}
    >
      <div className="relative z-10 w-full flex flex-col items-center justify-center">
        <Reveal className="mb-6 sm:mb-8 px-4 sm:px-6 text-center">
          <p className="font-comforter text-pink-300/90 text-2xl leading-none mb-1">
            the approach
          </p>
          <h2 className="font-docallisme text-white text-3xl sm:text-5xl leading-none tracking-wide">
            What I actually do
          </h2>
        </Reveal>

        <div className="relative w-full flex items-center justify-center sm:justify-between min-h-[144px] sm:min-h-[240px] select-none pointer-events-none">
          <div className="hidden sm:block shrink-0 opacity-85">
            <Image
              src="/images/left.png"
              alt="Designer hand"
              width={487}
              height={123}
              className="block max-w-[36vw] h-auto"
            />
          </div>

          <div className="sm:absolute sm:inset-0 flex items-center justify-center">
            <div
              className="w-[120px] h-[120px] sm:w-[164px] sm:h-[164px] rounded-full overflow-hidden ring-1 ring-purple-300/25"
              style={{
                boxShadow:
                  "0 0 50px rgba(168,85,247,0.22), 0 0 80px rgba(236,72,153,0.12)",
              }}
            >
              <Image
                src="/images/meee.png"
                alt="Divyanshu"
                width={164}
                height={164}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          <div className="hidden sm:block shrink-0 opacity-85">
            <Image
              src="/images/right.png"
              alt="Developer hand"
              width={489}
              height={102}
              className="block max-w-[36vw] h-auto mt-10"
            />
          </div>
        </div>

        <Reveal className="w-full max-w-xl px-6 text-center mt-8">
          <p
            className="font-comforter italic leading-relaxed text-white/80"
            style={{ fontSize: "clamp(20px, 2.3vw, 28px)" }}
          >
            I bridge the gap between fluid engineering and refined aesthetics.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
