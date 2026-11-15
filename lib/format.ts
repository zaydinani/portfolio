// Display helpers with no server dependencies, safe to use in client components.

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** 3 -> "#003" */
export const issueLabel = (n: number) => `#${String(n).padStart(3, "0")}`;
