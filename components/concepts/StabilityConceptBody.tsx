"use client";

import { useState } from "react";
import { SkewTDiagram } from "@/components/diagrams/SkewTDiagram";
import type { SoundingLevel } from "@/lib/skew-t-math";
import joplin from "@/content/soundings/ksgf-2011-05-22-12z.json";

type Sounding = { station: string; time: string; levels: SoundingLevel[] };

export function StabilityConceptBody() {
  const [active, setActive] = useState<Sounding>(joplin as Sounding);
  const [station, setStation] = useState("OUN");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function tryStation() {
    setLoading(true);
    setErr(null);
    const now = new Date();
    const utcHour = now.getUTCHours();
    const targetHour = utcHour >= 12 ? "12:00:00Z" : "00:00:00Z";
    const today = now.toISOString().slice(0, 10);
    const ts = `${today}T${targetHour}`;
    try {
      const res = await fetch(`/api/sounding?station=${station}&ts=${ts}`);
      if (!res.ok)
        throw new Error((await res.json()).error ?? `HTTP ${res.status}`);
      const data = (await res.json()) as Sounding;
      setActive(data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "fetch failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <SkewTDiagram sounding={active} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          tryStation();
        }}
        className="flex items-end gap-3 flex-wrap font-sans"
      >
        <label className="flex flex-col text-sm">
          <span className="text-white/70 mb-1">Try a station (3–5 char ID)</span>
          <input
            value={station}
            onChange={(e) => setStation(e.target.value.toUpperCase())}
            className="bg-white/10 border border-white/20 rounded px-3 py-1.5 text-sm w-28"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="bg-white/15 hover:bg-white/25 border border-white/20 rounded px-4 py-1.5 text-sm disabled:opacity-50"
        >
          {loading ? "Loading…" : "Fetch sounding"}
        </button>
        <button
          type="button"
          onClick={() => setActive(joplin as Sounding)}
          className="text-sm text-white/60 hover:text-white underline"
        >
          Reset to Joplin
        </button>
        {err && <span className="text-red-300 text-sm">⚠ {err}</span>}
      </form>
      <p className="font-sans text-xs text-white/55 leading-relaxed max-w-xl">
        Fetched live from the Iowa Environmental Mesonet RAOB archive. Try OUN, DDC, TOP, AMA, BMX, BIS — or any RAOB station ID. The most recent 00Z or 12Z sounding is returned.
      </p>
    </div>
  );
}
