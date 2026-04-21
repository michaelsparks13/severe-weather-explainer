import type { MDXComponents } from "mdx/types";
import { SourceCite } from "@/components/layout/SourceCite";
import { Kicker } from "@/components/layout/Kicker";
import { PullQuote } from "@/components/layout/PullQuote";
import { ConceptLayout } from "@/components/concepts/ConceptLayout";
import { ParcelLifter } from "@/components/diagrams/ParcelLifter";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    SourceCite,
    Kicker,
    PullQuote,
    ConceptLayout,
    ParcelLifter,
  };
}
