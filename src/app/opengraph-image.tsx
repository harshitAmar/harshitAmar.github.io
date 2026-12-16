import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";
export const alt = `${siteConfig.owner} — ${siteConfig.role}`;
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
          padding: "64px 72px",
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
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
              gap: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "52px",
                height: "52px",
                borderRadius: "10px",
                border: "1px solid #3f3f46",
                backgroundColor: "#111114",
                fontSize: "20px",
                fontWeight: 700,
                color: "#f4f4f5",
              }}
            >
              {siteConfig.monogram}
            </div>
            <span
              style={{
                fontSize: "20px",
                color: "#a1a1aa",
              }}
            >
              Developer Portfolio
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #27272a",
              backgroundColor: "#111114",
              fontSize: "18px",
              color: "#a1a1aa",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#4ade80",
              }}
            />
            <span>{siteConfig.experienceSummary} experience</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#fafafa",
            }}
          >
            {siteConfig.owner}
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 500,
              color: "#60a5fa",
            }}
          >
            {siteConfig.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272a",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <span>Flutter &amp; Dart · Node.js · React &amp; Next.js · WebRTC</span>
          <span>github.com/harshitAmar</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
