"use client";

import { useState } from "react";

type FeatureKey = "updraft" | "rfd" | "ffd" | "wall" | "meso" | "anvil";

type Feature = {
  key: FeatureKey;
  label: string;
  desc: string;
};

const FEATURES: Feature[] = [
  { key: "updraft", label: "Updraft", desc: "Warm, moist surface air rising into the storm — the engine." },
  { key: "rfd", label: "RFD", desc: "Rear-flank downdraft — dry air wrapping around the mesocyclone, critical for tornadogenesis." },
  { key: "ffd", label: "FFD", desc: "Forward-flank downdraft — precipitation-driven downdraft ahead of the updraft." },
  { key: "wall", label: "Wall cloud", desc: "Lowered cloud base where the mesocyclone meets the cloud base. Tornadoes descend from here." },
  { key: "meso", label: "Mesocyclone", desc: "Rotating column of rising air ~5 km wide — the rotation fingerprint of a supercell." },
  { key: "anvil", label: "Anvil", desc: "Ice-crystal canopy at the tropopause where the updraft hits stable air and spreads horizontally." },
];

export function SupercellAnatomy() {
  const [active, setActive] = useState<FeatureKey | null>(null);

  return (
    <div className="rounded-xl border border-white/15 bg-white/4 backdrop-blur-md p-6">
      <svg
        viewBox="0 0 800 500"
        role="img"
        aria-label="Anatomy of a supercell thunderstorm"
        className="w-full h-auto"
      >
        <defs>
          <linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a2540" />
            <stop offset="100%" stopColor="#e89663" />
          </linearGradient>
          <linearGradient id="sc-cloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e8e8" />
            <stop offset="100%" stopColor="#8b8b8b" />
          </linearGradient>
          <marker id="sc-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>

        <rect width="800" height="500" fill="url(#sc-sky)" rx="8" />
        <rect x="0" y="470" width="800" height="30" fill="#3c2a1e" />

        <path
          d="M 100 100 Q 400 80 700 110 L 760 140 L 500 140 L 300 140 L 40 130 Z"
          fill="url(#sc-cloud)"
          opacity={active === "anvil" ? 1 : 0.75}
          stroke={active === "anvil" ? "#fff2a8" : "none"}
          strokeWidth={active === "anvil" ? 2 : 0}
        />
        <path
          d="M 350 470 L 320 300 L 280 200 Q 260 150 290 130 L 480 130 Q 520 140 500 200 L 460 300 L 440 470 Z"
          fill="url(#sc-cloud)"
          opacity={active === "updraft" ? 1 : 0.9}
          stroke={active === "updraft" ? "#fff2a8" : "none"}
          strokeWidth={active === "updraft" ? 2 : 0}
        />
        <ellipse
          cx="390" cy="445" rx="70" ry="18"
          fill="#4a4a4a"
          opacity={active === "wall" ? 1 : 0.85}
          stroke={active === "wall" ? "#fff2a8" : "none"}
          strokeWidth={active === "wall" ? 2 : 0}
        />
        <path
          d="M 460 300 L 450 470 L 620 470 L 600 300 Z"
          fill="#9ab0c5"
          opacity={active === "ffd" ? 0.65 : 0.4}
          stroke={active === "ffd" ? "#fff2a8" : "none"}
          strokeWidth={active === "ffd" ? 2 : 0}
        />
        <path
          d="M 290 200 Q 240 270 260 380 Q 300 430 350 445"
          fill="none"
          stroke={active === "rfd" ? "#fff2a8" : "#f2d4b8"}
          strokeWidth={active === "rfd" ? 4 : 2.5}
          strokeDasharray="6 4"
        />

        <g transform="translate(390, 300)">
          <circle
            r="60" fill="none"
            stroke={active === "meso" ? "#fff2a8" : "rgba(255,255,255,0.3)"}
            strokeWidth={active === "meso" ? 3 : 1.5}
            strokeDasharray="4 6"
          />
          <path
            d="M 0 -40 A 40 40 0 0 1 35 20"
            fill="none"
            stroke={active === "meso" ? "#fff2a8" : "rgba(255,255,255,0.5)"}
            strokeWidth={2.5}
            markerEnd="url(#sc-arrow)"
          />
        </g>

        <text x="680" y="100" fontSize={14} fill="white" fontFamily="serif" fontStyle="italic">Anvil</text>
        <text x="520" y="260" fontSize={14} fill="white" fontFamily="serif" fontStyle="italic">Updraft</text>
        <text x="470" y="310" fontSize={12} fill="white" fontFamily="sans-serif">Mesocyclone</text>
        <text x="280" y="460" fontSize={12} fill="white" fontFamily="sans-serif">Wall cloud</text>
        <text x="560" y="400" fontSize={12} fill="white" fontFamily="sans-serif">FFD</text>
        <text x="180" y="390" fontSize={12} fill="white" fontFamily="sans-serif">RFD</text>
      </svg>

      <div className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-2 text-xs font-sans">
        {FEATURES.map((f) => (
          <button
            key={f.key}
            onMouseEnter={() => setActive(f.key)}
            onFocus={() => setActive(f.key)}
            onMouseLeave={() => setActive(null)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(active === f.key ? null : f.key)}
            className={`text-left rounded border px-3 py-2 transition-colors ${
              active === f.key
                ? "border-white/60 bg-white/10"
                : "border-white/15 bg-white/[0.02] hover:border-white/40"
            }`}
          >
            <div className="font-medium text-white/90">{f.label}</div>
            {active === f.key && (
              <div className="mt-1 text-white/75 leading-relaxed">{f.desc}</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
