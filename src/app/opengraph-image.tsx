import { ImageResponse } from "next/og";
import { identity } from "@/data/content";

export const alt = `${identity.name} — ${identity.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const line = "rgba(233,238,245,0.12)";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#e9eef5",
          backgroundColor: "#0d2140",
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4 }}>01 — COVER SHEET</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 700, letterSpacing: -4, lineHeight: 1, fontFamily: "sans-serif" }}>
            {identity.name}
          </div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 28, color: "#8fb8ff" }}>
            {`${identity.role} · ${identity.secondary}`}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 2 }}>{identity.tagline}</div>
      </div>
    ),
    size,
  );
}
