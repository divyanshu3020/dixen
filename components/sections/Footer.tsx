"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const SOCIALS = [
  {
    name: "GitHub",
    url: "https://github.com/divyanshu3020",
    hover: "hover:text-white hover:border-white/50",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/divyanshu3020",
    hover: "hover:text-purple-300 hover:border-purple-400/60",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/di.vyanshu341/",
    hover: "hover:text-pink-400 hover:border-pink-400/60",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    name: "X",
    url: "https://x.com/Divyans25218905",
    hover: "hover:text-white hover:border-white/50",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Discord",
    url: "https://discord.com/channels/divyanshu3811",
    hover: "hover:text-purple-300 hover:border-purple-400/60",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.09.12 18.12.143 18.14a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    name: "Figma",
    url: "https://www.figma.com/design/a6VCNhB0LH8250bUB2XQvI/SHOWCASE?node-id=0-1&t=zZbVTAKwuRvHSwxl-1",
    hover: "hover:text-pink-300 hover:border-pink-400/60",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15.332 8.668a3.333 3.333 0 0 0 0-6.663H8.668a3.333 3.333 0 0 0 0 6.663 3.333 3.333 0 0 0 0 6.665 3.333 3.333 0 0 0 0 6.664A3.334 3.334 0 0 0 12 18.664V8.668h3.332zm0 0a3.334 3.334 0 1 1 0 6.667 3.334 3.334 0 0 1 0-6.667z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/watch?v=RLJ7NnJ7Rpo",
    hover: "hover:text-pink-400 hover:border-pink-400/60",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Duolingo",
    url: "https://www.duolingo.com/profile/jackalx1",
    hover: "hover:text-emerald-400 hover:border-emerald-400/60",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.4 4.2C17.5 1.6 14.4 0 11 0 4.9 0 0 4.9 0 11s4.9 11 11 11 11-4.9 11-11c0-2.5-.8-4.7-2.1-6.5l-.5-.3zM11 20c-5 0-9-4-9-9s4-9 9-9 9 4 9 9-4 9-9 9z" />
        <path d="M8 11.5c0 .8-.7 1.5-1.5 1.5S5 12.3 5 11.5 5.7 10 6.5 10 8 10.7 8 11.5zM19 11.5c0 .8-.7 1.5-1.5 1.5S16 12.3 16 11.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5zM11 15c-2.2 0-4-1.3-4-3h8c0 1.7-1.8 3-4 3z" />
      </svg>
    ),
  },
];

const existingMessages = [
  { name: "Sumit", msg: "Nice work bro !!. 🔥", liked: false },
];

const SPRAY_COLORS = [
  "#ec4899",
  "#a855f7",
  "#c084fc",
  "#f472b6",
  "#ffffff",
  "#38bdf8",
  "#facc15",
];

const VIBES = [
  { emoji: "🥶", label: "Cold" },
  { emoji: "😐", label: "Meh" },
  { emoji: "🔥", label: "Fire" },
  { emoji: "💀", label: "Dead" },
  { emoji: "👑", label: "King" },
];

const STATS = [
  { value: "1.5+", label: "Yrs Exp" },
  { value: "3+", label: "Miles/day" },
  { value: "70kg", label: "Bench PR" },
  { value: "99+", label: "Coffees" },
];

/**
 * Pure CSS + SVG fluid wave wordmark inspired by MiniMax:
 * Hollow outlined text with dual liquid purple/pink waves gliding smoothly inside.
 */
