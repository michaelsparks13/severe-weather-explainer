import Link from "next/link";
import { AtmosphericFrame } from "@/components/layout/AtmosphericFrame";
import { Kicker } from "@/components/layout/Kicker";
import { LandingStormCard } from "@/components/layout/LandingStormCard";
import { V1_STORMS, COMING_SOON, CONCEPT_CARDS } from "@/content/landing";

export default function Home() {
  return (
    <>
      <AtmosphericFrame
        gradient="linear-gradient(180deg, #1a1f2e 0%, #3c1c2a 50%, #0b0e14 100%)"
        glow={{ x: "75%", y: "20%", size: 600, color: "#ffb48a" }}
      />
      <main className="relative text-white">
        <header className="px-6 md:px-12 pt-24 pb-20 max-w-6xl mx-auto">
          <Kicker label="An interactive atmosphere" className="mb-6 text-white/70" />
          <h1 className="font-serif font-semibold text-5xl md:text-7xl max-w-4xl leading-none mb-8">
            Every storm is a biography. Here are the ones we have written.
          </h1>
          <p className="font-serif italic text-xl md:text-2xl max-w-2xl text-white/75 leading-snug">
            A visual essay on severe weather and climate change. Every claim traceable to its source.
          </p>
        </header>

        <section className="px-6 md:px-12 pb-24 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {V1_STORMS.map((s) => (
              <LandingStormCard key={s.id} storm={s} />
            ))}
          </div>
        </section>

        <section className="px-6 md:px-12 pb-24 max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-2">Concepts</h2>
          <p className="text-white/70 mb-8 max-w-xl">
            Three short, self-contained explainers for the science the storm chapters lean on.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {CONCEPT_CARDS.map((c) => (
              <Link
                key={c.slug}
                href={`/concepts/${c.slug}`}
                className="block rounded-xl border border-white/15 p-6 bg-white/3 hover:bg-white/[0.07] transition-colors"
              >
                <h3 className="font-serif text-xl mb-2">{c.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{c.dek}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-12 pb-32 max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-2">Five more storms coming</h2>
          <p className="text-white/70 mb-8 max-w-xl">
            Each will follow the same life-cycle structure as the two above.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {COMING_SOON.map((s) => (
              <div
                key={s.id}
                className="rounded-lg border border-white/10 p-4 bg-white/2 opacity-70"
              >
                <p className="font-kicker text-white/60 mb-1 text-xs">{s.eyebrow}</p>
                <p className="font-serif text-base leading-tight">{s.title}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="px-6 md:px-12 py-8 border-t border-white/10 max-w-6xl mx-auto text-sm text-white/60">
          <div className="flex gap-6">
            <Link href="/about">About</Link>
            <span>Sources</span>
            <a href="mailto:michael.sparks13@gmail.com">Contact</a>
          </div>
        </footer>
      </main>
    </>
  );
}
