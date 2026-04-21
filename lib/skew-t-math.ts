/**
 * Skew-T sounding thermodynamics.
 *
 * Pseudo-adiabatic parcel lifting with Bolton (1980) formulas and a
 * bisection-based θ_e inverter for the moist adiabat.
 *
 * References:
 *   - Bolton, D. (1980). "The Computation of Equivalent Potential Temperature."
 *     Monthly Weather Review, 108, 1046-1053.
 *   - Emanuel, K. (1994). Atmospheric Convection. Oxford University Press.
 *   - MetPy source (BSD-3 licensed) for cross-checking constants.
 */
import { saturationVaporPressureHPa } from "./metrics";

export type SoundingLevel = {
  p_hpa: number;
  t_c: number;
  td_c: number;
  h_m: number;
};

export type ParcelLevel = SoundingLevel & {
  /** Lifted parcel temperature at this level (°C). */
  t_parcel_c: number;
  /** Environmental temperature at this level (°C) — convenience copy. */
  t_env_c: number;
  /** True once the parcel has reached saturation (above the LCL). */
  saturated: boolean;
};

export type LiftParcelOpts = {
  surfaceT: number;
  surfaceTd: number;
  surfaceP: number;
  environment: SoundingLevel[];
};

// Thermodynamic constants (SI where not annotated otherwise).
const Rd = 287.05; // J kg⁻¹ K⁻¹ — dry air gas constant
const Cp = 1005; // J kg⁻¹ K⁻¹ — specific heat of dry air at const pressure
const Lv = 2.5e6; // J kg⁻¹ — latent heat of vaporization (0°C reference)
const Eps = 0.622; // Rd/Rv — water vapor / dry air molecular weight ratio
const P0 = 1000; // hPa — reference pressure for potential temperature
const G = 9.81; // m s⁻²

/** Dry potential temperature (K) from T (K) and p (hPa). */
function theta(tK: number, pHpa: number): number {
  return tK * Math.pow(P0 / pHpa, Rd / Cp);
}

/** Inverse: recover T (K) from θ (K) and p (hPa). */
function thetaToT(thetaK: number, pHpa: number): number {
  return thetaK * Math.pow(pHpa / P0, Rd / Cp);
}

/** Water-vapor mixing ratio (kg/kg) at saturation over water for Td (°C), p (hPa). */
function mixingRatio(tdC: number, pHpa: number): number {
  const e = saturationVaporPressureHPa(tdC);
  return (Eps * e) / (pHpa - e);
}

/** LCL pressure (hPa). Bolton (1980) eq. 22 for T_LCL, then Poisson. */
function lclPressure(surfaceTK: number, surfaceTdK: number, surfaceP: number): number {
  const tLcl =
    1 / (1 / (surfaceTdK - 56) + Math.log(surfaceTK / surfaceTdK) / 800) + 56;
  // p_lcl = p * (T_lcl / T)^(Cp/Rd)    (dry adiabat)
  return surfaceP * Math.pow(tLcl / surfaceTK, Cp / Rd);
}

/**
 * Lift a surface parcel pseudo-adiabatically through the environment.
 * Below the LCL: dry adiabatic (conserve θ).
 * At and above the LCL: pseudo-adiabatic (conserve θ_e), solved by bisection.
 */
