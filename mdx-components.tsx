import type { MDXComponents } from "mdx/types";
import { SourceCite } from "@/components/layout/SourceCite";
import { Kicker } from "@/components/layout/Kicker";
import { PullQuote } from "@/components/layout/PullQuote";
import { ConceptLayout } from "@/components/concepts/ConceptLayout";
import { ParcelLifter } from "@/components/diagrams/ParcelLifter";
import { ClausiusClapeyronChart } from "@/components/diagrams/ClausiusClapeyronChart";
import { WetBulbWidget } from "@/components/diagrams/WetBulbWidget";
import { SkewTDiagram } from "@/components/diagrams/SkewTDiagram";
import { SupercellAnatomy } from "@/components/diagrams/SupercellAnatomy";
import { HookEchoRadar } from "@/components/diagrams/HookEchoRadar";
import { JoplinDamagePath } from "@/components/maps/JoplinDamagePath";
import { TornadoClimatologyMap } from "@/components/maps/TornadoClimatologyMap";
import { StormAct } from "@/components/storm-lifecycle/StormAct";
import { Step } from "@/components/storm-lifecycle/Step";
import { DataReadout } from "@/components/storm-lifecycle/DataReadout";
import { HeroMedia } from "@/components/storm-lifecycle/HeroMedia";
import { ChapterBackground } from "@/components/storm-lifecycle/ChapterBackground";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    SourceCite, Kicker, PullQuote, ConceptLayout,
    ParcelLifter, ClausiusClapeyronChart, WetBulbWidget, SkewTDiagram,
    SupercellAnatomy, HookEchoRadar,
    JoplinDamagePath, TornadoClimatologyMap,
    StormAct, Step, DataReadout, HeroMedia, ChapterBackground,
  };
}
