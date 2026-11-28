import { ImageResponse } from "next/og";

export const alt = "Global Icon Private Limited — Building Intelligence. Empowering Humanity.";
export const size = { width: 1200, height: 630 };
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
          background: "#05070e",
          color: "#eef3ff",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#9ec5ff" }}>
          GLOBAL ICON PRIVATE LIMITED
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, lineHeight: 1.05 }}>
          <div style={{ display: "flex" }}>Building Intelligence.</div>
          <div style={{ display: "flex" }}>Empowering Humanity.</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#b7c3da" }}>Muqaddas Technology</div>
      </div>
    ),
    { ...size },
  );
}