function LiquidWordmark() {
  return (
    <div
      className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
      aria-hidden="true"
      style={{
        opacity: 0.28,
        maskImage:
          "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 55%, rgba(0,0,0,0.08) 100%)",
        WebkitMaskImage:
          "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 55%, rgba(0,0,0,0.08) 100%)",
      }}
    >
      <svg
        viewBox="0 0 1000 220"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-[210px] sm:h-[260px] md:h-[300px] block"
      >
        <defs>
          <clipPath id="divv-clip">
            <text
              x="500"
              y="188"
              textAnchor="middle"
              className="font-docallisme"
              fontSize="215"
              letterSpacing="12"
            >
              DIVV
            </text>
          </clipPath>
          <linearGradient id="divv-wave-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6b21a8" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6b21a8" />
          </linearGradient>
          <linearGradient id="divv-wave-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#e4e4e7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Hollow outline letter layer */}
        <text
          x="500"
          y="188"
          textAnchor="middle"
          className="font-docallisme"
          fontSize="215"
          letterSpacing="12"
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.8"
        >
          DIVV
        </text>

        {/* Fluid liquid layers clipped inside DIVV */}
        <g clipPath="url(#divv-clip)">
          {/* Back wave */}
          <g
            style={{
              animation: "waveSlide 9s linear infinite",
            }}
          >
            <path
              d="M0 112 Q 125 82 250 112 T 500 112 T 750 112 T 1000 112 T 1250 112 T 1500 112 T 1750 112 T 2000 112 V 260 H 0 Z"
              fill="url(#divv-wave-grad-2)"
            />
          </g>

          {/* Front wave */}
          <g
            style={{
              animation: "waveSlide 6s linear infinite reverse",
            }}
          >
            <path
              d="M0 124 Q 125 152 250 124 T 500 124 T 750 124 T 1000 124 T 1250 124 T 1500 124 T 1750 124 T 2000 124 V 260 H 0 Z"
              fill="url(#divv-wave-grad-1)"
              opacity="0.92"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function Footer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const activeColorRef = useRef(SPRAY_COLORS[0]);
  const brushSizeRef = useRef(18);
  const showingWarningRef = useRef(false);
  const [activeColor, setActiveColor] = useState(SPRAY_COLORS[0]);
  const [brushSize, setBrushSize] = useState(18);
  const [hasTagged, setHasTagged] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [sprayUnlocked, setSprayUnlocked] = useState(false);

  useEffect(() => {
    activeColorRef.current = activeColor;
  }, [activeColor]);

  useEffect(() => {
    brushSizeRef.current = brushSize;
  }, [brushSize]);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [likeLoading, setLikeLoading] = useState(false);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [messages, setMessages] = useState(existingMessages);
  const [copied, setCopied] = useState<string | null>(null);
  const [selectedVibe, setSelectedVibe] = useState<number | null>(null);
  const [vibeCounts, setVibeCounts] = useState<number[]>([0, 0, 0, 0, 0]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    fetch("/api/likes")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { likes?: number } | null) => {
        if (data && typeof data.likes === "number") setLikeCount(data.likes);
      })
      .catch(() => {});

    fetch("/api/guestbook")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            data?: Array<{ name: string; message: string; liked: boolean }>;
          } | null
        ) => {
          if (data?.data?.length) {
            setMessages(
              data.data.map((e) => ({
                name: e.name,
                msg: e.message,
                liked: e.liked,
              }))
            );
          }
        }
      )
      .catch(() => {});

    fetch("/api/vibes")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            data?: Array<{ vibe_type: string; count: number }>;
          } | null
        ) => {
          if (data?.data) {
            const labels = ["No vibe", "Meh", "Fire", "Dead", "King"];
            setVibeCounts(
              labels.map(
                (label, idx) =>
                  data.data?.find(
                    (v) => v.vibe_type === label || v.vibe_type === VIBES[idx].label
                  )?.count ?? 0
              )
            );
          }
        }
      )
      .catch(() => {});
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rect: DOMRect | null = null;
    let rafId: number | null = null;
    let lastPos = { x: 0, y: 0 };
    let taggedLocal = false;

    const updateRect = () => {
      rect = canvas.getBoundingClientRect();
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const bounds = parent.getBoundingClientRect();
      if (bounds.width === 0 || bounds.height === 0) return;

      let snap: ImageData | null = null;
      if (canvas.width > 0 && canvas.height > 0) {
        snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
      }
      canvas.width = bounds.width;
      canvas.height = bounds.height;
      if (snap && snap.width > 0 && snap.height > 0) {
        ctx.putImageData(snap, 0, 0);
      }
      updateRect();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateRect, { passive: true });

    const spray = (x: number, y: number) => {
      const color = activeColorRef.current;
      const size = brushSizeRef.current;
      for (let i = 0; i < 32; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * size;
        ctx.globalAlpha = Math.random() * 0.28 + 0.05;
        ctx.fillStyle = color;
        const dot = Math.random() * 2.2 + 0.6;
        ctx.beginPath();
        ctx.arc(
          x + Math.cos(angle) * radius,
          y + Math.sin(angle) * radius,
          dot,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const getPos = (e: MouseEvent | TouchEvent) => {
      if (!rect) updateRect();
      const r = rect!;
      if ("touches" in e && e.touches.length > 0) {
        return {
          x: e.touches[0].clientX - r.left,
          y: e.touches[0].clientY - r.top,
        };
      }
      return {
        x: (e as MouseEvent).clientX - r.left,
        y: (e as MouseEvent).clientY - r.top,
      };
    };

    const scheduleSpray = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          spray(lastPos.x, lastPos.y);
          rafId = null;
        });
      }
    };

    const onDown = (e: MouseEvent | TouchEvent) => {
      if (showingWarningRef.current) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        showingWarningRef.current = false;
      }
      isDrawingRef.current = true;
      setIsDrawing(true);
      updateRect();
      lastPos = getPos(e);
      scheduleSpray();
    };

    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawingRef.current) return;
      lastPos = getPos(e);
      scheduleSpray();
      if (!taggedLocal) {
        taggedLocal = true;
        setHasTagged(true);
      }
    };

    const onUp = () => {
      isDrawingRef.current = false;
      setIsDrawing(false);
    };

    canvas.addEventListener("mousedown", onDown);
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseup", onUp);
    canvas.addEventListener("mouseleave", onUp);
    canvas.addEventListener("touchstart", onDown, { passive: true });
    canvas.addEventListener("touchmove", onMove, { passive: true });
    canvas.addEventListener("touchend", onUp);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateRect);
      canvas.removeEventListener("mousedown", onDown);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseup", onUp);
      canvas.removeEventListener("mouseleave", onUp);
      canvas.removeEventListener("touchstart", onDown);
      canvas.removeEventListener("touchmove", onMove);
      canvas.removeEventListener("touchend", onUp);
    };
  }, []);

  const clearCanvas = () => {
    const c = canvasRef.current;
    if (!c) return;
    c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    setHasTagged(false);
  };

  const saveSnapshot = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!hasTagged) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.font = "italic 16px sans-serif";
        ctx.fillStyle = activeColorRef.current;
        ctx.textAlign = "center";
        ctx.fillText(
          "spray something first",
          canvas.width / 2,
          canvas.height / 2
        );
        showingWarningRef.current = true;
      }
      return;
    }

    try {
      const off = document.createElement("canvas");
      const sc = Math.min(1, 600 / canvas.width);
      off.width = Math.round(canvas.width * sc);
      off.height = Math.round(canvas.height * sc);
      off.getContext("2d")?.drawImage(canvas, 0, 0, off.width, off.height);
      const canvasData = off.toDataURL("image/webp", 0.55);

      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2200);

      await fetch("/api/spray", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ canvas_data: canvasData }),
      });

      clearCanvas();
    } catch (err) {
      console.error("Error saving spray wall:", err);
    }
  };

  const handleLike = async () => {
    if (liked || likeLoading) return;
    setLiked(true);
    setLikeCount((prev) => prev + 1);
    setLikeLoading(true);

    try {
      const res = await fetch("/api/likes", { method: "POST" });
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as { likes: number };
      setLikeCount(data.likes);
    } catch {
      setLiked(false);
      setLikeCount((prev) => Math.max(0, prev - 1));
    } finally {
      setLikeLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!name.trim() || !msg.trim()) return;
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), message: msg.trim() }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as {
        data: { name: string; message: string; liked: boolean };
      };
      setMessages((prev) => [
        {
          name: data.data.name,
          msg: data.data.message,
          liked: data.data.liked,
        },
        ...prev,
      ]);
      setSubmitted(true);
      setName("");
      setMsg("");
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      console.error("Error submitting:", err);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleVibe = async (i: number) => {
    if (selectedVibe !== null) return;
    const labels = ["No vibe", "Meh", "Fire", "Dead", "King"];
    setSelectedVibe(i);
    try {
      const res = await fetch("/api/vibes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vibe_type: labels[i] }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as { data: { count: number } };
      setVibeCounts((prev) =>
        prev.map((c, idx) => (idx === i ? data.data.count : c))
      );
    } catch {
      setSelectedVibe(null);
    }
  };

  const totalVibes = vibeCounts.reduce((a, b) => a + b, 0);

  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-[#070709] border-t border-white/10"
      style={{
        background:
          "radial-gradient(ellipse 65% 40% at 50% 100%, rgba(168,85,247,0.1), transparent 70%), #070709",
      }}
    >
      {/* Giant fluid-wave DIVV layered softly behind the footer (takes zero layout space) */}
      <LiquidWordmark />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-10 sm:pt-12 pb-7">
        {/* TOP ROW: Clear visual hierarchy — Focal heading → Direct contact → Socials + Stats */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 pb-7 sm:pb-8 border-b border-white/10">
          <div className="flex flex-col gap-4">
            {/* #1 Clear focal point */}
            <div>
              <p className="font-comforter text-pink-300/90 text-2xl leading-none mb-1">
                say hello
              </p>
              <h2
                className="font-docallisme text-white leading-none tracking-wide"
                style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
              >
                Let&apos;s Talk
              </h2>
            </div>

            {/* #2 Clean clickable contact links (quiet copy icon, zero word clutter) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-sm">
              <button
                type="button"
                onClick={() => handleCopy("divyanshus068@gmail.com", "email")}
                className="group inline-flex items-center gap-2 text-white/90 hover:text-pink-300 transition-colors cursor-pointer"
                title="Click to copy email"
              >
                <span className="font-medium break-all sm:break-normal">divyanshus068@gmail.com</span>
                <span className="font-mono text-[10px] text-white/40 group-hover:text-purple-300 transition-colors inline-flex items-center">
                  {copied === "email" ? (
                    "✓ copied"
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy("+91 7617639230", "phone")}
                className="group inline-flex items-center gap-2 text-white/65 hover:text-pink-300 transition-colors cursor-pointer"
                title="Click to copy phone"
              >
                <span>+91 7617639230</span>
                <span className="font-mono text-[10px] text-white/35 group-hover:text-purple-300 transition-colors inline-flex items-center">
                  {copied === "phone" ? (
                    "✓ copied"
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Right: Circular social icons stacked cleanly over subtle stats */}
          <div className="flex flex-col md:items-end gap-5">
            <div className="flex flex-wrap items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className={`w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-white/15 bg-black/50 flex items-center justify-center text-white/75 transition-all duration-200 hover:-translate-y-0.5 ${s.hover}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>

            <div className="grid grid-cols-4 sm:flex sm:items-center gap-3 sm:gap-6">
              {STATS.map((s) => (
                <div key={s.label} className="text-left md:text-right">
                  <p className="font-sans text-white font-semibold text-base leading-none">
                    {s.value}
                  </p>
                  <p className="font-mono text-white/40 text-[9px] uppercase tracking-[0.14em] mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* COMPACT INTERACTIVE ROW: crisp translucent backing so wave never fights text */}
        <Reveal className="py-6 grid grid-cols-1 lg:grid-cols-2 gap-6 border-b border-white/10">
          {/* Spray Wall */}
          <div className="flex flex-col gap-2.5 p-4 rounded-xl bg-black/40 backdrop-blur-[2px] border border-white/10">
            <div className="flex items-center justify-between gap-2">
              <span className="font-comforter text-purple-300 text-xl leading-none">
                leave a tag
              </span>
              <div className="flex items-center gap-1.5">
                {SPRAY_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Color ${c}`}
                    onClick={() => setActiveColor(c)}
                    className="rounded-full cursor-pointer"
                    style={{
                      width: activeColor === c ? 17 : 12,
                      height: activeColor === c ? 17 : 12,
                      background: c,
                      outline: activeColor === c ? `2px solid ${c}` : "none",
                      outlineOffset: 2,
                    }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setBrushSize((s) => (s === 8 ? 18 : s === 18 ? 32 : 8))
                  }
                  className="ml-1.5 font-mono text-[10px] text-white/55 hover:text-white uppercase cursor-pointer"
                >
                  {brushSize === 8 ? "S" : brushSize === 18 ? "M" : "L"}
                </button>
              </div>
            </div>

            <div
              className="relative h-[120px] sm:h-[108px] rounded-xl overflow-hidden bg-black/35 border transition-colors"
              style={{
                borderColor: isDrawing
                  ? `${activeColor}88`
                  : "rgba(255,255,255,0.16)",
              }}
            >
              {sprayUnlocked && !hasTagged && (
                <p className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-comforter italic text-white/30 text-base">
                  drag to spray...
                </p>
              )}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full cursor-crosshair"
                style={{
                  touchAction: sprayUnlocked ? "none" : "pan-y",
                  pointerEvents: sprayUnlocked ? "auto" : "none",
                }}
              />
              {/* Interactive lid: prevents accidental canvas capture during scroll */}
              {!sprayUnlocked && (
                <button
                  type="button"
                  onClick={() => setSprayUnlocked(true)}
                  aria-label="Unlock spray wall canvas"
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-1 bg-[#08080c]/75 backdrop-blur-[3px] hover:bg-[#08080c]/60 transition-colors cursor-pointer"
                  style={{ touchAction: "pan-y" }}
                >
                  <span className="font-comforter text-purple-300 text-xl leading-none">
                    tap to spray
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/45">
                    unlock canvas
                  </span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 text-xs font-sans">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={saveSnapshot}
                  className="font-medium text-pink-300 hover:text-white transition-colors cursor-pointer"
                >
                  Save to gallery →
                </button>
                {hasTagged && (
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="text-white/40 hover:text-white/80 transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                {sprayUnlocked && (
                  <button
                    type="button"
                    onClick={() => setSprayUnlocked(false)}
                    className="text-white/40 hover:text-white/80 transition-colors cursor-pointer"
                  >
                    Lock
                  </button>
                )}
                {savedToast && (
                  <span className="text-purple-300 text-[11px]">✓ Saved</span>
                )}
              </div>
              <Link
                href="/spraywall"
                className="font-mono text-[11px] text-white/55 hover:text-white transition-colors shrink-0"
              >
                Gallery ↗
              </Link>
            </div>
          </div>

          {/* Guestbook */}
          <div className="flex flex-col gap-2.5 p-4 rounded-xl bg-black/40 backdrop-blur-[2px] border border-white/10">
            <div className="flex items-center justify-between gap-2">
              <span className="font-comforter text-pink-300 text-xl leading-none">
                sign the guestbook
              </span>
              <button
                type="button"
                onClick={handleLike}
                className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-pink-300 cursor-pointer transition-colors"
                style={{ animation: liked ? "heartPop 0.35s ease" : undefined }}
              >
                <span style={{ filter: liked ? "none" : "grayscale(1)" }}>
                  ❤️
                </span>
                <span className="font-mono font-semibold text-white">
                  {isMounted ? likeCount : 0}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-3 flex-wrap font-sans text-xs">
              {VIBES.map((v, i) => {
                const pct =
                  totalVibes > 0
                    ? Math.round((vibeCounts[i] / totalVibes) * 100)
                    : 0;
                const isSel = selectedVibe === i;
                return (
                  <button
                    key={v.label}
                    type="button"
                    disabled={selectedVibe !== null}
                    onClick={() => handleVibe(i)}
                    className="inline-flex items-center gap-1 transition-opacity cursor-pointer"
                    style={{
                      opacity: selectedVibe !== null && !isSel ? 0.35 : 1,
                      color: isSel ? "#ec4899" : "rgba(255,255,255,0.65)",
                    }}
                  >
                    <span>{v.emoji}</span>
                    <span>{v.label}</span>
                    {selectedVibe !== null && (
                      <span className="font-mono text-[10px]">{pct}%</span>
                    )}
                  </button>
                );
              })}
            </div>

            {submitted ? (
              <p className="text-sm text-purple-300 py-1.5">
                ✓ Tagged — thanks for stopping by.
              </p>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-end gap-2.5 sm:gap-3 font-sans">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="@name"
                  aria-label="Your name"
                  className="w-full sm:w-24 bg-transparent border-b border-white/20 focus:border-pink-400 outline-none py-2 sm:py-1.5 text-base sm:text-xs text-white placeholder:text-white/35 transition-colors"
                />
                <div className="flex items-end gap-3 flex-1 min-w-0">
                  <input
                    type="text"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Write a quick note..."
                    aria-label="Message"
                    className="flex-1 min-w-0 bg-transparent border-b border-white/20 focus:border-purple-400 outline-none py-2 sm:py-1.5 text-base sm:text-xs text-white placeholder:text-white/35 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!name.trim() || !msg.trim()}
                    className="text-sm sm:text-xs font-semibold text-pink-300 hover:text-white disabled:opacity-30 cursor-pointer pb-2 sm:pb-1.5 transition-colors shrink-0"
                  >
                    Post →
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1 max-h-[54px] overflow-y-auto pt-0.5 font-sans">
              {messages.map((m, i) => (
                <p
                  key={`${m.name}-${i}`}
                  className="text-xs text-white/60 leading-snug"
                >
                  <span className="text-white/90 font-medium mr-1.5">
                    {m.name}
                  </span>
                  {m.msg}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Bottom tiny copyright line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          <p>© 2026 Divyanshu Singh</p>
          <p>Made with craft, not templates</p>
        </div>
      </div>
    </footer>
  );
}
