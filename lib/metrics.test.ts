import { describe, it, expect } from "vitest";
import {
  saturationVaporPressureHPa,
  dewpointFromTempRH,
  wetBulbC,
  dalrParcelTemp,
  malrParcelTemp,
  lclHeightM,
} from "./metrics";

describe("saturationVaporPressureHPa (Bolton 1980)", () => {
  it("matches 6.112 hPa at 0°C (within 0.01)", () => {
    const e = saturationVaporPressureHPa(0);
    expect(e).toBeCloseTo(6.112, 2);
  });

  it("grows exponentially — scales ~7% per °C near room temp", () => {
    const e20 = saturationVaporPressureHPa(20);
    const e21 = saturationVaporPressureHPa(21);
    const pct = (e21 - e20) / e20;
    expect(pct).toBeGreaterThan(0.06);
    expect(pct).toBeLessThan(0.075);
  });

  it("at 30°C matches published value ~42.43 hPa", () => {
    expect(saturationVaporPressureHPa(30)).toBeCloseTo(42.43, 1);
  });
});

describe("dewpointFromTempRH", () => {
  it("dewpoint equals temp at 100% RH", () => {
    expect(dewpointFromTempRH(25, 100)).toBeCloseTo(25, 1);
  });

  it("at 30°C / 50% RH gives ~18.4°C", () => {
    expect(dewpointFromTempRH(30, 50)).toBeCloseTo(18.4, 0);
  });
});

describe("dalrParcelTemp", () => {
  it("cools 9.8°C per km unsaturated", () => {
    const t0 = 25;
    const t1km = dalrParcelTemp(t0, 1);
    expect(t0 - t1km).toBeCloseTo(9.8, 1);
  });
});

describe("malrParcelTemp", () => {
  it("cools more slowly than DALR due to latent heat release", () => {
    const t0 = 25;
    const ascentKm = 2;
    const dry = dalrParcelTemp(t0, ascentKm);
    const moist = malrParcelTemp(t0, ascentKm);
    expect(moist).toBeGreaterThan(dry);
  });
});

describe("wetBulbC (Stull 2011 approximation)", () => {
  it("equals temperature at 100% RH", () => {
    expect(wetBulbC(25, 100)).toBeCloseTo(25, 0);
  });

  it("for 40°C / 20% RH falls ~20°C", () => {
    const tw = wetBulbC(40, 20);
    expect(tw).toBeLessThan(22);
    expect(tw).toBeGreaterThan(18);
  });
});

describe("lclHeightM", () => {
  it("is zero when dewpoint equals temperature", () => {
    expect(lclHeightM(25, 25)).toBeCloseTo(0, 0);
  });

  it("grows with dewpoint depression (~125 m per °C)", () => {
    const h = lclHeightM(30, 20);
    expect(h).toBeGreaterThan(1100);
    expect(h).toBeLessThan(1400);
  });
});
