"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lightweight video component:
 * - Only downloads/plays when near the viewport (IntersectionObserver).
 * - Triggers load() + play() in a dedicated effect AFTER React commits `src`.
 * - Pauses automatically when scrolled off-screen to save mobile CPU/battery.
 * - Normalizes opacity (accepts 0..1 or accidental 0..100 percentages).
 */
export default function VideoWithFallback({
  src,
  opacity = 1,
  className = "",
}: {
  src: string;
  opacity?: number;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const normalizedOpacity = opacity > 1 ? opacity / 100 : opacity;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || failed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setShouldLoad(true);
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [failed]);

  // Runs AFTER React sets `src` on the <video> element
  useEffect(() => {
    const el = videoRef.current;
    if (!el || failed || !shouldLoad) return;

    if (isVisible) {
      el.play().catch(() => {
        // Autoplay may be blocked by browser battery saver
      });
    } else {
      el.pause();
    }
  }, [shouldLoad, isVisible, src, failed]);

  if (failed) {
    return (
      <div
        className={`absolute inset-0 flex items-center justify-center ${className}`}
        style={{
          background:
            "linear-gradient(135deg, rgba(8,8,20,0.92) 0%, rgba(18,18,38,0.88) 100%)",
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      loop
      muted
      playsInline
      autoPlay={shouldLoad}
      preload={shouldLoad ? "auto" : "none"}
      style={{ opacity: normalizedOpacity }}
      className={`absolute inset-0 w-full h-full object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
