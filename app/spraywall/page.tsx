"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { SprayWall } from "@/types/database";

export default function SprayWallGallery() {
  const [snapshots, setSnapshots] = useState<SprayWall[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSnapshots = async () => {
      try {
        const res = await fetch("/api/spray", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          setSnapshots(json.data || []);
        }
      } catch (err) {
        console.error("Failed to load snapshots", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSnapshots();
  }, []);

  return (
    <div
      className="min-h-screen bg-[#050507] text-white font-sans relative overflow-x-hidden"
      style={{
        background:
          "radial-gradient(ellipse 55% 40% at 15% 10%, rgba(168,85,247,0.14), transparent 65%), radial-gradient(ellipse 50% 40% at 88% 88%, rgba(236,72,153,0.12), transparent 65%), #050507",
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-16 sm:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-10 text-white/55 hover:text-white transition-colors text-xs sm:text-sm tracking-widest uppercase font-semibold"
        >
          <span className="text-lg leading-none">&larr;</span> Back to Portfolio
        </Link>

        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#ff9900]" />
            <p className="text-white/35 text-[10px] tracking-[0.35em] uppercase">
              memory snapshots
            </p>
          </div>
          <h1
            className="font-docallisme text-white leading-none mb-4"
            style={{
              fontSize: "clamp(42px, 8vw, 96px)",
              letterSpacing: "-0.02em",
            }}
          >
            The Spray Wall Gallery.
          </h1>
          <p className="text-white/50 max-w-xl text-base sm:text-lg leading-relaxed">
            A collective memory made by you. No names attached. Just vibrant
            expressions left behind.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-28">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-[#ff9900] animate-spin" />
              <p className="text-white/30 text-xs tracking-widest uppercase">
                Fetching gallery...
              </p>
            </div>
          </div>
        ) : snapshots.length === 0 ? (
          <div className="text-center py-24 rounded-3xl bg-white/[0.02] border border-white/10">
            <span className="text-5xl opacity-25 mb-4 block">🎨</span>
            <p className="text-white/50 text-lg font-medium">
              The gallery is empty right now.
            </p>
            <p className="text-white/30 text-sm mt-2">
              Go back to the portfolio and be the first to spray.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {snapshots.map((snap) => (
              <div
                key={snap.id}
                className="group relative rounded-2xl overflow-hidden bg-[#070707] border border-white/10 transition-transform duration-200 hover:-translate-y-1"
                style={{ animation: "fadeInUp 0.35s ease both" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={snap.canvas_data}
                  alt="Spray wall snapshot"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-[3/2] object-contain"
                />
                <div className="absolute top-3 right-3 bg-black/75 px-3 py-1 rounded-full border border-white/10">
                  <p className="text-white/60 text-[10px] tracking-widest uppercase font-medium">
                    {new Date(snap.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
