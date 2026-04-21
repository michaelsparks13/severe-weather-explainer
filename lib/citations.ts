import citationsJson from "@/content/citations.json";
import type { Citation } from "./types";

const DB = citationsJson as Record<string, Citation>;

export function getCitation(code: string): Citation {
  const c = DB[code];
  if (!c) throw new Error(`No citation for code "${code}" in citations.json`);
  return c;
}

export function allCitations(): Citation[] {
  return Object.values(DB).sort((a, b) =>
    (a.authors?.[0] ?? a.title).localeCompare(b.authors?.[0] ?? b.title),
  );
}

export function formatCitation(c: Citation): string {
  const parts: string[] = [];
  if (c.authors?.length) parts.push(c.authors.join(", "));
  if (c.year) parts.push(`(${c.year})`);
  parts.push(`"${c.title}"`);
  if (c.venue) parts.push(c.venue);
  return parts.join(" ");
}
