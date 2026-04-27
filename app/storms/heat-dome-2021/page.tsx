import type { Metadata } from "next";
import { TheDome } from "./TheDome";

export const metadata: Metadata = {
  title: "The Dome — 2021 PNW Heat Event · Severe Weather Explainer",
  description:
    "A scrollytelling atmospheric biography of the 2021 Pacific Northwest heat dome, from offshore ridge to Lytton and the intertidal die-off that followed.",
};

export default function HeatDome2021Page() {
  return <TheDome />;
}
