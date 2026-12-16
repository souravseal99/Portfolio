import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config";

export const alt = `${SITE_CONFIG.name} (${SITE_CONFIG.handle}) — ${SITE_CONFIG.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const brandLabel = `${SITE_CONFIG.name} (${SITE_CONFIG.handle})`;
  const roleLabel = `${SITE_CONFIG.role} @ ${SITE_CONFIG.company} · ${SITE_CONFIG.yearsExperience}`;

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
          backgroundColor: "#F6F5F1",
          color: "#141413",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #D6D3C9",
            paddingBottom: "24px",
            fontSize: "22px",
            color: "#57534E",
          }}
        >
          <span style={{ display: "flex", fontWeight: 700, color: "#141413" }}>
            {brandLabel}
          </span>
          <span style={{ display: "flex", color: "#0F766E", fontWeight: 600 }}>
            {SITE_CONFIG.availability}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", fontSize: "24px", color: "#0F766E", fontWeight: 600 }}>
            {roleLabel}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#141413",
            }}
          >
            {SITE_CONFIG.hero.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #D6D3C9",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#57534E",
          }}
        >
          <span style={{ display: "flex" }}>
            React 19 · TypeScript · Node.js · PostgreSQL
          </span>
          <span style={{ display: "flex" }}>{SITE_CONFIG.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
