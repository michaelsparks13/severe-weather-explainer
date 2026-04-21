import Link from "next/link";
import type { LandingStormSummary } from "@/content/landing";

type Props = { storm: LandingStormSummary };

export function LandingStormCard({ storm }: Props) {
  const inner = (
    <article
      className="group relative overflow-hidden rounded-2xl p-10 min-h-[420px] flex flex-col justify-end text-white shadow-xl"
      style={{ background: storm.gradient }}
    >
      <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence baseFrequency=%220.9%22 numOctaves=%222%22 seed=%223%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
      <p className="font-kicker mb-3">{storm.eyebrow}</p>
      <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-[1.05] mb-4">
        {storm.title}
      </h2>
      <p className="font-serif italic text-white/85 max-w-prose leading-snug">
        {storm.dek}
      </p>
      <div className="mt-6 text-sm font-sans uppercase tracking-[0.15em] opacity-80 group-hover:opacity-100 transition-opacity">
        {storm.available ? "Follow the storm →" : "Coming soon"}
      </div>
    </article>
  );

  return storm.href && storm.available ? (
    <Link href={storm.href}>{inner}</Link>
  ) : (
    inner
  );
}
