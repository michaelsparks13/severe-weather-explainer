"use client";

import { useId } from "react";
import { getCitation, formatCitation } from "@/lib/citations";

type SourceCiteProps = {
  code: string;
};

export function SourceCite({ code }: SourceCiteProps) {
  const tooltipId = useId();
  const c = getCitation(code);
  const formatted = formatCitation(c);

  return (
    <span className="relative inline-block group align-super text-[0.7em]">
      <a
        href={c.url ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby={tooltipId}
        aria-label={formatted}
        className="text-current/80 underline decoration-dotted decoration-current/50 hover:opacity-100 hover:text-current"
      >
        [{c.year ?? "src"}]
      </a>
      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none invisible group-hover:visible absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 w-72 rounded-md bg-black/90 p-3 text-xs text-white shadow-lg font-sans normal-case tracking-normal"
      >
        {formatted}
        {c.note && <span className="block mt-2 opacity-80">{c.note}</span>}
      </span>
    </span>
  );
}
