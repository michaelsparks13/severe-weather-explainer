"use client";

import { useState } from "react";
import { AtmosphericFrame } from "@/components/layout/AtmosphericFrame";
import { StormAct } from "@/components/storm-lifecycle/StormAct";
import { Step } from "@/components/storm-lifecycle/Step";
import { DataReadout } from "@/components/storm-lifecycle/DataReadout";
import { HeroMedia } from "@/components/storm-lifecycle/HeroMedia";

const STAGES = [
  { gradient: "linear-gradient(180deg, #c8cb8a 0%, #a7b06e 100%)", temp: "78 °F" },
  { gradient: "linear-gradient(180deg, #4a3f6b 0%, #2d2340 100%)", temp: "82 °F" },
  { gradient: "linear-gradient(180deg, #0b0e14 0%, #050608 100%)", temp: "74 °F" },
];

export default function TestScrollPage() {
  const [stage, setStage] = useState(0);
  const cur = STAGES[stage];
  return (
    <>
      <AtmosphericFrame gradient={cur.gradient} />
      <main className="relative text-white">
        <StormAct id="act-1" numeral="I" title="Prairie Morning" kicker="07:00 CDT">
          <Step id="s1" onEnter={() => setStage(0)}>
            <p>Clear green prairie. CAPE building.</p>
          </Step>
          <DataReadout rows={[{ label: "Temp", value: cur.temp }]} />
        </StormAct>

        <StormAct id="act-2" numeral="II" title="Bruised Sky" kicker="15:00 CDT">
          <Step id="s2" onEnter={() => setStage(1)}>
            <p>Anvils spreading. Cap breaks.</p>
          </Step>
        </StormAct>

        <StormAct id="act-3" numeral="III" title="Black Wedge" kicker="17:41 CDT">
          <Step id="s3" onEnter={() => setStage(2)}>
            <p>On the ground.</p>
          </Step>
          <HeroMedia src="/next.svg" alt="placeholder" caption="placeholder" />
        </StormAct>
      </main>
    </>
  );
}
