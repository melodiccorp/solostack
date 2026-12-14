import { ImageResponse } from "next/og";
import { TOOLS } from "@/data/tools";

export const alt = "SoloStack — Curated SaaS Stack Directory for Creators & Solopreneurs";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #312e81 100%)",
          color: "#ffffff",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "#4f46e5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            S
          </div>
          <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            SoloStack
          </span>
          <span
            style={{
              marginLeft: "12px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "rgba(99, 102, 241, 0.25)",
              border: "1px solid rgba(165, 180, 252, 0.4)",
              fontSize: "18px",
              color: "#c7d2fe",
            }}
          >
            {TOOLS.length}+ Vetted SaaS Tools
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
            Build Your Lean Creator SaaS Stack—Without Overpaying
          </div>
          <div style={{ fontSize: "26px", color: "#cbd5e1", lineHeight: 1.4 }}>
            Compare pricing, explore alternatives, and calculate your monthly SaaS burn in seconds.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>Directory • Stack Cost Calculator • Alternatives</span>
          <span style={{ color: "#a5b4fc", fontWeight: 600 }}>solostack-six.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
