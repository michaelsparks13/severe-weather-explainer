"""Joplin 2011-05-22 radar composites from IEM archive PNGs.

Time window: 2011-05-22 20:30 UTC through 22:45 UTC.
Output: public/data/joplin/radar/{HHMMZ}.png and manifest.json
"""
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

REPO = Path(__file__).resolve().parents[2]
OUT_DIR = REPO / "public" / "data" / "joplin" / "radar"
MANIFEST = OUT_DIR / "manifest.json"

BASE = "https://mesonet.agron.iastate.edu/archive/data/2011/05/22/GIS/uscomp"

START = datetime(2011, 5, 22, 20, 30, tzinfo=timezone.utc)
END = datetime(2011, 5, 22, 22, 45, tzinfo=timezone.utc)
STEP = timedelta(minutes=15)


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    ts = START
    frames = []
    while ts <= END:
        name = ts.strftime("%H%MZ")
        url = f"{BASE}/n0q_{ts.strftime('%Y%m%d%H%M')}.png"
        out = OUT_DIR / f"{name}.png"

        if out.exists():
            frames.append({"time": ts.isoformat(), "file": out.name})
            ts += STEP
            continue

        try:
            r = requests.get(url, timeout=30)
            if r.ok and r.headers.get("Content-Type", "").startswith("image"):
                out.write_bytes(r.content)
                frames.append({"time": ts.isoformat(), "file": out.name})
                print(f"wrote {out}")
            else:
                print(f"skip {url} (status {r.status_code})", file=sys.stderr)
        except Exception as e:
            print(f"fail {url}: {e}", file=sys.stderr)
        ts += STEP

    if not frames:
        print(
            f"No radar frames retrieved. Manually place images at {OUT_DIR}/<HHMM>Z.png "
            f"and update manifest.json.",
            file=sys.stderr,
        )
        MANIFEST.write_text(json.dumps({"frames": []}, indent=2))
        return 0

    MANIFEST.write_text(json.dumps({"frames": frames}, indent=2))
    print(f"wrote manifest with {len(frames)} frames")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
