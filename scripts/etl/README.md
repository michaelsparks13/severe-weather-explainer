# ETL Pipeline

One-time offline data processing. All outputs committed to `public/data/` and `public/media/`; nothing runs at build time.

## Setup

```bash
cd scripts/etl
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Scripts

Each script is self-documenting. Scripts print what they write and where.

## Re-running

ETL outputs are deterministic given the same source data. To re-run a single script, delete its outputs and execute.
