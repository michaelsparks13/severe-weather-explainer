"use client";

import { AtmosphericFrame } from "@/components/layout/AtmosphericFrame";
import { useActBackground, type ActKeyframe } from "@/lib/scroll/useActBackground";

type ChapterBackgroundProps = {
  keyframes: ActKeyframe[];
  glow?: Parameters<typeof AtmosphericFrame>[0]["glow"];
};

export function ChapterBackground({ keyframes, glow }: ChapterBackgroundProps) {
  const { gradient } = useActBackground(keyframes);
  return <AtmosphericFrame gradient={gradient} glow={glow} />;
}
