import type { MDXComponents } from "mdx/types";
import { SourceCite } from "@/components/layout/SourceCite";
import { Kicker } from "@/components/layout/Kicker";
import { PullQuote } from "@/components/layout/PullQuote";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    SourceCite,
    Kicker,
    PullQuote,
  };
}
