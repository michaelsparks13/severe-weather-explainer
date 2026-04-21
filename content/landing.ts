export type LandingStormSummary = {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  dek: string;
  href: string | null;
  gradient: string;
  available: boolean;
};

export const V1_STORMS: LandingStormSummary[] = [
  {
    id: "joplin",
    slug: "joplin-2011",
    eyebrow: "22 May 2011 · Joplin, MO",
    title: "Supercell Genesis",
    dek: "The day a rotating thunderstorm became an EF5 tornado and tore a 22-mile seam through the city.",
    href: "/storms/joplin-2011",
    gradient: "linear-gradient(160deg, #c8cb8a 0%, #4a3f6b 40%, #0b0e14 100%)",
    available: false,
  },
  {
    id: "heat-dome",
    slug: "heat-dome-2021",
    eyebrow: "25 Jun – 1 Jul 2021 · Pacific Northwest",
    title: "The Sky That Cooked the Coast",
    dek: "A dome of high pressure pinned over British Columbia. Temperatures five standard deviations past anything recorded before. A town lost to fire within 48 hours.",
    href: "/storms/heat-dome-2021",
    gradient: "linear-gradient(160deg, #f2d4b8 0%, #a04240 55%, #3c1c2a 100%)",
    available: false,
  },
];

export const COMING_SOON = [
  { id: "sandy", title: "Hurricane Sandy", eyebrow: "Oct 2012" },
  { id: "derecho", title: "Ohio Valley Derecho", eyebrow: "Jun 2012" },
  { id: "juno", title: "Blizzard Juno", eyebrow: "Jan 2015" },
  { id: "oroville", title: "Oroville Atmospheric River", eyebrow: "Feb 2017" },
  { id: "ice-1998", title: "The 1998 Ice Storm", eyebrow: "Jan 1998" },
];

export const CONCEPT_CARDS = [
  {
    slug: "stability",
    title: "Stability & CAPE",
    dek: "Why some days erupt into supercells and others don't. Read a Skew-T.",
  },
  {
    slug: "clausius-clapeyron",
    title: "Clausius-Clapeyron",
    dek: "The equation that links a warming atmosphere to more extreme precipitation and deadlier heat.",
  },
  {
    slug: "parcel-lifting",
    title: "Lifting Air Parcels",
    dek: "Drag an air parcel up or down and watch its temperature change — the engine behind every storm.",
  },
];
