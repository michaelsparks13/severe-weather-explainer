import { allCitations, formatCitation } from "@/lib/citations";

export function CitationsList() {
  const all = allCitations();
  return (
    <ol className="space-y-3 font-sans text-sm text-white/80">
      {all.map((c) => (
        <li key={c.id} className="pl-1">
          <a
            href={c.url ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-dotted hover:text-white"
          >
            {formatCitation(c)}
          </a>
          {c.note && <span className="block text-xs opacity-70 mt-1">{c.note}</span>}
        </li>
      ))}
    </ol>
  );
}
