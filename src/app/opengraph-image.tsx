import { ImageResponse } from "next/og";

export const alt = "BojonegoroDev — Komunitas Teknologi dari Bojonegoro";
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
          backgroundColor: "#070B14",
          color: "#F8FAFC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid #1E293B",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "22px",
              color: "#00D4FF",
              fontWeight: 700,
            }}
          >
            <span>&lt;bojonegoro.dev /&gt;</span>
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#94A3B8",
              border: "1px solid #1E293B",
              borderRadius: "999px",
              padding: "8px 18px",
            }}
          >
            BOJONEGORO · TECH COMMUNITY
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Tumbuh, berkarya, dan berdampak bersama.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#94A3B8",
              lineHeight: 1.4,
              maxWidth: "920px",
            }}
          >
            Rumah kolaborasi bagi developer, designer, dan pegiat teknologi di Bojonegoro.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1E293B",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#64748B",
          }}
        >
          <span>Showcase · Direktori Anggota · Agenda Kopdar · Jurnal</span>
          <span style={{ color: "#00D4FF" }}>bojonegoro.dev</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
