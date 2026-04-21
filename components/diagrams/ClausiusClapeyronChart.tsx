"use client";

import { useMemo, useState } from "react";
import * as d3 from "d3";
import { saturationVaporPressureHPa } from "@/lib/metrics";

const W = 600;
const H = 320;
const M = { top: 20, right: 24, bottom: 42, left: 52 };

export function ClausiusClapeyronChart() {
  const [tC, setTC] = useState(20);

  const { path, x, y, es, pctPerC } = useMemo(() => {
    const tMin = -10;
    const tMax = 45;
    const xs = d3.scaleLinear().domain([tMin, tMax]).range([M.left, W - M.right]);
    const ys = d3.scaleLinear().domain([0, 100]).range([H - M.bottom, M.top]);
    const samples = d3.range(tMin, tMax + 0.5, 0.5);
    const line = d3
      .line<number>()
      .x((d) => xs(d))
      .y((d) => ys(saturationVaporPressureHPa(d)));
    const pathD = line(samples) ?? "";

    const esNow = saturationVaporPressureHPa(tC);
    const esUp = saturationVaporPressureHPa(tC + 1);
    const pct = ((esUp - esNow) / esNow) * 100;

    return { path: pathD, x: xs, y: ys, es: esNow, pctPerC: pct };
  }, [tC]);

  return (
    <div className="rounded-xl border border-white/15 bg-white/4 backdrop-blur-md p-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="cc-chart-title"
        className="w-full h-auto"
      >
        <title id="cc-chart-title">Saturation vapor pressure curve (Clausius-Clapeyron)</title>
        {[0, 20, 40, 60, 80, 100].map((v) => (
          <g key={v}>
            <line
              x1={M.left}
              x2={W - M.right}
              y1={y(v)}
              y2={y(v)}
              stroke="rgba(255,255,255,0.08)"
            />
            <text x={M.left - 8} y={y(v) + 4} fill="white" opacity={0.6} fontSize="10" textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {[-10, 0, 10, 20, 30, 40].map((v) => (
          <g key={v}>
            <line
              x1={x(v)}
              x2={x(v)}
              y1={M.top}
              y2={H - M.bottom}
              stroke="rgba(255,255,255,0.06)"
            />
            <text x={x(v)} y={H - M.bottom + 14} fill="white" opacity={0.6} fontSize="10" textAnchor="middle">
              {v}°
            </text>
          </g>
        ))}

        <text x={W / 2} y={H - 8} fill="white" opacity={0.8} fontSize="11" textAnchor="middle">
          Temperature (°C)
        </text>
        <text
          x={14}
          y={H / 2}
          fill="white"
          opacity={0.8}
          fontSize="11"
          textAnchor="middle"
          transform={`rotate(-90 14 ${H / 2})`}
        >
          Saturation vapor pressure (hPa)
        </text>

        <path d={path} stroke="#ffb48a" strokeWidth={2} fill="none" />

        <line
          x1={x(tC)}
          x2={x(tC)}
          y1={M.top}
          y2={H - M.bottom}
          stroke="#fff2a8"
          strokeDasharray="4 3"
          opacity={0.7}
        />
        <circle cx={x(tC)} cy={y(es)} r={6} fill="#fff2a8" stroke="#fff" strokeWidth={1.5} />
      </svg>

      <div className="mt-5 grid md:grid-cols-[1fr_auto] gap-4 items-end">
        <label className="block text-sm font-sans">
          <span className="block mb-1 text-white/80">
            Temperature <span className="opacity-60">({tC}°C)</span>
          </span>
          <input
            aria-label="Temperature"
            type="range"
            min={-10}
            max={45}
            step={1}
            value={tC}
            onChange={(e) => setTC(Number(e.target.value))}
            className="w-full accent-[#e89663]"
          />
        </label>
        <div className="font-sans text-sm text-right">
          <div data-testid="es-readout">
            <span className="opacity-70">e_s = </span>
            <span className="tabular-nums font-medium">{es.toFixed(2)} hPa</span>
          </div>
          <div>
            <span className="opacity-70">Δ per +1°C = </span>
            <span className="tabular-nums font-medium">{pctPerC.toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
