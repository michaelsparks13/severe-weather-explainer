"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const DARK_STYLE = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

export function TornadoClimatologyMap() {
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [month, setMonth] = useState(0);

  useEffect(() => {
    if (!container.current) return;

    const map = new maplibregl.Map({
      container: container.current,
      style: DARK_STYLE,
      center: [-96, 39],
      zoom: 3.4,
      attributionControl: { compact: true },
    });
    mapRef.current = map;

    map.on("load", async () => {
      const data = await fetch("/data/joplin/tornado-climatology.geojson").then((r) => r.json());
      map.addSource("tornadoes", { type: "geojson", data });
      map.addLayer({
        id: "tornado-heat",
        type: "heatmap",
        source: "tornadoes",
        paint: {
          "heatmap-weight": ["interpolate", ["linear"], ["get", "mag"], 2, 0.6, 5, 1],
          "heatmap-intensity": 1.1,
          "heatmap-radius": 18,
          "heatmap-opacity": 0.8,
          "heatmap-color": [
            "interpolate",
            ["linear"],
            ["heatmap-density"],
            0, "rgba(0,0,0,0)",
            0.2, "#1a2540",
            0.4, "#4a3f6b",
            0.6, "#c94a4a",
            0.85, "#ff7f0e",
            1.0, "#fff2a8",
          ],
        },
      });
    });

    return () => map.remove();
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded?.()) return;
    if (!map.getLayer("tornado-heat")) return;
    if (month === 0) {
      map.setFilter("tornado-heat", null);
    } else {
      map.setFilter("tornado-heat", ["==", ["get", "month"], month]);
    }
  }, [month]);

  return (
    <div className="rounded-xl overflow-hidden border border-white/15">
      <div ref={container} data-tornado-climatology-map className="h-[480px] w-full" />
      <div className="px-4 py-3 bg-black/40 text-xs font-sans text-white/80 flex items-center gap-4">
        <label className="flex items-center gap-2">
          <span className="text-white/70">Month</span>
          <select
            aria-label="Month"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="bg-white/10 border border-white/20 rounded px-2 py-1 text-sm"
          >
            <option value={0}>All</option>
            {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m, i) => (
              <option key={m} value={i + 1}>{m}</option>
            ))}
          </select>
        </label>
        <span className="opacity-60 ml-auto">F2+/EF2+ tornadoes, 1950-present · SPC Severe Weather Database</span>
      </div>
    </div>
  );
}
