import { ImageResponse } from "next/og";
import { site } from "./site-config";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ink = "#15182B";
const paper = "#F0F1F4";
const accent = "#8AA0FF";
const muted = "rgba(240,241,244,0.62)";

const stats = [
  ["6 yrs", "Building for the web"],
  ["+80%", "Organic search visibility"],
  ["90%", "API costs cut"],
  ["8 yrs", "A site still running"],
];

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
          background: ink,
          color: paper,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 9999,
              background: accent,
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: muted,
            }}
          >
            Web developer · Jacksonville, FL · Remote
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3 }}>
            {site.name}
          </div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 500,
              letterSpacing: -1,
              color: muted,
              marginTop: 8,
            }}
          >
            Sites that load fast, rank well, and move the numbers that matter.
          </div>
        </div>

        <div style={{ display: "flex", gap: 28 }}>
          {stats.map(([value, label]) => (
            <div
              key={label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                borderTop: "1px solid rgba(240,241,244,0.18)",
                paddingTop: 16,
              }}
            >
              <div style={{ fontSize: 44, fontWeight: 700 }}>{value}</div>
              <div style={{ fontSize: 20, color: muted, marginTop: 4 }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
