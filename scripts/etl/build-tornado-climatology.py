"""Fetch SPC tornado reports and emit a GeoJSON point layer for the climatology map.

Source: NOAA SPC Severe Weather Database.
Output: public/data/joplin/tornado-climatology.geojson
Filters: F2+ (EF2+) tornadoes only.
"""
import io
import json
import sys
from pathlib import Path

import pandas as pd
import requests

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "public" / "data" / "joplin" / "tornado-climatology.geojson"

SPC_CSV = "https://www.spc.noaa.gov/wcm/data/1950-2023_actual_tornadoes.csv"


def main() -> int:
    OUT.parent.mkdir(parents=True, exist_ok=True)

    try:
        r = requests.get(SPC_CSV, timeout=60)
        r.raise_for_status()
        df = pd.read_csv(io.StringIO(r.text))
    except Exception as e:
        print(f"SPC CSV fetch failed: {e}", file=sys.stderr)
        OUT.write_text(json.dumps({"type": "FeatureCollection", "features": []}, indent=2))
        return 0

    print(f"SPC CSV columns: {list(df.columns)[:20]}", file=sys.stderr)

    def col(name: str) -> str:
        for c in df.columns:
            if c.lower() == name.lower():
                return c
        raise KeyError(name)

    mag_col = col("mag")
    lat_col = col("slat")
    lon_col = col("slon")
    mo_col = col("mo")
    yr_col = col("yr")

    strong = df[
        (df[mag_col] >= 2)
        & (df[lat_col].between(24, 50))
        & (df[lon_col].between(-125, -66))
    ]

    features = []
    for _, row in strong.iterrows():
        features.append(
            {
                "type": "Feature",
                "properties": {
                    "year": int(row[yr_col]),
                    "month": int(row[mo_col]),
                    "mag": int(row[mag_col]),
                },
                "geometry": {
                    "type": "Point",
                    "coordinates": [float(row[lon_col]), float(row[lat_col])],
                },
            }
        )

    out = {
        "type": "FeatureCollection",
        "metadata": {
            "source": "NOAA SPC tornado database — F2+/EF2+ points, 1950-present",
            "count": len(features),
            "url": SPC_CSV,
        },
        "features": features,
    }
    OUT.write_text(json.dumps(out))
    print(f"wrote {OUT} with {len(features)} features", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
