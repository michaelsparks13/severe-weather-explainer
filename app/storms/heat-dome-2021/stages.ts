export type CameraState = { x: number; y: number; scale: number };
export type DomeState = {
  x: number;
  y: number;
  rx: number;
  ry: number;
  intensity: number;
  shimmer: number;
  pulse?: boolean;
};

export type HeroCard = {
  type: "hero";
  image: string;
  title: string;
  subtitle: string;
};
export type TitleCard = {
  type: "title";
  chapter: string;
  kicker: string;
  date: string;
  title: string;
  dek: string;
};
export type BodyCard = { type: "body"; text: string };
export type TermCard = { type: "term"; word: string; def: string };
export type StatsCard = {
  type: "stats";
  items: { label: string; value: string; note?: string }[];
};
export type ImageCard = { type: "image"; src: string; caption: string };
export type CrossSectionCard = { type: "cross-section" };

export type Card =
  | HeroCard
  | TitleCard
  | BodyCard
  | TermCard
  | StatsCard
  | ImageCard
  | CrossSectionCard;

export type Stage = {
  id: string;
  camera: CameraState;
  dome: DomeState;
  cards: Card[];
};

export const STAGES: Stage[] = [
  {
    id: "hero",
    camera: { x: 900, y: 900, scale: 1.0 },
    dome: { x: 400, y: 700, rx: 380, ry: 300, intensity: 0.15, shimmer: 0.15 },
    cards: [
      {
        type: "hero",
        image: "/media/heat-dome/hero-clouds.svg",
        title: "The Dome",
        subtitle: "The science behind a week of unprecedented…",
      },
    ],
  },
  {
    id: "ridge",
    camera: { x: 760, y: 340, scale: 1.3 },
    dome: { x: 560, y: 300, rx: 528, ry: 432, intensity: 0.42, shimmer: 0.3, pulse: false },
    cards: [
      {
        type: "title",
        chapter: "01",
        kicker: "Formation",
        date: "June 23 – 24, 2021",
        title: "A Ridge Builds Offshore",
        dek: "An unusually strong upper-level ridge amplifies over the northeast Pacific.",
      },
      {
        type: "body",
        text: "In late June, a broad area of high pressure strengthened several hundred miles west of Vancouver Island. Upper-level winds at around 18,000 feet — the 500-millibar level meteorologists watch — began arching sharply northward.",
      },
      {
        type: "body",
        text: "This is the first move in a pattern called an omega block: the jet stream traces the shape of the Greek letter Ω. Air piles up beneath the ridge, warming as it sinks toward the surface.",
      },
      {
        type: "term",
        word: "500 mb geopotential height",
        def: "The altitude at which atmospheric pressure drops to 500 millibars — roughly the middle of the atmosphere. Higher values mean a taller, warmer column of air below.",
      },
      {
        type: "stats",
        items: [
          { label: "500 mb height", value: "594 dam", note: "~2σ above normal" },
          { label: "Location", value: "48°N, 135°W" },
        ],
      },
    ],
  },
  {
    id: "omega",
    camera: { x: 927, y: 665, scale: 1.4 },
    dome: { x: 927, y: 665, rx: 560, ry: 440, intensity: 0.7, shimmer: 0.6, pulse: false },
    cards: [
      {
        type: "title",
        chapter: "02",
        kicker: "Amplification",
        date: "June 25 – 26, 2021",
        title: "The Omega Block Locks In",
        dek: "The jet stream warps into a massive, stationary Ω. The dome can no longer move.",
      },
      {
        type: "body",
        text: "By June 25, the ridge had amplified into a full omega block: two low-pressure troughs flanking one enormous high. Locked in place, the pattern stopped the normal west-to-east march of weather systems.",
      },
      {
        type: "body",
        text: "Inside the dome, air subsided — sinking from high altitudes toward the ground. As it fell, it compressed and heated through a process called adiabatic warming: roughly 5.4°F for every 1,000 feet of descent.",
      },
      {
        type: "term",
        word: "Omega block",
        def: "A jet-stream pattern where a high-pressure ridge is flanked by two troughs, forming the shape of Ω. It stalls weather systems for days.",
      },
      {
        type: "stats",
        items: [
          { label: "500 mb height", value: "597 dam", note: "All-time record" },
          { label: "Ridge axis", value: "130°W" },
        ],
      },
    ],
  },
  {
    id: "peak",
    camera: { x: 927, y: 665, scale: 1.75 },
    dome: { x: 927, y: 665, rx: 500, ry: 400, intensity: 0.95, shimmer: 1.0, pulse: true },
    cards: [
      {
        type: "title",
        chapter: "03",
        kicker: "Crisis",
        date: "June 27 – 28, 2021",
        title: "Peak Over Portland & Seattle",
        dek: "Portland hits 116°F. Seattle hits 108°F. Infrastructure designed for the marine Northwest fails.",
      },
      {
        type: "image",
        src: "/media/heat-dome/peak-city.svg",
        caption:
          "Portland, Oregon — June 28, 2021. Streetcar cables melted; the system was suspended for the first time in its history.",
      },
      {
        type: "body",
        text: "The dome's core drifted over the I-5 corridor. On June 28, Portland recorded 116°F — shattering its all-time record by 9°F. Seattle peaked at 108°F. Power cables melted. Roads buckled. Tens of thousands of buildings had no air conditioning.",
      },
      {
        type: "body",
        text: "Downslope winds off the Cascades added insult: as air flowed east-to-west over the mountains and sank into the Willamette and Puget lowlands, it compressed further. This is the same mechanism behind Santa Ana and Chinook winds.",
      },
      {
        type: "term",
        word: "Adiabatic warming",
        def: "Heating that occurs when air is compressed — as when it sinks. No heat is added; the energy comes from the compression itself.",
      },
      {
        type: "stats",
        items: [
          { label: "Portland, OR", value: "116°F / 46.7°C", note: "All-time record" },
          { label: "Seattle, WA", value: "108°F / 42.2°C", note: "All-time record" },
          { label: "Salem, OR", value: "117°F / 47.2°C" },
        ],
      },
    ],
  },
  {
    id: "lytton",
    camera: { x: 1060, y: 340, scale: 1.9 },
    dome: { x: 1050, y: 300, rx: 440, ry: 340, intensity: 1.0, shimmer: 1.0, pulse: true },
    cards: [
      {
        type: "title",
        chapter: "04",
        kicker: "Climax",
        date: "June 29 – 30, 2021",
        title: "Lytton Burns",
        dek: "A small town in British Columbia breaks Canada’s all-time heat record three days running. On the fourth, it is destroyed by fire.",
      },
      {
        type: "body",
        text: "As the dome drifted northeast up the Fraser Canyon, Lytton, B.C. — population 250 — recorded 121.3°F (49.6°C) on June 29. It was hotter than any temperature ever measured in Las Vegas. Hotter than most days in Death Valley.",
      },
      {
        type: "image",
        src: "/media/heat-dome/lytton-fire.svg",
        caption:
          "Lytton, B.C., July 1, 2021 — 90% of the town was destroyed by wildfire the day after it set Canada’s all-time heat record.",
      },
      {
        type: "body",
        text: "The following afternoon, June 30, a wildfire ignited along the rail line south of town. Pushed by winds that had built up along the dome's edge, it swept through Lytton in under 20 minutes. Ninety percent of the town was destroyed.",
      },
      {
        type: "stats",
        items: [
          { label: "Lytton, BC", value: "121.3°F / 49.6°C", note: "All-time Canadian record" },
          { label: "Previous record", value: "113°F / 45.0°C", note: "Beaten by 8.3°F" },
        ],
      },
    ],
  },
  {
    id: "inland",
    camera: { x: 1500, y: 750, scale: 1.5 },
    dome: { x: 1500, y: 680, rx: 520, ry: 400, intensity: 0.65, shimmer: 0.55 },
    cards: [
      {
        type: "title",
        chapter: "05",
        kicker: "Dissipation",
        date: "July 1 – 2, 2021",
        title: "Inland Collapse",
        dek: "The dome weakens and drifts east, frying the interior one last time before the jet stream reasserts itself.",
      },
      {
        type: "body",
        text: "As the upstream trough deepened over the Gulf of Alaska, it began to erode the ridge. The dome shifted east, spreading extreme heat over the Columbia Plateau, Idaho, and western Montana — briefly pushing temperatures near 110°F in places that had already endured days of record heat.",
      },
      {
        type: "body",
        text: "But now the block was breaking. Cooler marine air began pushing inland behind the dome. The atmosphere, finally, started to move again.",
      },
      {
        type: "stats",
        items: [
          { label: "Spokane, WA", value: "109°F" },
          { label: "Boise, ID", value: "104°F" },
        ],
      },
    ],
  },
  {
    id: "aftermath",
    camera: { x: 1100, y: 900, scale: 1.0 },
    dome: { x: 1400, y: 900, rx: 600, ry: 460, intensity: 0.22, shimmer: 0.15 },
    cards: [
      {
        type: "title",
        chapter: "06",
        kicker: "Reckoning",
        date: "July 2021 onward",
        title: "Aftermath",
        dek: "1,400+ deaths. A billion sea creatures killed on the shoreline. And a question: how rare was this, really?",
      },
      {
        type: "image",
        src: "/media/heat-dome/aftermath-shore.svg",
        caption:
          "Intertidal die-off along the Salish Sea — mussel beds cooked in place during low tide.",
      },
      {
        type: "body",
        text: "The heat dome killed at least 619 people in Oregon and Washington and an estimated 619 more in British Columbia — mostly older adults living alone, in buildings without cooling. Along the Salish Sea, marine biologists estimated that over a billion intertidal animals — mussels, clams, sea stars — cooked in place at low tide.",
      },
      {
        type: "body",
        text: "A World Weather Attribution study concluded the event was 'virtually impossible' without human-caused climate change. Under preindustrial conditions, it was roughly a 1-in-150,000-year event. Even today, it sits at the very edge of what climate models thought possible.",
      },
      { type: "cross-section" },
      {
        type: "stats",
        items: [
          { label: "Confirmed deaths", value: "1,400+", note: "US & Canada" },
          { label: "Intertidal kill", value: "1B+", note: "Salish Sea" },
          { label: "Return period", value: "~10,000 yr", note: "current climate" },
        ],
      },
    ],
  },
];

export type StreamCard = Card & {
  stageId: string;
  stageIdx: number;
  cardIdx: number;
  key: string;
};

export const CARD_STREAM: StreamCard[] = STAGES.flatMap((stage, stageIdx) =>
  stage.cards.map((card, cardIdx) => ({
    ...card,
    stageId: stage.id,
    stageIdx,
    cardIdx,
    key: `${stage.id}-${cardIdx}`,
  })),
);
