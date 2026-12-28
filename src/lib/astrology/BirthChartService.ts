import type { BirthDetails } from "@/types/birthDetails";
import { ascendantService } from "./AscendantService";
import {
  ayanamsaService,
  formatDMS,
  getJulianDayUT,
  localTimeToUTC,
} from "./AyanamsaService";
import { dashaService } from "./DashaService";
import { ephemerisService } from "./EphemerisService";
import { planetaryPositionService } from "./PlanetaryPositionService";
import {
  DEFAULT_CALCULATION_CONFIG,
  type CalculatedBirthChart,
  type CalculationConfig,
} from "./types";

/**
 * BirthChartService
 * Main server-side orchestration service combining all independent Vedic
 * calculation modules to produce a complete, verified birth chart.
 */
export class BirthChartService {
  async calculateChart(
    details: BirthDetails,
    partialConfig: Partial<CalculationConfig> = {}
  ): Promise<CalculatedBirthChart> {
    const config: CalculationConfig = {
      ...DEFAULT_CALCULATION_CONFIG,
      ...partialConfig,
    };

    const utcDate = localTimeToUTC(
      details.birthDate,
      details.birthHour,
      details.birthMinute,
      details.birthSecond ?? 0,
      details.timezone
    );

    const julianDayUT = getJulianDayUT(utcDate);
    const ayanamsaDeg = ayanamsaService.getAyanamsa(
      julianDayUT,
      config.ayanamsaSystem
    );

    const ascendant = ascendantService.calculateAscendant(
      utcDate,
      julianDayUT,
      details.latitude,
      details.longitude,
      config
    );

    const planets = planetaryPositionService.calculatePositions(
      utcDate,
      julianDayUT,
      ascendant,
      config
    );

    const moon = planets.find((p) => p.id === "chandra")!;
    const dashas = dashaService.calculateVimshottari(utcDate, moon.nakshatra);

    return {
      engine: ephemerisService.getEngineInfo(),
      birthDetails: details,
      utcTimestamp: utcDate.toISOString(),
      julianDayUT,
      config,
      ayanamsaDeg: Number(ayanamsaDeg.toFixed(6)),
      ayanamsaFormatted: formatDMS(ayanamsaDeg),
      ascendant,
      planets,
      moonRashi: moon.sign,
      janmaNakshatra: moon.nakshatra,
      dashas,
      calculatedAt: new Date().toISOString(),
    };
  }
}

export const birthChartService = new BirthChartService();
