import Link from "next/link";
import data from "@/data/now.json";
import { Label } from "./ui";

/** A dated "Now" block: what I'm building, reading, playing and learning. Data: data/now.json. */

type Item = { label: string; href?: string };
type Now = { updatedAt: string; building: Item[]; reading: Item[]; playing?: Item[]; learning: Item[] };

const now = data as Now;

function updatedLabel(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, 1)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

const groups: { title: string; items: Item[] }[] = [
  { title: "Building", items: now.building },
  { title: "Reading", items: now.reading },
  { title: "Playing", items: now.playing ?? [] },
  { title: "Learning", items: now.learning },
];

export function NowSection() {
  return (
    <div className="rounded-xl bg-surface p-7 ring-1 ring-border-strong md:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">Now</h2>
        <p className="font-mono text-xs text-muted">Updated {updatedLabel(now.updatedAt)}</p>
      </div>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {groups
          .filter((g) => g.items.length > 0)
          .map((g) => (
            <div key={g.title}>
              <Label>{g.title}</Label>
              <ul className="mt-3 space-y-2.5">
                {g.items.map((item) => (
                  <li key={item.label} className="leading-snug">
                    {item.href ? (
                      <Link href={item.href} className="group">
                        <span className="link-slide">{item.label}</span>
                      </Link>
                    ) : (
                      <span className="text-fg/85">{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>
    </div>
  );
}
