import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.jobTitle}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(ellipse 60% 55% at 85% 20%, rgba(168,85,247,0.32), transparent 70%), radial-gradient(ellipse 50% 45% at 15% 85%, rgba(236,72,153,0.22), transparent 70%), #050507",
          color: "#f4f4f6",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#a855f7",
              }}
            />
            {SITE.alternateName}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 20,
              color: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: 999,
              padding: "8px 20px",
            }}
          >
            {`SDE-1 @ ${SITE.currentCompany}`}
          </div>
        </div>

        {/* Center hero copy */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
              color: "#ffffff",
            }}
          >
            {SITE.name}
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#d8b4fe",
            }}
          >
            Full Stack Software Engineer &amp; UI/UX Designer
          </div>
          <div
            style={{
              fontSize: 24,
              color: "rgba(255,255,255,0.65)",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            TypeScript · Next.js · Fastify · PostgreSQL · ScyllaDB · Redis · AI/RAG · Figma
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
            fontSize: 22,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <span>dixen.vercel.app</span>
          <span style={{ color: "#f9a8d4" }}>8 Projects &amp; Case Studies →</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
