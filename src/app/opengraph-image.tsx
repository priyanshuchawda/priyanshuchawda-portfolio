import { ImageResponse } from "next/og";

import { siteConfig } from "@/data/portfolio";

export const dynamic = "force-static";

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
          display: "flex",
          height: "100%",
          width: "100%",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #141412 0%, #181814 42%, #0b0b0a 100%)",
          color: "#f3ede1",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at top left, rgba(44, 212, 95, 0.30), transparent 34%)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "56px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
              fontSize: 20,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "rgba(243, 237, 225, 0.72)",
            }}
          >
            <span>{siteConfig.role}</span>
            <span
              style={{
                height: "8px",
                width: "8px",
                borderRadius: "999px",
                background: "#2cd45f",
              }}
            />
            <span>{siteConfig.location}</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxWidth: "900px",
            }}
          >
            <div
              style={{
                fontSize: 98,
                lineHeight: 0.88,
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "-0.08em",
              }}
            >
              {siteConfig.name}
            </div>
            <div
              style={{
                fontSize: 32,
                lineHeight: 1.4,
                color: "rgba(243, 237, 225, 0.82)",
              }}
            >
              {siteConfig.headline}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "18px",
              }}
            >
              {siteConfig.metrics.slice(0, 3).map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: "22px",
                    padding: "20px 24px",
                    minWidth: 170,
                  }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      textTransform: "uppercase",
                      letterSpacing: "0.18em",
                      color: "rgba(243, 237, 225, 0.55)",
                    }}
                  >
                    {metric.label}
                  </span>
                  <span
                    style={{
                      marginTop: "10px",
                      fontSize: 38,
                      fontWeight: 900,
                      letterSpacing: "-0.06em",
                    }}
                  >
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                fontSize: 22,
                color: "rgba(243, 237, 225, 0.72)",
              }}
            >
              {`github.com/${siteConfig.githubHandle}`}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
