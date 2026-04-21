"""Joplin synoptic map — manually-curated public-domain imagery.

Does not fetch. Validates that expected assets exist at public/media/joplin/
and writes a provenance JSON.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
MEDIA = REPO / "public" / "media" / "joplin"
OUT = REPO / "public" / "media" / "joplin" / "synoptic-manifest.json"

EXPECTED = {
    "synoptic-500mb-2011-05-22-12z.png": {
        "description": "500mb height analysis, 12Z 22 May 2011",
        "source": "NCEP NCAR Reanalysis — https://psl.noaa.gov/data/gridded/data.ncep.reanalysis.html",
        "license": "public domain (US government work)",
    },
    "surface-analysis-2011-05-22-18z.png": {
        "description": "Surface analysis with fronts, 18Z 22 May 2011",
        "source": "NOAA/NWS WPC Surface Analysis Archive — https://www.wpc.ncep.noaa.gov/archives/",
        "license": "public domain (US government work)",
    },
    "jet-stream-2011-05-22-12z.png": {
        "description": "250 hPa winds / jet stream position, 12Z 22 May 2011",
        "source": "NCEP NCAR Reanalysis",
        "license": "public domain (US government work)",
    },
}


def main() -> int:
    MEDIA.mkdir(parents=True, exist_ok=True)
    missing = [name for name in EXPECTED if not (MEDIA / name).exists()]
    if missing:
        print("The following synoptic images must be placed in public/media/joplin/:", file=sys.stderr)
        for m in missing:
            print(f"  MISSING: {m} — {EXPECTED[m]['description']}", file=sys.stderr)
    OUT.write_text(json.dumps({"expected": EXPECTED, "missing": missing}, indent=2))
    print(f"manifest written to {OUT} (missing={len(missing)})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