export function liftParcelPseudoAdiabatic(opts: LiftParcelOpts): ParcelLevel[] {
  const surfaceTK = opts.surfaceT + 273.15;
  const surfaceTdK = opts.surfaceTd + 273.15;
  const pLcl = lclPressure(surfaceTK, surfaceTdK, opts.surfaceP);
  const thetaDry = theta(surfaceTK, opts.surfaceP);

  const rParcel = mixingRatio(opts.surfaceTd, opts.surfaceP);
  const tLcl = thetaToT(thetaDry, pLcl);
  // θ_e (pseudo-adiabatic, conserved above LCL):
  //   θ_e = θ_dry * exp(Lv * r / (Cp * T_LCL))
  const thetaE = thetaDry * Math.exp((Lv * rParcel) / (Cp * tLcl));

  return opts.environment.map((lvl) => {
    let tK: number;
    const saturated = lvl.p_hpa < pLcl;
    if (!saturated) {
      // Dry adiabatic ascent (or descent, for levels below the starting parcel).
      tK = thetaToT(thetaDry, lvl.p_hpa);
    } else {
      tK = solveThetaE(thetaE, lvl.p_hpa);
    }
    return {
      ...lvl,
      t_parcel_c: tK - 273.15,
      t_env_c: lvl.t_c,
      saturated,
    };
  });
}

/**
 * Invert θ_e(T, p) = target for T at fixed p, by bisection.
 *
 * g(T) = T * (P0/p)^(Rd/Cp) * exp(Lv * r_s(T, p) / (Cp * T))
 * is monotonically increasing in T for fixed p (both factors grow with T on the
 * physically relevant range), so bisection converges unconditionally.
 */
function solveThetaE(thetaETarget: number, pHpa: number): number {
  // Wide bounds that cover terrestrial atmospheric temperatures (−123°C … 77°C).
  let lo = 150;
  let hi = 350;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    const e = saturationVaporPressureHPa(mid - 273.15);
    // Guard against e >= p at very low pressures / high temps (unphysical but
    // avoids division blow-up during the search).
    const denom = pHpa - e;
    const r = denom > 0 ? (Eps * e) / denom : 10; // saturate r if inverted
    const g =
      mid * Math.pow(P0 / pHpa, Rd / Cp) * Math.exp((Lv * r) / (Cp * mid));
    if (g < thetaETarget) lo = mid;
    else hi = mid;
    if (hi - lo < 1e-4) break;
  }
  return (lo + hi) / 2;
}

/**
 * First level where the parcel becomes warmer than the environment after being
 * colder/equal below. Returns the first super-LCL level crossing.
 */
export function findLFC(parcel: ParcelLevel[]): ParcelLevel | null {
  for (let i = 1; i < parcel.length; i++) {
    const prev = parcel[i - 1];
    const curr = parcel[i];
    if (prev.t_parcel_c <= prev.t_env_c && curr.t_parcel_c > curr.t_env_c) {
      return curr;
    }
  }
  return null;
}

/**
 * Equilibrium level: highest crossing where parcel goes from warmer to
 * colder than the environment. Returns null if the parcel never crosses back.
 */
export function findEL(parcel: ParcelLevel[]): ParcelLevel | null {
  for (let i = parcel.length - 1; i > 0; i--) {
    const prev = parcel[i - 1];
    const curr = parcel[i];
    if (prev.t_parcel_c > prev.t_env_c && curr.t_parcel_c <= curr.t_env_c) {
      return curr;
    }
  }
  return null;
}

/**
 * Surface-based CAPE (J/kg). Integrates positive buoyancy using the trapezoidal
 * rule against height. Only positive segments accumulate, which is equivalent
 * to integrating between LFC and EL on a well-resolved sounding.
 */
export function computeCAPE(opts: LiftParcelOpts): number {
  const parcel = liftParcelPseudoAdiabatic(opts);
  let cape = 0;
  for (let i = 1; i < parcel.length; i++) {
    const lower = parcel[i - 1];
    const upper = parcel[i];
    const dz = upper.h_m - lower.h_m;
    if (dz <= 0) continue;
    const buoyLower =
      ((lower.t_parcel_c - lower.t_env_c) / (lower.t_env_c + 273.15)) * G;
    const buoyUpper =
      ((upper.t_parcel_c - upper.t_env_c) / (upper.t_env_c + 273.15)) * G;
    const buoyAvg = (buoyLower + buoyUpper) / 2;
    if (buoyAvg > 0) cape += buoyAvg * dz;
  }
  return cape;
}
