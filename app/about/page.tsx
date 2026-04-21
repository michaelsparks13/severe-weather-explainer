import { AtmosphericFrame } from "@/components/layout/AtmosphericFrame";
import { Kicker } from "@/components/layout/Kicker";
import { CitationsList } from "./CitationsList";

export const metadata = { title: "About · Severe Weather Explainer" };

export default function AboutPage() {
  return (
    <>
      <AtmosphericFrame
        gradient="linear-gradient(180deg, #1a1f2e 0%, #3c1c2a 50%, #0b0e14 100%)"
      />
      <main className="relative text-white px-6 md:px-12 py-20 max-w-3xl mx-auto">
        <Kicker label="About this site" className="mb-6 text-white/70" />
        <h1 className="font-serif text-5xl font-semibold mb-6 leading-[1.05]">
          Methodology, sourcing, and what this is for.
        </h1>

        <section className="font-serif max-w-none leading-relaxed space-y-5 mb-16 text-white/85 text-lg">
          <p>
            This site is an experiment in what science journalism can look like when every claim is traceable, every interactive widget is grounded in peer-reviewed physics, and the visual language is as much a part of the argument as the text.
          </p>
          <p>
            All imagery is in the public domain or Creative Commons: NASA Worldview, NOAA / NWS damage surveys, the Wikimedia Commons, and the author&apos;s own diagrams. All weather data — soundings, radar, gridded reanalysis — is pre-processed once from its original sources (IEM, NOAA, Copernicus CDS) and served as static assets. The single exception is the &ldquo;Try your area&rdquo; button on the stability concept card, which fetches a live sounding from the Iowa Environmental Mesonet on request.
          </p>
          <p>
            This is V1. Two full storm chapters — a 2011 supercell tornado and a 2021 compound heat dome — are in production; three interactive concept cards are live now. Five more storms are planned; see the landing page.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-3xl mb-6">Sources cited on the site</h2>
          <CitationsList />
        </section>
      </main>
    </>
  );
}
