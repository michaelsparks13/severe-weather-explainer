"""Fetch the NWS Joplin 2011-05-22 EF5 damage path polygons and emit a GeoJSON FeatureCollection.

Source: NWS Springfield, MO tornado damage survey.
Output: public/data/joplin/damage-path.geojson
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "public" / "data" / "joplin" / "damage-path.geojson"

SOURCE_URLS = [
    "https://www.weather.gov/source/crh/2011-05-22-joplin-damage.geojson",
]


def main() -> int:
    import requests
    OUT.parent.mkdir(parents=True, exist_ok=True)

    last_err = None
    for url in SOURCE_URLS:
        try:
            r = requests.get(url, timeout=20)
            if r.ok and r.headers.get("Content-Type", "").startswith(("application/json", "application/geo")):
                data = r.json()
                if data.get("type") == "FeatureCollection" and data.get("features"):
                    OUT.write_text(json.dumps(data, indent=2))
                    print(f"wrote {OUT} with {len(data['features'])} features")
                    return 0
        except Exception as e:
            last_err = e
            continue

    fallback = {
        "type": "FeatureCollection",
        "metadata": {
            "source": "hand-traced fallback — approximate EF3+ spine from published NWS damage survey maps",
            "refresh": "re-run build-joplin-damage-path.py once an authoritative URL is available",
        },
        "features": [
            {
                "type": "Feature",
                "properties": {"ef": 5, "label": "EF5 core — 22nd & Maiden Lane → St. John's Hospital"},
                "geometry": {
                    "type": "LineString",
                    "coordinates": [
                        [-94.547, 37.062],
                        [-94.527, 37.064],
                        [-94.510, 37.068],
                        [-94.494, 37.072],
                        [-94.477, 37.076],
                    ],
                },
            },
            {
                "type": "Feature",
                "properties": {"ef": 4, "label": "EF4 — eastern Joplin"},
                "geometry": {
                    "type": "LineString",
                    "coordinates": [
                        [-94.477, 37.076],
                        [-94.455, 37.080],
                        [-94.434, 37.084],
                    ],
                },
            },
            {
                "type": "Feature",
                "properties": {"ef": 3, "label": "EF3 — eastern outskirts"},
                "geometry": {
                    "type": "LineString",
                    "coordinates": [
                        [-94.434, 37.084],
                        [-94.410, 37.087],
                        [-94.385, 37.090],
                    ],
                },
            },
        ],
    }
    OUT.write_text(json.dumps(fallback, indent=2))
    print(f"wrote {OUT} with {len(fallback['features'])} fallback features (last error: {last_err})", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
