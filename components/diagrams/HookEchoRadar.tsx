"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Frame = { time: string; file: string };
type Manifest = { frames: Frame[] };

type HookEchoRadarProps = {
  manifest: Manifest;
  basePath: string;
  intervalMs?: number;
};

export function HookEchoRadar({ manifest, basePath, intervalMs = 600 }: HookEchoRadarProps) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || manifest.frames.length === 0) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % manifest.frames.length);
    }, intervalMs);
    return () => clearInterval(t);
  }, [playing, manifest.frames.length, intervalMs]);

  if (manifest.frames.length === 0) {
    return (
      <div className="rounded-xl border border-white/15 bg-white/4 backdrop-blur-md p-6 text-center text-white/70 font-sans text-sm">
        Radar archive unavailable. The ETL step to fetch NEXRAD composites returned no frames.
      </div>
    );
  }

  const frame = manifest.frames[idx];
  const time = new Date(frame.time).toISOString().slice(11, 16) + " UTC";

  return (
    <div className="rounded-xl border border-white/15 bg-white/4 backdrop-blur-md p-6">
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <p className="font-kicker text-white/70">NEXRAD reflectivity · 22 May 2011</p>
          <p className="font-serif text-xl mt-1 tabular-nums">{time}</p>
        </div>
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
          className="bg-white/15 hover:bg-white/25 border border-white/20 rounded px-4 py-1.5 text-sm font-sans"
        >
          {playing ? "❚❚ Pause" : "▶ Play"}
        </button>
      </div>

      <div className="relative w-full aspect-video bg-black/40 rounded overflow-hidden">
        <Image
          key={frame.file}
          src={`${basePath}/${frame.file}`}
          alt={`Radar: NEXRAD composite reflectivity at ${time}`}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          style={{ objectFit: "contain" }}
          priority
        />
      </div>

      <input
        aria-label="Radar frame"
        type="range"
        min={0}
        max={manifest.frames.length - 1}
        value={idx}
        onChange={(e) => {
          setIdx(Number(e.target.value));
          setPlaying(false);
        }}
        className="w-full mt-4 accent-[#ff6464]"
      />
      <div className="flex justify-between mt-2 text-xs font-sans text-white/60 tabular-nums">
        <span>{new Date(manifest.frames[0].time).toISOString().slice(11, 16)}Z</span>
        <span>{new Date(manifest.frames[manifest.frames.length - 1].time).toISOString().slice(11, 16)}Z</span>
      </div>
    </div>
  );
}
