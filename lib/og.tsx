import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "./site";

/**
 * Social share image (1200x630 PNG) for posts, issues and reviews.
 * Colors are read from styles/theme.css (light mode), so the theme file stays
 * the single place where colors are defined.
 */

export const ogSize = { width: 1200, height: 630 };

const theme = fs.readFileSync(path.join(process.cwd(), "styles/theme.css"), "utf8");
const lightBlock = /:root\s*{([\s\S]*?)}/.exec(theme)?.[1] ?? "";
const token = (name: string) => new RegExp(`--${name}:\\s*([^;]+);`).exec(lightBlock)?.[1].trim() ?? "";

export function ogImage({ label, title, meta }: { label: string; title: string; meta?: string }) {
  const bg = token("bg");
  const fg = token("fg");
  const muted = token("muted");
  const accent = token("accent");
  const accentText = token("accent-text");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: bg,
          color: fg,
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: accentText }}>
          {label}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: title.length > 60 ? 58 : 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>
            {title}
          </div>
          <div style={{ display: "flex", width: 120, height: 6, borderRadius: 3, background: accent }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: muted }}>
          <span>
            {site.name} · {site.role}
          </span>
          {meta && <span>{meta}</span>}
        </div>
      </div>
    ),
    ogSize,
  );
}
