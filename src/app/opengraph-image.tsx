import { ImageResponse } from "next/og";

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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0a0a0a 0%, #171717 100%)",
          color: "#ededed",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -1 }}>
          Ali Osman Ilık
        </div>
        <div style={{ fontSize: 32, marginTop: 16, color: "#a1a1a1" }}>
          Software Engineer · AI Applications
        </div>
        <div style={{ fontSize: 24, marginTop: 40, color: "#a1a1a1" }}>
          React.js · Next.js · TypeScript
        </div>
      </div>
    ),
    { ...size },
  );
}
