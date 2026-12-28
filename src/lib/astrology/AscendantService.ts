import { ayanamsaService, normalizeDeg } from "./AyanamsaService";
import { ephemerisService } from "./EphemerisService";
import { nakshatraService } from "./NakshatraService";
import type { AscendantInfo, CalculationConfig } from "./types";

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * AscendantService
 * Computes the exact astronomical Ascendant (Lagna) longitude rising on the
 * eastern horizon using Local Sidereal Time (LST), observer latitude, and
 * mean obliquity of the ecliptic.
 */
export class AscendantService {
  calculateAscendant(
    utcDate: Date,
    julianDayUT: number,
    latitudeDeg: number,
    longitudeDeg: number,
    config: CalculationConfig
  ): AscendantInfo {
    const T = (julianDayUT - 2451545.0) / 36525.0;
    // Mean obliquity of the ecliptic (Meeus Eq. 22.2)
    const obliquityDeg =
      23.4392911 -
      0.013004167 * T -
      0.0000001639 * T * T +
      0.0000005036 * T * T * T;

    const gstHours = ephemerisService.getGreenwichSiderealHours(utcDate);
    let lstHours = (gstHours + longitudeDeg / 15) % 24;
    if (lstHours < 0) lstHours += 24;

    const ramcRad = lstHours * 15 * DEG_TO_RAD;
    const epsRad = obliquityDeg * DEG_TO_RAD;
    const latRad = latitudeDeg * DEG_TO_RAD;

    // Standard eastern horizon ecliptic intersection formula:
    // tan(λ_asc) = cos(RAMC) / -(sin(RAMC)*cos(ε) + tan(φ)*sin(ε))
    const y = Math.cos(ramcRad);
    const x = -(
      Math.sin(ramcRad) * Math.cos(epsRad) +
      Math.tan(latRad) * Math.sin(epsRad)
    );
    const tropicalLongitude = normalizeDeg(Math.atan2(y, x) * RAD_TO_DEG);

    const longitude =
      config.zodiacMode === "sidereal"
        ? ayanamsaService.toSidereal(
            tropicalLongitude,
            julianDayUT,
            config.ayanamsaSystem
          )
        : tropicalLongitude;

    return {
      longitude,
      tropicalLongitude,
      sign: nakshatraService.getZodiacPlacement(longitude),
      nakshatra: nakshatraService.getNakshatra(longitude),
      localSiderealTimeHours: lstHours,
      obliquityDeg,
    };
  }

  /** Assign Vedic house (1..12) using configured house system. */
  getHouse(
    planetLongitude: number,
    ascendantLongitude: number,
    houseSystem: CalculationConfig["houseSystem"]
  ): number {
    if (houseSystem === "whole-sign") {
      const ascSign = Math.floor(normalizeDeg(ascendantLongitude) / 30);
      const planetSign = Math.floor(normalizeDeg(planetLongitude) / 30);
      return ((planetSign - ascSign + 12) % 12) + 1;
    }
    // Equal house measured 30° from exact Lagna degree
    const diff = normalizeDeg(planetLongitude - ascendantLongitude);
    return (Math.floor(diff / 30) % 12) + 1;
  }
}

export const ascendantService = new AscendantService();
