"use client";

import { useState } from "react";
import { wetBulbC } from "@/lib/metrics";

const LETHAL_TW_C = 35;

export function WetBulbWidget() {
  const [tC, setTC] = useState(38);
  const [rh, setRH] = useState(60);
  const tw = wetBulbC(tC, rh);
  const survivable = tw < LETHAL_TW_C;
  const marginC = LETHAL_TW_C - tw;

  return (
    <div className="rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-md p-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Slider label="Air temperature" unit="°C" value={tC} min={20} max={50} step={1} onChange={setTC} />
          <Slider label="Relative humidity" unit="%" value={rh} min={10} max={100} step={1} onChange={setRH} />
        </div>
        <div className="font-sans text-sm">
          <div className="flex justify-between py-2 border-b border-white/10">
            <span className="opacity-70">Wet-bulb temperature</span>
            <span className="tabular-nums font-medium">{tw.toFixed(1)} °C</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/10">
            <span className="opacity-70">Lethal threshold</span>
            <span className="tabular-nums font-medium">{LETHAL_TW_C} °C</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="opacity-70">Margin</span>
            <span className={`tabular-nums font-medium ${survivable ? "text-emerald-300" : "text-red-300"}`}>
              {marginC >= 0 ? `+${marginC.toFixed(1)} °C` : `${marginC.toFixed(1)} °C`}
            </span>
          </div>
          <p className="mt-4 text-xs text-white/70 leading-relaxed">
            At a wet-bulb of 35°C, the body can no longer cool itself through sweat evaporation, even in perfect shade with unlimited water.
          </p>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label, unit, value, min, max, step, onChange,
}: {
  label: string; unit: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void;
}) {
  return (
    <label className="block text-sm font-sans">
      <span className="block mb-1 text-white/80">
        {label} <span className="opacity-60">({value}{unit})</span>
      </span>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#e89663]"
      />
    </label>
  );
}
