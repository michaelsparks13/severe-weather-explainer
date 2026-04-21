"use client";

import { useMemo } from "react";
import * as d3 from "d3";
import {
  type SoundingLevel,
  liftParcelPseudoAdiabatic,
  computeCAPE,
  findLFC,
  findEL,
} from "@/lib/skew-t-math";

type SkewTProps = {
  sounding: { station: string; time: string; levels: SoundingLevel[] };
  width?: number;
  height?: number;
};

const SKEW_DEG = 45;

export function SkewTDiagram({ sounding, width = 560, height = 620 }: SkewTProps) {
  const margin = { top: 16, right: 24, bottom: 40, left: 48 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const { parcel, cape, lfc, el, xT, yP, skewX } = useMemo(() => {
    const surface = sounding.levels[0];
    const xT = d3.scaleLinear().domain([-40, 40]).range([0, innerW]);
    const yP = d3.scaleLog().domain([1050, 100]).range([innerH, 0]);

    const skewPx = Math.tan((SKEW_DEG * Math.PI) / 180) * (innerH * 0.5);
    const skewX = (t: number, p: number) =>
      xT(t) + (yP(1000) - yP(p)) * (skewPx / innerH);

    const parcel = liftParcelPseudoAdiabatic({
      surfaceT: surface.t_c,
      surfaceTd: surface.td_c,
      surfaceP: surface.p_hpa,
      environment: sounding.levels,
    });

    return {
      parcel,
      cape: computeCAPE({
        surfaceT: surface.t_c,
        surfaceTd: surface.td_c,
        surfaceP: surface.p_hpa,
        environment: sounding.levels,
      }),
      lfc: findLFC(parcel),
      el: findEL(parcel),
      xT,
      yP,
      skewX,
    };
  }, [sounding, innerW, innerH]);

  const envT = sounding.levels.map(
    (l) => [skewX(l.t_c, l.p_hpa), yP(l.p_hpa)] as [number, number],
  );
  const envTd = sounding.levels.map(
    (l) => [skewX(l.td_c, l.p_hpa), yP(l.p_hpa)] as [number, number],
  );
  const parT = parcel.map(
    (l) => [skewX(l.t_parcel_c, l.p_hpa), yP(l.p_hpa)] as [number, number],
  );
  const line = d3.line<[number, number]>().x((d) => d[0]).y((d) => d[1]);

  // CAPE fill: polygon from env curve up to parcel curve where parcel is warmer
  const capeRegion: [number, number][] = [];
  for (let i = 0; i < parcel.length; i++) {
    if (parcel[i].t_parcel_c > parcel[i].t_env_c) {
      capeRegion.push([skewX(parcel[i].t_env_c, parcel[i].p_hpa), yP(parcel[i].p_hpa)]);
    }
  }
  for (let i = parcel.length - 1; i >= 0; i--) {
    if (parcel[i].t_parcel_c > parcel[i].t_env_c) {
      capeRegion.push([
        skewX(parcel[i].t_parcel_c, parcel[i].p_hpa),
        yP(parcel[i].p_hpa),
      ]);
    }
  }

  return (
    <div className="rounded-xl border border-white/15 bg-white/4 backdrop-blur-md p-6">
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <p className="font-kicker text-white/70">{sounding.station} · {sounding.time}</p>
          <p className="font-serif text-2xl mt-1">Skew-T Log-P</p>
        </div>
        <div className="text-right font-sans text-sm">
          <div className="opacity-70">CAPE</div>
          <div className="text-2xl font-medium tabular-nums">{Math.round(cape)} J/kg</div>
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        <g transform={`translate(${margin.left},${margin.top})`}>
          {[1000, 850, 700, 500, 300, 200, 100].map((p) => (
            <g key={p}>
              <line x1={0} x2={innerW} y1={yP(p)} y2={yP(p)} stroke="rgba(255,255,255,0.1)" />
              <text x={-6} y={yP(p) + 4} fontSize={10} fill="white" opacity={0.7} textAnchor="end">
                {p}
              </text>
            </g>
          ))}
          {[-40, -20, 0, 20, 40].map((t) => {
            const x1 = skewX(t, 1050);
            const x2 = skewX(t, 100);
            return (
              <g key={t}>
                <line x1={x1} x2={x2} y1={innerH} y2={0} stroke="rgba(255,255,255,0.08)" />
                <text
                  x={skewX(t, 1050)}
                  y={innerH + 14}
                  fill="white"
                  opacity={0.7}
                  fontSize={10}
                  textAnchor="middle"
                >
                  {t}
                </text>
              </g>
            );
          })}

          {capeRegion.length > 2 && (
            <path
              d={d3.line()(capeRegion as [number, number][])!}
              fill="rgba(255, 180, 120, 0.25)"
              stroke="none"
            />
          )}

          <path d={line(envT)!} stroke="#ff6464" strokeWidth={2} fill="none" />
          <path d={line(envTd)!} stroke="#64c896" strokeWidth={2} fill="none" />
          <path
            d={line(parT)!}
            stroke="#fff2a8"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            fill="none"
          />

          {lfc && (
            <g>
              <circle cx={skewX(lfc.t_env_c, lfc.p_hpa)} cy={yP(lfc.p_hpa)} r={4} fill="#fff2a8" />
              <text
                x={skewX(lfc.t_env_c, lfc.p_hpa) + 8}
                y={yP(lfc.p_hpa) + 4}
                fontSize={10}
                fill="white"
              >
                LFC
              </text>
            </g>
          )}
          {el && (
            <g>
              <circle cx={skewX(el.t_env_c, el.p_hpa)} cy={yP(el.p_hpa)} r={4} fill="#fff2a8" />
              <text
                x={skewX(el.t_env_c, el.p_hpa) + 8}
                y={yP(el.p_hpa) + 4}
                fontSize={10}
                fill="white"
              >
                EL
              </text>
            </g>
          )}
        </g>
      </svg>

      <p className="mt-3 text-xs font-sans text-white/65 leading-relaxed">
        Red line: environmental temperature. Green line: dewpoint. Yellow dashed: lifted surface parcel. Orange fill: CAPE — the region of positive buoyancy.
      </p>
    </div>
  );
}
