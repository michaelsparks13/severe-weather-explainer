"use client";

import { CSSProperties } from "react";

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
  const bgStyle: CSSProperties = { background: gradient };

  const glowStyle: CSSProperties | null = glow
    ? {
        left: glow.x,
        top: glow.y,
        width: glow.size,
        height: glow.size,
        background: `radial-gradient(circle, ${glow.color} 0%, transparent 70%)`,
        transform: "translate(-50%, -50%)",
      }
    : null;

  return (
    <>
      <div className="atmospheric-bg" style={bgStyle} aria-hidden />
      {glowStyle && <div className="atmospheric-glow" style={glowStyle} aria-hidden />}
      {grain && <div className="atmospheric-grain" aria-hidden />}
    </>
  );
}
