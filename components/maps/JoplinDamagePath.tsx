"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const DARK_STYLE = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

const EF_COLORS: Record<number, string> = {
  5: "#8b0000",
  4: "#d62728",
  3: "#ff7f0e",
  2: "#ffbb78",
  1: "#ffd700",
  0: "#fff2a8",
};

export function JoplinDamagePath() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;

    const map = new maplibregl.Map({
      container: container.current,
      style: DARK_STYLE,
      center: [-94.48, 37.07],
      zoom: 11,
      attributionControl: { compact: true },
    });

    map.on("load", async () => {
      const data = await fetch("/data/joplin/damage-path.geojson").then((r) => r.json());
      map.addSource("damage", { type: "geojson", data });
      map.addLayer({
        id: "damage-lines",
        type: "line",
        source: "damage",
        paint: {
          "line-color": [
            "match",
            ["get", "ef"],
            5, EF_COLORS[5],
            4, EF_COLORS[4],
            3, EF_COLORS[3],
            2, EF_COLORS[2],
            1, EF_COLORS[1],
            EF_COLORS[0],
          ],
          "line-width": ["interpolate", ["linear"], ["get", "ef"], 0, 2, 5, 8],
          "line-opacity": 0.9,
        },
      });

      map.fitBounds([[-94.57, 37.05], [-94.38, 37.09]], { padding: 48, duration: 0 });
    });

    return () => map.remove();
  }, []);

  return (
    <div className="rounded-xl overflow-hidden border border-white/15">
      <div ref={container} data-joplin-damage-map className="h-[420px] w-full" />
      <div className="px-4 py-3 bg-black/40 text-xs font-sans text-white/70 flex gap-4 flex-wrap">
        <span className="inline-flex items-center gap-2"><span style={{ background: EF_COLORS[5] }} className="w-3 h-3 rounded-full" />EF5</span>
        <span className="inline-flex items-center gap-2"><span style={{ background: EF_COLORS[4] }} className="w-3 h-3 rounded-full" />EF4</span>
        <span className="inline-flex items-center gap-2"><span style={{ background: EF_COLORS[3] }} className="w-3 h-3 rounded-full" />EF3</span>
        <span className="inline-flex items-center gap-2"><span style={{ background: EF_COLORS[2] }} className="w-3 h-3 rounded-full" />EF2</span>
        <span className="opacity-60 ml-auto">Source: NWS Springfield damage survey</span>
      </div>
    </div>
  );
}
