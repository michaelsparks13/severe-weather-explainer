"use client";

import { useState, useMemo } from "react";
import {
  dalrParcelTemp,
  malrParcelTemp,
  lclHeightM,
  dewpointFromTempRH,
} from "@/lib/metrics";

export function ParcelLifter() {
  const [surfaceT, setSurfaceT] = useState(25);
  const [surfaceRH, setSurfaceRH] = useState(60);
  const [altitudeM, setAltitudeM] = useState(500);

  const dewpoint = useMemo(() => dewpointFromTempRH(surfaceT, surfaceRH), [surfaceT, surfaceRH]);
  const lclM = useMemo(() => lclHeightM(surfaceT, dewpoint), [surfaceT, dewpoint]);

  const altitudeKm = altitudeM / 1000;
  const lclKm = lclM / 1000;

  const parcelT = useMemo(() => {
    if (altitudeKm <= lclKm) return dalrParcelTemp(surfaceT, altitudeKm);
    const tAtLcl = dalrParcelTemp(surfaceT, lclKm);
    return malrParcelTemp(tAtLcl, altitudeKm - lclKm);
  }, [surfaceT, altitudeKm, lclKm]);

  const isSaturated = altitudeM >= lclM;

  return (
    <div className="rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-md p-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <ControlSlider
            label="Surface temperature"
            unit="°C"
            value={surfaceT}
            min={-10}
            max={45}
            step={1}
            onChange={setSurfaceT}
          />
          <ControlSlider
            label="Relative humidity"
            unit="%"
            value={surfaceRH}
            min={10}
            max={100}
            step={1}
            onChange={setSurfaceRH}
          />
          <ControlSlider
            label="Parcel altitude"
            unit="m"
            value={altitudeM}
            min={0}
            max={8000}
            step={50}
            onChange={setAltitudeM}
          />
        </div>
        <div className="font-sans text-sm space-y-2">
          <Readout label="Surface dewpoint" value={`${dewpoint.toFixed(1)} °C`} />
          <Readout label="LCL height" value={`${Math.round(lclM).toLocaleString()} m`} />
          <Readout
            label="Parcel altitude"
            value={`${altitudeM.toLocaleString()} m`}
            testId="parcel-altitude-readout"
          />
          <Readout
            label={`Parcel temperature${isSaturated ? " (saturated)" : " (unsaturated)"}`}
            value={`${parcelT.toFixed(1)} °C`}
          />
          <Readout
            label="Lapse regime"
            value={isSaturated ? "Moist adiabatic" : "Dry adiabatic"}
          />
        </div>
      </div>

      <svg viewBox="0 0 400 300" className="mt-6 w-full h-auto">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a2540" />
            <stop offset="100%" stopColor="#e89663" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#sky)" rx="8" />
        <rect
          x="0"
          y={300 - (lclKm / 8) * 300}
          width="400"
          height={4}
          fill="white"
          opacity="0.3"
        />
        <text x="10" y={300 - (lclKm / 8) * 300 - 6} fill="white" fontSize="10" opacity="0.75">
          LCL {Math.round(lclM)} m
        </text>
        <circle
          cx="200"
          cy={300 - (altitudeKm / 8) * 300}
          r="10"
          fill="#fff2a8"
          stroke="white"
          strokeWidth="1.5"
        />
        <text x="215" y={300 - (altitudeKm / 8) * 300 + 4} fill="white" fontSize="10">
          {parcelT.toFixed(1)} °C
        </text>
      </svg>
    </div>
  );
}

function ControlSlider({
  label,
  unit,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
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

function Readout({ label, value, testId }: { label: string; value: string; testId?: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-white/10 py-2">
      <span className="text-white/70">{label}</span>
      <span className="tabular-nums font-medium" data-testid={testId}>
        {value}
      </span>
    </div>
  );
}
