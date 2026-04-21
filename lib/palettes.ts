export type RGB = { r: number; g: number; b: number };

export const JOPLIN = {
  prairie: "#c8cb8a",
  bruise: "#4a3f6b",
  anvil: "#253040",
  vortex: "#0b0e14",
  ash: "#6a6e78",
} as const;

export const HEAT_DOME = {
  sepia: "#f2d4b8",
  ember: "#e89663",
  oxblood: "#a04240",
  char: "#3c1c2a",
  cream: "#fff1e0",
} as const;

const PALETTES = {
  joplin: JOPLIN,
  "heat-dome": HEAT_DOME,
} as const;

export type PaletteId = keyof typeof PALETTES;
export type Palette<Id extends PaletteId = PaletteId> = (typeof PALETTES)[Id];

export function getPalette<Id extends PaletteId>(id: Id): Palette<Id> {
  const p = PALETTES[id];
  if (!p) throw new Error(`Unknown palette: ${id}`);
  return p;
}

export function hexToRgb(hex: string): RGB {
  const clean = hex.replace("#", "").toLowerCase();
  if (clean.length !== 6) throw new Error(`Invalid hex: ${hex}`);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const h = (n: number) => n.toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

function clamp(x: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, x));
}

export function interpolateGradient(
  startHex: string,
  endHex: string,
  t: number,
): string {
  const tt = clamp(t, 0, 1);
  const s = hexToRgb(startHex);
  const e = hexToRgb(endHex);
  return rgbToHex({
    r: Math.round(s.r + (e.r - s.r) * tt),
    g: Math.round(s.g + (e.g - s.g) * tt),
    b: Math.round(s.b + (e.b - s.b) * tt),
  });
}
