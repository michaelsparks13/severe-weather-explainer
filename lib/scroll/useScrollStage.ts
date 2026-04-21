"use client";

import { useEffect, useState } from "react";

export type UseScrollStageOpts = {
  stages: number;
  totalHeight: number;
};

export type ScrollStageState = {
  stage: number;
  progress: number;
  stageProgress: number;
};

export function useScrollStage({ stages, totalHeight }: UseScrollStageOpts): ScrollStageState {
  const [state, setState] = useState<ScrollStageState>({
    stage: 0,
    progress: 0,
    stageProgress: 0,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (totalHeight <= 0) return;

    let frame = 0;
    const update = () => {
      const scroll = window.scrollY;
      const progress = Math.max(0, Math.min(1, scroll / totalHeight));
      const stageFloat = progress * stages;
      const stage = Math.max(0, Math.min(stages - 1, Math.floor(stageFloat)));
      const stageProgress = stageFloat - stage;
      setState({ stage, progress, stageProgress });
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [stages, totalHeight]);

  return state;
}
