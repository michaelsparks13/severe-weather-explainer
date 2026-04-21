import { ReactNode } from "react";
import { Kicker } from "@/components/layout/Kicker";
import { getCitation, formatCitation } from "@/lib/citations";

type SourceRef = { code: string; note?: string };

type ConceptLayoutProps = {
  kicker?: string;
  title: string;
  dek: string;
  widget: ReactNode;
  body: ReactNode;
  sources: SourceRef[];
};

export function ConceptLayout({
  kicker = "Concept",
  title,
  dek,
  widget,
  body,
  sources,
}: ConceptLayoutProps) {
  return (
    <main className="relative text-white px-6 md:px-12 py-20 max-w-4xl mx-auto">
      <Kicker label={kicker} className="mb-6 text-white/70" />
      <h1 className="font-serif text-4xl md:text-6xl font-semibold mb-4 leading-[1.0]">
        {title}
      </h1>
      <p className="font-serif italic text-xl md:text-2xl text-white/80 leading-snug mb-12 max-w-2xl">
        {dek}
      </p>

      <div className="my-12">{widget}</div>

      <div className="text-lg font-serif max-w-none space-y-6 leading-[1.7]">
        {body}
      </div>

      <section className="mt-16 pt-8 border-t border-white/15">
        <h2 className="font-serif text-2xl mb-5">Sources</h2>
        <ol className="space-y-3 text-sm text-white/80">
          {sources.map(({ code, note }) => {
            const c = getCitation(code);
            return (
              <li key={code} className="pl-2">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-dotted hover:text-white"
                >
                  {formatCitation(c)}
                </a>
                {note && <span className="block text-xs opacity-70 mt-1">{note}</span>}
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
