import { ImageResponse } from "next/og";
import { profile } from "../../content/portfolio";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "stretch",
        background: "#0E1216",
        color: "#E8E6DF",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px",
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "flex",
          fontFamily: "monospace",
          fontSize: 22,
          gap: 16,
          letterSpacing: "0.08em",
        }}
      >
        <span
          style={{
            background: "#3FE0C5",
            borderRadius: "50%",
            boxShadow: "0 0 24px #3FE0C5",
            display: "flex",
            height: 14,
            width: 14,
          }}
        />
        AUTOMATION ENGINE / ONLINE
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: "-0.04em" }}>
          {profile.name}
        </div>
        <div style={{ color: "#F2A93B", fontSize: 38 }}>{profile.title}</div>
      </div>
      <div
        style={{
          borderTop: "2px solid #3A4754",
          color: "#8A93A0",
          display: "flex",
          fontFamily: "monospace",
          fontSize: 22,
          justifyContent: "space-between",
          paddingTop: 28,
        }}
      >
        <span>AI · AUTOMATION · AGENTS</span>
        <span>{profile.location}</span>
      </div>
    </div>,
    size,
  );
}
