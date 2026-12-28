import type { AntardashaPeriod, DashaPeriod, NakshatraInfo, VedicPlanetId } from "./types";

const VIMSHOTTARI_ORDER: Array<{
  lord: VedicPlanetId;
  label: string;
  years: number;
}> = [
  { lord: "ketu", label: "Ketu", years: 7 },
  { lord: "shukra", label: "Shukra (Venus)", years: 20 },
  { lord: "surya", label: "Surya (Sun)", years: 6 },
  { lord: "chandra", label: "Chandra (Moon)", years: 10 },
  { lord: "mangala", label: "Mangala (Mars)", years: 7 },
  { lord: "rahu", label: "Rahu", years: 18 },
  { lord: "guru", label: "Guru (Jupiter)", years: 16 },
  { lord: "shani", label: "Shani (Saturn)", years: 19 },
  { lord: "budha", label: "Budha (Mercury)", years: 17 },
];

const MS_PER_YEAR = 365.2425 * 86400000;

function toISODate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/**
 * DashaService
 * Computes the complete 120-year Vimshottari Mahadasha and Antardasha timeline
 * from the exact balance of the birth Moon's Nakshatra.
 */
export class DashaService {
  calculateVimshottari(
    birthUtcDate: Date,
    janmaNakshatra: NakshatraInfo
  ): DashaPeriod[] {
    const startIdx = VIMSHOTTARI_ORDER.findIndex(
      (item) => item.lord === janmaNakshatra.lord
    );
    const periods: DashaPeriod[] = [];
    let cursorMs = birthUtcDate.getTime();

    for (let i = 0; i < 9; i++) {
      const maha = VIMSHOTTARI_ORDER[(startIdx + i) % 9];
      const isBirthBalance = i === 0;
      const remainingFraction = isBirthBalance
        ? 1 - janmaNakshatra.progressFraction
        : 1;
      const durationYears = maha.years * remainingFraction;
      const endMs = cursorMs + durationYears * MS_PER_YEAR;

      // Sub-periods (Antardashas)
      const antardashas: AntardashaPeriod[] = [];
      let subCursorMs = isBirthBalance
        ? cursorMs - janmaNakshatra.progressFraction * maha.years * MS_PER_YEAR
        : cursorMs;

      for (let j = 0; j < 9; j++) {
        const sub = VIMSHOTTARI_ORDER[(startIdx + i + j) % 9];
        const subYears = (maha.years * sub.years) / 120;
        const subEndMs = subCursorMs + subYears * MS_PER_YEAR;
        if (subEndMs > cursorMs) {
          antardashas.push({
            lord: sub.lord,
            lordLabel: sub.label,
            startDate: toISODate(Math.max(subCursorMs, cursorMs)),
            endDate: toISODate(subEndMs),
            years: Number(subYears.toFixed(3)),
          });
        }
        subCursorMs = subEndMs;
      }

      periods.push({
        lord: maha.lord,
        lordLabel: maha.label,
        startDate: toISODate(cursorMs),
        endDate: toISODate(endMs),
        durationYears: Number(durationYears.toFixed(3)),
        isBirthBalance,
        antardashas,
      });

      cursorMs = endMs;
    }

    return periods;
  }
}

export const dashaService = new DashaService();
