import data from "@/data/timeline.json";
import { FadeIn } from "./fade-in";

/**
 * Two tracks side by side: school/university on the left, teaching myself to
 * build on the right. The building track is one continuous accent line from the
 * day it started to today, so the overlap with education is visible at a glance.
 * Data: data/timeline.json.
 */

type Track = "education" | "building";
type Entry = { track: Track; date: string; title: string; subtitle?: string; description?: string };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2019" or "2019-09" -> sortable key and a readable label */
function parseDate(date: string) {
  const [y, m] = date.split("-");
  return { key: `${y}-${m ?? "00"}`, label: m ? `${MONTHS[Number(m) - 1]} ${y}` : y };
}

const entries = ((data as { entries: Entry[] }).entries ?? [])
  .map((e) => ({ ...e, ...parseDate(e.date) }))
  .sort((a, b) => a.key.localeCompare(b.key));

const TRACK_LABEL: Record<Track, string> = { education: "Education", building: "Building" };

function EntryText({ e, align }: { e: (typeof entries)[number]; align: "left" | "right" }) {
  return (
    <div className={align === "right" ? "md:text-right" : ""}>
      <p className="font-mono text-xs text-muted">{e.label}</p>
      <h3 className="mt-1 font-semibold tracking-tight">{e.title}</h3>
      {e.subtitle && <p className="mt-0.5 text-sm text-fg/75">{e.subtitle}</p>}
      {e.description && <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.description}</p>}
    </div>
  );
}

export function JourneyTimeline() {
  const firstBuilding = entries.findIndex((e) => e.track === "building");

  return (
    <div>
      {/* Legend */}
      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-muted">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-fg/40" /> Education
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" /> Building (self-taught)
        </span>
      </div>

      {/* Desktop: two tracks around a centre axis */}
      <ol className="hidden md:block">
        {entries.map((e, i) => {
          const building = e.track === "building";
          const buildingLine = firstBuilding !== -1 && i >= firstBuilding;
          return (
            <li key={e.key + e.title} className="grid grid-cols-[1fr_56px_1fr]">
              <div className="pb-9 pr-2">{!building && <FadeIn><EntryText e={e} align="right" /></FadeIn>}</div>

              {/* axis: neutral education line + accent building line */}
              <div className="relative">
                <span className="absolute left-[19px] top-0 h-full w-px bg-border" aria-hidden />
                {buildingLine && (
                  <span
                    className={`absolute left-[34px] w-[3px] rounded-full bg-accent ${i === firstBuilding ? "top-[7px] h-[calc(100%-7px)]" : "top-0 h-full"}`}
                    aria-hidden
                  />
                )}
                <span
                  aria-hidden
                  className={`absolute top-[3px] h-3 w-3 rounded-full ring-4 ring-bg ${
                    building ? "left-[30px] bg-accent" : "left-[14px] bg-fg/40"
                  }`}
                />
              </div>

              <div className="pb-9 pl-2">{building && <FadeIn><EntryText e={e} align="left" /></FadeIn>}</div>
            </li>
          );
        })}
        <li className="grid grid-cols-[1fr_56px_1fr]">
          <div />
          <div className="relative h-8">
            <span className="absolute left-[30px] top-0 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/25" aria-hidden />
          </div>
          <p className="pl-2 font-mono text-xs uppercase tracking-wider text-accent-text">Today</p>
        </li>
      </ol>

      {/* Mobile: one column, labelled by track */}
      <ol className="space-y-6 md:hidden">
        {entries.map((e) => (
          <li
            key={e.key + e.title}
            className={`border-l-[3px] pl-4 ${e.track === "building" ? "border-accent" : "border-border"}`}
          >
            <FadeIn>
              <p className={`font-mono text-[11px] uppercase tracking-wider ${e.track === "building" ? "text-accent-text" : "text-muted"}`}>
                {TRACK_LABEL[e.track]}
              </p>
              <div className="mt-1">
                <EntryText e={e} align="left" />
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </div>
  );
}
