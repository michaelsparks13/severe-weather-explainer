"use client";

import { useRef, useEffect } from "react";

export type AtmosphericGlow = {
  x: string;
  y: string;
  size: number;
  color: string;
};

export type AtmosphericFrameProps = {
  gradient: string;
  glow?: AtmosphericGlow;
  grain?: boolean;
};

export function AtmosphericFrame({
  gradient,
  glow,
  grain = true,
}: AtmosphericFrameProps) {
  const bgRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Use setAttribute to preserve the raw gradient string (e.g. hex colors stay as hex).
  // React's style prop normalizes values through the browser/jsdom CSS parser.
  useEffect(() => {
    if (bgRef.current) {
      bgRef.current.setAttribute("style", `background: ${gradient}`);
    }
  }, [gradient]);

  useEffect(() => {
    if (glow && glowRef.current) {
      const glowCss = [
        `left: ${glow.x}`,
        `top: ${glow.y}`,
        `width: ${glow.size}px`,
        `height: ${glow.size}px`,
        `background: radial-gradient(circle, ${glow.color} 0%, transparent 70%)`,
        `transform: translate(-50%, -50%)`,
      ].join("; ");
      glowRef.current.setAttribute("style", glowCss);
    }
  }, [glow]);

  return (
    <>
      <div className="atmospheric-bg" ref={bgRef} aria-hidden />
      {glow && <div className="atmospheric-glow" ref={glowRef} aria-hidden />}
      {grain && <div className="atmospheric-grain" aria-hidden />}
    </>
  );
}
