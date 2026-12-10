import * as simpleIcons from "simple-icons";

/**
 * Tool logos for the How I work page.
 *
 * In data/how-i-work.json, a tool's "icon" is either:
 *   - a Simple Icons name, e.g. "nextdotjs" (search https://simpleicons.org and copy the slug), or
 *   - a path to your own SVG in /public, e.g. "/tools/my-tool.svg".
 * No icon (or an unknown name) falls back to a letter badge.
 *
 * This runs on the server, so only the logos actually used are sent to the browser.
 */

export type ToolIcon = { kind: "path"; d: string } | { kind: "file"; src: string };
export type ToolIcons = Record<string, ToolIcon>;

const bySlug = new Map(
  Object.values(simpleIcons)
    .filter((i): i is simpleIcons.SimpleIcon => typeof i === "object" && i !== null && "slug" in i)
    .map((i) => [i.slug, i.path]),
);

export function resolveToolIcons(tools: { icon?: string }[]): ToolIcons {
  const out: ToolIcons = {};
  for (const { icon } of tools) {
    if (!icon || out[icon]) continue;
    if (icon.startsWith("/")) out[icon] = { kind: "file", src: icon };
    else {
      const d = bySlug.get(icon);
      if (d) out[icon] = { kind: "path", d };
      else if (process.env.NODE_ENV !== "production") console.warn(`[how-i-work] Unknown Simple Icons name: "${icon}"`);
    }
  }
  return out;
}
