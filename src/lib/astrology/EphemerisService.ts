import * as Astronomy from "astronomy-engine";
import { normalizeDeg } from "./AyanamsaService";
import type { VedicPlanetId } from "./types";

export interface RawEphemerisBody {
  id: VedicPlanetId;
  name: string;
  sanskrit: string;
  tropicalLongitude: number; // 0..360
  dailyMotionDeg: number; // deg/day (negative => retrograde)
}

const PLANET_BODY_MAP: Array<{
  id: Exclude<VedicPlanetId, "rahu" | "ketu">;
  name: string;
  sanskrit: string;
  body: Astronomy.Body;
}> = [
  { id: "surya", name: "Surya (Sun)", sanskrit: "सूर्य", body: Astronomy.Body.Sun },
  { id: "chandra", name: "Chandra (Moon)", sanskrit: "चन्द्र", body: Astronomy.Body.Moon },
  { id: "mangala", name: "Mangala (Mars)", sanskrit: "मंगल", body: Astronomy.Body.Mars },
  { id: "budha", name: "Budha (Mercury)", sanskrit: "बुध", body: Astronomy.Body.Mercury },
  { id: "guru", name: "Guru (Jupiter)", sanskrit: "गुरु", body: Astronomy.Body.Jupiter },
  { id: "shukra", name: "Shukra (Venus)", sanskrit: "शुक्र", body: Astronomy.Body.Venus },
  { id: "shani", name: "Shani (Saturn)", sanskrit: "शनि", body: Astronomy.Body.Saturn },
];

/** Signed angular difference b - a in (-180, 180]. */
function signedDeltaDeg(a: number, b: number): number {
  let d = (b - a) % 360;
  if (d > 180) d -= 360;
  if (d <= -180) d += 360;
  return d;
}

/**
 * Compute geocentric apparent ecliptic longitude (tropical) for a body using
 * MIT-licensed astronomy-engine (VSOP87 / ELP2000-82B precision).
 */
function getTropicalLongitude(body: Astronomy.Body, date: Date): number {
  const time = new Astronomy.AstroTime(date);
  if (body === Astronomy.Body.Sun) {
    return normalizeDeg(Astronomy.SunPosition(time).elon);
  }
  const vec = Astronomy.GeoVector(body, time, true);
  return normalizeDeg(Astronomy.Ecliptic(vec).elon);
}

/**
 * Meeus Astronomical Algorithms (Eq. 47.7) — Mean Longitude of the Moon's
 * Ascending Node (Rahu). Ketu is always exactly 180° opposite.
 */
function getMeanAscendingNode(julianDayUT: number): number {
  const T = (julianDayUT - 2451545.0) / 36525.0;
  const omega =
    125.0445479 -
    1934.1362891 * T +
    0.0020754 * T * T +
    (T * T * T) / 467441 -
    (T * T * T * T) / 60616000;
  return normalizeDeg(omega);
}

/**
 * EphemerisService
 * Single abstraction layer over the underlying astronomical ephemeris engine.
 * Currently backed by MIT-licensed `astronomy-engine` (free for commercial SaaS).
 * Can be swapped for Swiss Ephemeris behind this interface if commercially licensed later.
 */
export class EphemerisService {
  getEngineInfo() {
    return {
      name: "astronomy-engine (VSOP87 / ELP2000-82B) + Meeus Lunar Node",
      license: "MIT License (commercially permissive)",
      precisionNote:
        "Typically within ~1–2 arcminutes for Sun, Moon, and classical planets.",
    };
  }

  getGreenwichSiderealHours(utcDate: Date): number {
    const time = new Astronomy.AstroTime(utcDate);
    return Astronomy.SiderealTime(time);
  }

  getAllBodies(utcDate: Date, julianDayUT: number): RawEphemerisBody[] {
    const plusOneDay = new Date(utcDate.getTime() + 86400000);
    const minusOneDay = new Date(utcDate.getTime() - 86400000);

    const results: RawEphemerisBody[] = PLANET_BODY_MAP.map((entry) => {
      const lonNow = getTropicalLongitude(entry.body, utcDate);
      const lonPrev = getTropicalLongitude(entry.body, minusOneDay);
      const lonNext = getTropicalLongitude(entry.body, plusOneDay);
      const dailyMotionDeg = signedDeltaDeg(lonPrev, lonNext) / 2;

      return {
        id: entry.id,
        name: entry.name,
        sanskrit: entry.sanskrit,
        tropicalLongitude: lonNow,
        dailyMotionDeg,
      };
    });

    // Mean Lunar Nodes (Rahu & Ketu) — always retrograde (~-0.05295°/day)
    const rahuLon = getMeanAscendingNode(julianDayUT);
    const rahuPrev = getMeanAscendingNode(julianDayUT - 1);
    const rahuNext = getMeanAscendingNode(julianDayUT + 1);
    const nodeMotion = signedDeltaDeg(rahuPrev, rahuNext) / 2;

    results.push({
      id: "rahu",
      name: "Rahu (North Node)",
      sanskrit: "राहु",
      tropicalLongitude: rahuLon,
      dailyMotionDeg: nodeMotion,
    });

    results.push({
      id: "ketu",
      name: "Ketu (South Node)",
      sanskrit: "केतु",
      tropicalLongitude: normalizeDeg(rahuLon + 180),
      dailyMotionDeg: nodeMotion,
    });

    return results;
  }
}

export const ephemerisService = new EphemerisService();
