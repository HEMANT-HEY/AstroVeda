import type { AyanamsaSystem } from "./types";

/** Normalize any angle in degrees into [0, 360). */
export function normalizeDeg(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

/** Format decimal degrees into DD° MM' SS" string. */
export function formatDMS(deg: number): string {
  const abs = Math.abs(deg);
  const d = Math.floor(abs);
  const minFloat = (abs - d) * 60;
  const m = Math.floor(minFloat);
  const s = Math.round((minFloat - m) * 60);
  const adjM = s === 60 ? m + 1 : m;
  const adjS = s === 60 ? 0 : s;
  const adjD = adjM === 60 ? d + 1 : d;
  const finalM = adjM === 60 ? 0 : adjM;
  return `${String(adjD).padStart(2, "0")}° ${String(finalM).padStart(2, "0")}' ${String(adjS).padStart(2, "0")}"`;
}

/**
 * Compute Julian Day (UT) from a JS Date (UTC).
 */
export function getJulianDayUT(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

/**
 * Resolve a wall-clock date/time in an IANA timezone into the exact UTC Date,
 * accurately respecting DST transitions (e.g. EDT/EST, BST/GMT, IST).
 */
export function localTimeToUTC(
  birthDate: string, // YYYY-MM-DD
  hour: number,
  minute: number,
  second: number,
  timeZone: string
): Date {
  const [year, month, day] = birthDate.split("-").map(Number);
  // Start with a UTC guess equal to the wall-clock reading
  const guessMs = Date.UTC(year, month - 1, day, hour, minute, second);

  const getOffsetMs = (utcMs: number): number => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const parts = formatter.formatToParts(new Date(utcMs));
    const map: Record<string, number> = {};
    for (const part of parts) {
      if (part.type !== "literal") {
        map[part.type] = Number(part.value);
      }
    }
    const localHour = map.hour === 24 ? 0 : map.hour;
    const asUtcMs = Date.UTC(
      map.year,
      map.month - 1,
      map.day,
      localHour,
      map.minute,
      map.second
    );
    return asUtcMs - utcMs;
  };

  // Two-pass refinement handles DST boundary hours reliably
  const offset1 = getOffsetMs(guessMs);
  const firstPass = guessMs - offset1;
  const offset2 = getOffsetMs(firstPass);
  return new Date(guessMs - offset2);
}

/**
 * AyanamsaService
 * Computes standard Vedic ayanamsa offsets from J2000.0 using the IAU precession rate.
 *
 * Reference J2000.0 (JD 2451545.0) values:
 * - Lahiri (Chitrapaksha): 23.853056° (23°51'11" — Indian Astronomical Ephemeris convention)
 * - KP (Krishnamurti):     23.758611° (approx. 5'40" less than Lahiri)
 * - Raman (B.V. Raman):    22.411944° (approx. 1°26'28" less than Lahiri)
 *
 * General precession rate in longitude: ~50.290966"/year (~1.3969713°/Julian century)
 */
export class AyanamsaService {
  private static readonly J2000_JD = 2451545.0;

  private static readonly BASE_J2000: Record<AyanamsaSystem, number> = {
    lahiri: 23.853056,
    kp: 23.758611,
    raman: 22.411944,
  };

  getAyanamsa(julianDayUT: number, system: AyanamsaSystem = "lahiri"): number {
    const T = (julianDayUT - AyanamsaService.J2000_JD) / 36525.0;
    const precession = 1.396971278 * T + 0.0003086 * T * T;
    return AyanamsaService.BASE_J2000[system] + precession;
  }

  toSidereal(
    tropicalLongitude: number,
    julianDayUT: number,
    system: AyanamsaSystem = "lahiri"
  ): number {
    return normalizeDeg(tropicalLongitude - this.getAyanamsa(julianDayUT, system));
  }
}

export const ayanamsaService = new AyanamsaService();
