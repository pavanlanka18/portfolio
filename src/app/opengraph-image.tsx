import { ImageResponse } from "next/og";
import { identity } from "@/data/content";

export const alt = `${identity.name} — ${identity.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Blueprint palette: navy ground, pale-blue linework and type.
const ground = "#0B2545";
const ink = "#EAF2FB";

export default function OpengraphImage() {
  const minor = "rgba(234,242,251,0.08)";
  const major = "rgba(234,242,251,0.18)";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 40,
          color: ink,
          backgroundColor: ground,
          backgroundImage: `linear-gradient(${major} 1px, transparent 1px), linear-gradient(90deg, ${major} 1px, transparent 1px), linear-gradient(${minor} 1px, transparent 1px), linear-gradient(90deg, ${minor} 1px, transparent 1px)`,
          backgroundSize: "150px 150px, 150px 150px, 30px 30px, 30px 30px",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 48,
            border: `2px solid ${ink}`,
          }}
        >
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 6 }}>THE BLUEPRINT</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 128,
                fontWeight: 700,
                letterSpacing: -4,
                lineHeight: 1,
                fontFamily: "sans-serif",
              }}
            >
              {identity.name}
            </div>
            <div style={{ display: "flex", height: 2, marginTop: 28, backgroundColor: ink }} />
            <div style={{ display: "flex", fontSize: 32, marginTop: 24, letterSpacing: 2 }}>{identity.role}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
