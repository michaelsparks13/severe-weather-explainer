import { AtmosphericFrame } from "@/components/layout/AtmosphericFrame";
import { ConceptLayout } from "@/components/concepts/ConceptLayout";
import { StabilityConceptBody } from "@/components/concepts/StabilityConceptBody";
import { SourceCite } from "@/components/layout/SourceCite";
import { PullQuote } from "@/components/layout/PullQuote";

export const metadata = { title: "Stability & CAPE · Severe Weather Explainer" };

export default function StabilityConcept() {
  return (
    <>
      <AtmosphericFrame
        gradient="linear-gradient(180deg, #253040 0%, #4a3f6b 50%, #0b0e14 100%)"
        glow={{ x: "70%", y: "20%", size: 450, color: "#ffb48a" }}
      />
      <ConceptLayout
        kicker="Concept · Stability & CAPE"
        title="An atmosphere's willingness to erupt can be read from one chart."
        dek="A Skew-T is the meteorologist's x-ray. Two curves — environmental temperature, dewpoint — against a third — the path a rising parcel would take. The area between them is the energy available for convection."
        widget={<StabilityConceptBody />}
        body={
          <>
            <p>
              Hot surface air is buoyant; the question is how buoyant, and for how far. A rising parcel cools at 9.8°C per kilometer while unsaturated. Above its lifting condensation level, condensation releases latent heat and it cools more slowly. If the parcel stays warmer than the surrounding environment as it rises, it accelerates upward. If not, it sinks back.<SourceCite code="ams-glossary-cape" />
            </p>
            <p>
              The integrated buoyancy of a parcel from its Level of Free Convection up to its Equilibrium Level is <strong>Convective Available Potential Energy</strong>: CAPE, in joules per kilogram. Values below 1,000 J/kg support ordinary thunderstorms. Values above 3,000 are dangerous. The teaching sounding above — representative of the afternoon-modified Joplin environment on 22 May 2011 — measures roughly 3,100 J/kg, held in check only by the <strong>capping inversion</strong> you can see as a warm bulge in the temperature profile.
            </p>
            <PullQuote attribution="AMS Glossary">
              CAPE is the positive buoyant energy available to an air parcel as it rises from its LFC to its EL.
            </PullQuote>
            <p>
              The cap is what makes big storms big. Without it, the atmosphere vents its instability in small pulses of lazy cumulus through the afternoon. With it, the heat stays bottled up until something — a front, a dryline convergence, an outflow boundary — punches through. Then everything the column has been storing rips upward in a single, concentrated updraft. That&apos;s the engine behind a supercell. That&apos;s what Joplin sat under.
            </p>
          </>
        }
        sources={[
          { code: "ams-glossary-cape" },
          { code: "bolton1980", note: "Pseudo-adiabatic parcel lifting equations used in the Skew-T." },
        ]}
      />
    </>
  );
}
