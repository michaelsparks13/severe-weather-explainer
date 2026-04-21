export type CitationKind = "paper" | "agency-report" | "glossary" | "book" | "dataset" | "media";

export type Citation = {
  id: string;
  kind: CitationKind;
  title: string;
  authors?: string[];
  year?: number;
  venue?: string;
  url?: string;
  note?: string;
};
