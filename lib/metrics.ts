/**
 * Atmospheric thermodynamic helpers.
 * References: Bolton (1980), Stull (2011), AMS Glossary.
 */

const DALR_C_PER_M = -9.8 / 1000;

/** Bolton (1980) saturation vapor pressure over water (hPa), T in °C. */
export function saturationVaporPressureHPa(tC: number): number {
  return 6.112 * Math.exp((17.67 * tC) / (tC + 243.5));
}

/** Magnus-style dewpoint from temperature (°C) and relative humidity (%). */
export function dewpointFromTempRH(tC: number, rhPct: number): number {
  const a = 17.625;
  const b = 243.04;
  const rh = Math.max(1e-6, rhPct / 100);
  const alpha = Math.log(rh) + (a * tC) / (b + tC);
  return (b * alpha) / (a - alpha);
}

/** Unsaturated parcel temp after rising delta km (°C). */
export function dalrParcelTemp(surfaceC: number, deltaKm: number): number {
  return surfaceC + deltaKm * 1000 * DALR_C_PER_M;
}

/**
 * Moist (saturated) adiabatic lapse rate — temperature after rising delta km (°C).
 * Uses a pseudo-adiabatic approximation with constant 6.5°C/km.
 */
export function malrParcelTemp(surfaceC: number, deltaKm: number): number {
  const MALR_C_PER_KM = -6.5;
  return surfaceC + deltaKm * MALR_C_PER_KM;
}

/**
 * Wet-bulb temperature (°C) from T (°C) and RH (%).
 * Uses the psychrometric equation with the standard Stull (2011) psychrometric
 * constant (γ = 0.64 hPa K⁻¹ at ~1000 hPa), solved iteratively via Newton–Raphson.
 * Valid for approximately -20°C to 50°C, 5%–99% RH.
 */
export function wetBulbC(tC: number, rhPct: number): number {
  const rh = Math.max(1, Math.min(100, rhPct));
  const e = saturationVaporPressureHPa(tC) * (rh / 100);
  const gamma = 0.64; // hPa K⁻¹  (Stull 2011 calibration)
  let tw = tC;
  for (let i = 0; i < 100; i++) {
    const eTw = saturationVaporPressureHPa(tw);
    const f = eTw - e - gamma * (tC - tw);
    const dfdTw = (17.67 * 243.5 * eTw) / Math.pow(tw + 243.5, 2) + gamma;
    const twNext = tw - f / dfdTw;
    if (Math.abs(twNext - tw) < 1e-8) return twNext;
    tw = twNext;
  }
  return tw;
}

/**
 * LCL height (m AGL) using h ≈ 125 × (T - Td).
 */
export function lclHeightM(tC: number, tdC: number): number {
  return Math.max(0, 125 * (tC - tdC));
}
