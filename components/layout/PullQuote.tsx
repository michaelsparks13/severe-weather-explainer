import { ReactNode } from "react";

type PullQuoteProps = {
  children: ReactNode;
  attribution?: string;
  accent?: string;
};

export function PullQuote({
  children,
  attribution,
  accent = "currentColor",
}: PullQuoteProps) {
  return (
    <blockquote
      className="my-8 border-l-2 pl-5 font-serif italic text-[length:var(--type-lead)] leading-snug"
      style={{ borderColor: accent }}
    >
      <p className="mb-2">{children}</p>
      {attribution && (
        <cite className="block not-italic font-sans text-[length:var(--type-small)] opacity-70">
          — {attribution}
        </cite>
      )}
    </blockquote>
  );
}
