import { describe, it, expect } from "vitest";
import { getPalette, interpolateGradient, hexToRgb, rgbToHex } from "./palettes";

describe("getPalette", () => {
  it("returns the Joplin palette", () => {
    const p = getPalette("joplin");
    expect(p.prairie).toBe("#c8cb8a");
    expect(p.vortex).toBe("#0b0e14");
  });

  it("returns the Heat Dome palette", () => {
    const p = getPalette("heat-dome");
    expect(p.sepia).toBe("#f2d4b8");
    expect(p.char).toBe("#3c1c2a");
  });

  it("throws on unknown palette id", () => {
    // @ts-expect-error — testing runtime guard
    expect(() => getPalette("tornado-of-nazareth")).toThrow();
  });
});

describe("hexToRgb / rgbToHex roundtrip", () => {
  it("roundtrips a known color", () => {
    expect(rgbToHex(hexToRgb("#c8cb8a"))).toBe("#c8cb8a");
    expect(rgbToHex(hexToRgb("#0B0E14"))).toBe("#0b0e14");
  });
});

describe("interpolateGradient", () => {
  it("returns start color at t=0", () => {
    expect(interpolateGradient("#000000", "#ffffff", 0)).toBe("#000000");
  });

  it("returns end color at t=1", () => {
    expect(interpolateGradient("#000000", "#ffffff", 1)).toBe("#ffffff");
  });

  it("returns midpoint at t=0.5", () => {
    expect(interpolateGradient("#000000", "#ffffff", 0.5)).toBe("#808080");
  });

  it("clamps t below 0", () => {
    expect(interpolateGradient("#000000", "#ffffff", -2)).toBe("#000000");
  });

  it("clamps t above 1", () => {
    expect(interpolateGradient("#000000", "#ffffff", 5)).toBe("#ffffff");
  });
});
