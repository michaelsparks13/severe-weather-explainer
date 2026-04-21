# severe-weather-explainer

Interactive atmospheric biographies of severe weather events. Built with Next.js 16, MDX, D3, GSAP, Mapbox. All imagery public domain; every claim source-linked.

**V1 status:** foundation + three interactive concept cards (stability/Skew-T, Clausius-Clapeyron + wet-bulb, parcel lifting). Two flagship storm chapters (2011 Joplin EF5 tornado; 2021 Pacific Northwest heat dome) in production.

## Develop

```bash
npm install
npm run dev
```

## Test

```bash
npm test          # unit + component tests (Vitest)
npm run e2e       # end-to-end (Playwright)
npm run typecheck # tsc --noEmit
npm run build     # production build
```

## Deploy

Vercel auto-deploys `main`. See `docs/superpowers/specs/` for the full design spec and `docs/superpowers/plans/` for the implementation plans.

## Structure

- `app/` — pages (landing, concepts, about, api)
- `components/layout/` — site-wide primitives (AtmosphericFrame, Kicker, SourceCite)
- `components/storm-lifecycle/` — scroll-driven storm chapter building blocks
- `components/diagrams/` — interactive D3 diagrams (SkewT, ClausiusClapeyron, ParcelLifter)
- `components/concepts/` — concept card scaffolding
- `content/citations.json` — source-of-truth citations
- `content/soundings/` — archived RAOB JSON for case-study widgets
- `lib/` — pure TS (metrics, palettes, citations, skew-t math)
