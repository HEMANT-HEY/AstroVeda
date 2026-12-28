import { ascendantService } from "./AscendantService";
import { ayanamsaService } from "./AyanamsaService";
import { ephemerisService } from "./EphemerisService";
import { nakshatraService } from "./NakshatraService";
import type { AscendantInfo, CalculationConfig, PlanetPosition } from "./types";

/**
 * PlanetaryPositionService
 * Converts raw geocentric longitudes into full Vedic planetary placements:
 * sidereal/tropical longitude, zodiac sign, degree in sign, house, Nakshatra,
 * Pada, and retrograde status.
 */
export class PlanetaryPositionService {
  calculatePositions(
    utcDate: Date,
    julianDayUT: number,
    ascendant: AscendantInfo,
    config: CalculationConfig
  ): PlanetPosition[] {
    const rawBodies = ephemerisService.getAllBodies(utcDate, julianDayUT);

    return rawBodies.map((body) => {
      const longitude =
        config.zodiacMode === "sidereal"
          ? ayanamsaService.toSidereal(
              body.tropicalLongitude,
              julianDayUT,
              config.ayanamsaSystem
            )
          : body.tropicalLongitude;

      // Sun and Moon are never retrograde
      const isRetrograde =
        body.id !== "surya" &&
        body.id !== "chandra" &&
        body.dailyMotionDeg < 0;

      return {
        id: body.id,
        name: body.name,
        sanskrit: body.sanskrit,
        longitude,
        tropicalLongitude: body.tropicalLongitude,
        dailyMotionDeg: Number(body.dailyMotionDeg.toFixed(5)),
        isRetrograde,
        sign: nakshatraService.getZodiacPlacement(longitude),
        house: ascendantService.getHouse(
          longitude,
          ascendant.longitude,
          config.houseSystem
        ),
        nakshatra: nakshatraService.getNakshatra(longitude),
      };
    });
  }
}

export const planetaryPositionService = new PlanetaryPositionService();
