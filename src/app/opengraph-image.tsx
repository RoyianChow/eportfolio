import { ImageResponse } from "next/og";

export const alt = "Royian Chowdhury — Full-Stack Developer & AI Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#09090b",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 88,
              height: 88,
              borderRadius: 24,
              background: "#ffffff",
              color: "#09090b",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            RC
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#a1a1aa" }}>
            royian.chowdhury27@gmail.com
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800 }}>
            Royian Chowdhury
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#d4d4d8" }}>
            Full-Stack Developer & AI Builder
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa" }}>
            Software, automation, and AI systems that move revenue — Toronto,
            Canada
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
