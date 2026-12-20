"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { SprayWall } from "@/types/database";

export default function SprayWallGallery() {
  const [snapshots, setSnapshots] = useState<SprayWall[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/spray", { cache: "no-store", signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load");
        return res.json() as Promise<{ data?: SprayWall[] }>;
      })
      .then((json) => setSnapshots(json.data ?? []))
      .catch((err) => {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(true);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <main
      className="min-h-screen bg-[#050507] text-white font-sans relative overflow-x-hidden"
      style={{
        background:
          "radial-gradient(ellipse 55% 35% at 50% 0%, rgba(168,85,247,0.1), transparent 70%), #050507",
      }}
    >
      {/* Minimal sticky header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050507]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-xs sm:text-sm font-medium text-white/75 hover:text-white transition-colors"
          >
            ← Back
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
            /sprayGallery
          </span>
          <Link
            href="/#contact"
            className="text-xs font-medium text-purple-300 hover:text-white transition-colors"
          >
            Add yours →
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-10">
          <div>
            <p className="font-comforter text-white/60 text-2xl leading-none mb-1">
              memory snapshots
            </p>
            <h1
              className="font-docallisme text-white leading-none tracking-wide"
              style={{ fontSize: "clamp(36px, 7vw, 68px)" }}
            >
              Spray Wall
            </h1>
          </div>
          {!loading && !error && (
            <p className="font-mono text-[11px] text-white/45 uppercase tracking-widest">
              {snapshots.length} {snapshots.length === 1 ? "tag" : "tags"}
            </p>
          )}
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="aspect-[3/2] rounded-2xl bg-white/[0.04] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 rounded-2xl bg-white/[0.02] border border-white/10">
            <p className="text-white/70 text-sm font-medium">
              Couldn&apos;t load snapshots right now.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 rounded-full text-xs font-semibold bg-white text-black hover:bg-purple-200 transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : snapshots.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-white/[0.02] border border-white/10 px-6">
            <p className="font-comforter text-white/60 text-2xl mb-1">
              it&apos;s quiet in here
            </p>
            <p className="text-white/50 text-sm mb-5">
              Be the first to leave a tag on the wall.
            </p>
            <Link
              href="/#contact"
              className="inline-block px-5 py-2 rounded-full text-xs font-semibold bg-white text-black hover:bg-purple-200 transition-colors"
            >
              Go to Spray Wall →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {snapshots.map((snap) => (
              <article
                key={snap.id}
                className="group relative rounded-2xl overflow-hidden bg-[#0a0a0f] border border-white/10 hover:border-white/25 transition-colors"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={snap.canvas_data}
                  alt="Spray wall snapshot"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[3/2] object-contain block"
                />
                <div className="px-4 py-2.5 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                    Anonymous tag
                  </span>
                  <span className="font-mono text-[10px] text-white/50">
                    {new Date(snap.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
