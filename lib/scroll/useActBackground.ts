"use client";

import { useEffect, useState } from "react";

export type ActKeyframe = {
  id: string;
  gradient: string;
};

export type ActBackgroundState = {
  gradient: string;
  activeIndex: number;
};

/**
 * Watches `[data-act]` sections and reports the gradient of whichever act is
 * currently closest to the viewport's vertical center. Transitions happen
 * CSS-side via the `.atmospheric-bg` transition rule.
 */
export function useActBackground(keyframes: ActKeyframe[]): ActBackgroundState {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (keyframes.length === 0) return;

    const byId = new Map(keyframes.map((k, i) => [k.id, i]));

    const update = () => {
      const viewportMid = window.innerHeight / 2;
      let best: { idx: number; dist: number } | null = null;
      for (const k of keyframes) {
        const el = document.querySelector<HTMLElement>(`[data-act="${k.id}"]`);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const mid = r.top + r.height / 2;
        const dist = Math.abs(mid - viewportMid);
        const idx = byId.get(k.id)!;
        if (!best || dist < best.dist) best = { idx, dist };
      }
      if (best && best.idx !== active) setActive(best.idx);
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [keyframes, active]);

  return {
    gradient: keyframes[active]?.gradient ?? keyframes[0]?.gradient ?? "",
    activeIndex: active,
  };
}
