import { ImageResponse } from "next/og";

export const alt = "INFINITE AURA — Dress Different. Wear Aura.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#0A0A0C", color: "#EAE6DD", fontFamily: "Arial, sans-serif" }}>
      <div style={{ fontSize: 28, letterSpacing: "0.42em", paddingLeft: "0.42em" }}>INFINITE AURA</div>
      <div style={{ marginTop: 34, color: "#B8B4AC", fontSize: 20, letterSpacing: "0.08em" }}>Dress Different. Wear Aura.</div>
    </div>,
    size,
  );
}
