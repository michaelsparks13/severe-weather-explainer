import { describe, it, expect } from "vitest";
import {
  type SoundingLevel,
  liftParcelPseudoAdiabatic,
  computeCAPE,
  findLFC,
  findEL,
} from "./skew-t-math";
import sounding from "@/content/soundings/ksgf-2011-05-22-12z.json";

const levels = sounding.levels as SoundingLevel[];

describe("liftParcelPseudoAdiabatic — analytical", () => {
  it("at the surface, parcel temp equals surface temp", () => {
    const p = liftParcelPseudoAdiabatic({
      surfaceT: 25,
      surfaceTd: 18,
      surfaceP: 1000,
      environment: [
        { p_hpa: 1000, t_c: 25, td_c: 18, h_m: 0 },
        { p_hpa: 500, t_c: -15, td_c: -25, h_m: 5500 },
      ],
    });
    expect(p[0].t_parcel_c).toBeCloseTo(25, 1);
  });

  it("cools at ~9.8 °C/km below LCL", () => {
    // Surface 30°C / dewpoint 20°C gives LCL ~1250 m; 500 m is well below it.
    // Pressures here are hypsometrically consistent with heights for a
    // T≈300 K column, which matters because the dry adiabat acts on pressure
    // (Poisson) and the test asserts a height-based lapse rate.
    const p = liftParcelPseudoAdiabatic({
      surfaceT: 30,
      surfaceTd: 20,
      surfaceP: 1000,
      environment: [
        { p_hpa: 1000, t_c: 30, td_c: 20, h_m: 0 },
        { p_hpa: 944, t_c: 28, td_c: 18, h_m: 500 },
        { p_hpa: 891, t_c: 26, td_c: 16, h_m: 1000 },
        { p_hpa: 500, t_c: -15, td_c: -20, h_m: 5500 },
      ],
    });
    // parcel at 500 m should be ~5 °C cooler than surface (dry adiabatic: 0.5 km * 9.8 = 4.9).
    const t500 = p[1].t_parcel_c;
    expect(30 - t500).toBeGreaterThan(4.5);
    expect(30 - t500).toBeLessThan(5.3);
  });

  it("cools more slowly above LCL than below (latent heat release)", () => {
    const p = liftParcelPseudoAdiabatic({
      surfaceT: 25,
      surfaceTd: 24, // very close to saturation → LCL very low
      surfaceP: 1000,
      environment: [
        { p_hpa: 1000, t_c: 25, td_c: 24, h_m: 0 },
        { p_hpa: 900, t_c: 22, td_c: 21, h_m: 1000 },
        { p_hpa: 500, t_c: -15, td_c: -20, h_m: 5500 },
      ],
    });
    // Over 5500 m, parcel should cool less than 9.8 * 5.5 = 54 °C (pure dry) but more than ~25.
    const cooling = 25 - p[2].t_parcel_c;
    expect(cooling).toBeLessThan(50);
    expect(cooling).toBeGreaterThan(25);
  });
});

describe("findLFC and findEL", () => {
  it("on a stable sounding, LFC and EL are null", () => {
    const p = liftParcelPseudoAdiabatic({
      surfaceT: 10,
      surfaceTd: -5,
      surfaceP: 1000,
      environment: [
        { p_hpa: 1000, t_c: 10, td_c: -5, h_m: 0 },
        { p_hpa: 850, t_c: 14, td_c: -10, h_m: 1500 },
        { p_hpa: 500, t_c: 0, td_c: -20, h_m: 5500 },
      ],
    });
    expect(findLFC(p)).toBeNull();
    expect(findEL(p)).toBeNull();
  });

  it("on an unstable Joplin sounding, LFC above LCL and EL above LFC", () => {
    const p = liftParcelPseudoAdiabatic({
      surfaceT: levels[0].t_c,
      surfaceTd: levels[0].td_c,
      surfaceP: levels[0].p_hpa,
      environment: levels,
    });
    const lfc = findLFC(p);
    const el = findEL(p);
    expect(lfc).not.toBeNull();
    expect(el).not.toBeNull();
    // lower altitude = higher pressure; LFC is below EL
    expect(lfc!.p_hpa).toBeGreaterThan(el!.p_hpa);
  });
});

describe("computeCAPE — analytical", () => {
  it("returns 0 for a stable sounding", () => {
    const cape = computeCAPE({
      surfaceT: 5,
      surfaceTd: -10,
      surfaceP: 1000,
      environment: [
        { p_hpa: 1000, t_c: 5, td_c: -10, h_m: 0 },
        { p_hpa: 850, t_c: 8, td_c: -15, h_m: 1500 },
        { p_hpa: 500, t_c: 2, td_c: -20, h_m: 5500 },
      ],
    });
    expect(cape).toBe(0);
  });

  it("is non-negative", () => {
    const cape = computeCAPE({
      surfaceT: 20,
      surfaceTd: 10,
      surfaceP: 1000,
      environment: [
        { p_hpa: 1000, t_c: 20, td_c: 10, h_m: 0 },
        { p_hpa: 500, t_c: -30, td_c: -40, h_m: 5500 },
      ],
    });
    expect(cape).toBeGreaterThanOrEqual(0);
  });
});

describe("computeCAPE — Joplin order-of-magnitude", () => {
  it("surface-based CAPE falls in [2500, 5500] J/kg for the Joplin sounding", () => {
    const cape = computeCAPE({
      surfaceT: levels[0].t_c,
      surfaceTd: levels[0].td_c,
      surfaceP: levels[0].p_hpa,
      environment: levels,
    });
    expect(cape).toBeGreaterThan(2500);
    expect(cape).toBeLessThan(5500);
  });
});
