import * as Astronomy from "astronomy-engine";
import { ayanamsaService, getJulianDayUT, localTimeToUTC, normalizeDeg } from "./AyanamsaService";
import { ephemerisService } from "./EphemerisService";
import { nakshatraService } from "./NakshatraService";

const TITHI_NAMES = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Amavasya",
];

const YOGA_NAMES = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda",
  "Sukarma", "Dhriti", "Shula", "Ganda", "Vriddhi", "Dhruva", "Vyaghata",
  "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva",
  "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti",
];

const ROTATING_KARANAS = [
  "Bava", "Balava", "Kaulava", "Taitila", "Garaja", "Vanija", "Vishti (Bhadra)",
];

const LUNAR_MONTHS_BY_SOLAR_SIGN = [
  "Chaitra",     // 0 Mesha (approx Apr-May)
  "Vaishakha",   // 1 Vrishabha
  "Jyeshtha",    // 2 Mithuna
  "Ashadha",     // 3 Karka
  "Shravana",    // 4 Simha
  "Bhadrapada",  // 5 Kanya
  "Ashwin",      // 6 Tula
  "Kartika",     // 7 Vrishchika
  "Margashirsha",// 8 Dhanu
  "Pausha",      // 9 Makara
  "Magha",       // 10 Kumbha
  "Phalguna",    // 11 Meena
];

// Weekday index (0=Sun..6=Sat) -> Rahu Kaal slot (1..8 of daylight)
const RAHU_KAAL_SLOT: Record<number, number> = {
  0: 8, // Sun
  1: 2, // Mon
  2: 7, // Tue
  3: 5, // Wed
  4: 6, // Thu
  5: 4, // Fri
  6: 3, // Sat
};

export interface PanchangLocation {
  city: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface DailyPanchang {
  date: string; // YYYY-MM-DD
  location: PanchangLocation;
  vara: string;
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  tithi: {
    index: number; // 0..29
    name: string;
    paksha: "Shukla Paksha" | "Krishna Paksha";
    endsAt: string;
  };
  nakshatra: {
    index: number; // 0..26
    name: string;
    lord: string;
    endsAt: string;
  };
  yoga: {
    index: number; // 0..26
    name: string;
  };
  karana: string;
  amantaMonth: string;
  purnimantaMonth: string;
  vikramSamvat: number;
  rahuKaal: string;
  observance?: string;
}

function fmtLocalTime(date: Date | null, timeZone: string): string {
  if (!date) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function getKaranaName(halfTithiIdx: number): string {
  if (halfTithiIdx === 0) return "Kimstughna";
  if (halfTithiIdx === 57) return "Shakuni";
  if (halfTithiIdx === 58) return "Chatushpada";
  if (halfTithiIdx === 59) return "Naga";
  return ROTATING_KARANAS[(halfTithiIdx - 1) % 7];
}

function getSunMoonSidereal(utcDate: Date): { sun: number; moon: number } {
  const jd = getJulianDayUT(utcDate);
  const time = new Astronomy.AstroTime(utcDate);
  const sunTrop = normalizeDeg(Astronomy.SunPosition(time).elon);
  const moonTrop = normalizeDeg(
    Astronomy.Ecliptic(Astronomy.GeoVector(Astronomy.Body.Moon, time, true)).elon
  );
  return {
    sun: ayanamsaService.toSidereal(sunTrop, jd, "lahiri"),
    moon: ayanamsaService.toSidereal(moonTrop, jd, "lahiri"),
  };
}

/** Find UTC timestamp when a monotonically increasing value crosses next integer index. */
function findTransitionTime(
  startUtc: Date,
  valueFn: (d: Date) => number,
  currentIdx: number,
  modulus: number,
  maxHours = 30
): Date {
  let lo = startUtc.getTime();
  let hi = lo + maxHours * 3600000;
  // Shrink hi until index actually changed
  const stepMs = 3600000;
  let probe = lo + stepMs;
  while (probe <= hi) {
    if (Math.floor(valueFn(new Date(probe))) % modulus !== currentIdx) {
      hi = probe;
      break;
    }
    lo = probe;
    probe += stepMs;
  }
  // Binary search down to ~1 minute
  for (let i = 0; i < 10; i++) {
    const mid = (lo + hi) / 2;
    if (Math.floor(valueFn(new Date(mid))) % modulus === currentIdx) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return new Date(hi);
}

export class PanchangService {
  calculateDaily(dateStr: string, location: PanchangLocation): DailyPanchang {
    const localMidnightUtc = localTimeToUTC(dateStr, 0, 0, 0, location.timezone);
    const observer = new Astronomy.Observer(location.latitude, location.longitude, 0);

    const sunriseObj = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, +1, localMidnightUtc, 1.5);
    const sunsetObj = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, -1, localMidnightUtc, 1.5);
    const moonriseObj = Astronomy.SearchRiseSet(Astronomy.Body.Moon, observer, +1, localMidnightUtc, 1.5);
    const moonsetObj = Astronomy.SearchRiseSet(Astronomy.Body.Moon, observer, -1, localMidnightUtc, 1.5);

    const sunriseDate = sunriseObj?.date ?? localTimeToUTC(dateStr, 6, 0, 0, location.timezone);
    const sunsetDate = sunsetObj?.date ?? localTimeToUTC(dateStr, 18, 0, 0, location.timezone);

    // Weekday in selected timezone
    const vara = new Intl.DateTimeFormat("en-US", {
      timeZone: location.timezone,
      weekday: "long",
    }).format(sunriseDate);

    const weekdayNum = new Date(
      new Intl.DateTimeFormat("en-US", {
        timeZone: location.timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(sunriseDate)
    ).getDay();

    // Tithi, Nakshatra, Yoga, Karana at local sunrise
    const { sun, moon } = getSunMoonSidereal(sunriseDate);
    const elongation = normalizeDeg(moon - sun);
    const tithiFloat = elongation / 12;
    const tithiIdx = Math.floor(tithiFloat) % 30;
    const paksha: "Shukla Paksha" | "Krishna Paksha" =
      tithiIdx < 15 ? "Shukla Paksha" : "Krishna Paksha";

    const tithiEnd = findTransitionTime(
      sunriseDate,
      (d) => {
        const p = getSunMoonSidereal(d);
        return normalizeDeg(p.moon - p.sun) / 12;
      },
      tithiIdx,
      30
    );

    const nakSpan = 360 / 27;
    const nakInfo = nakshatraService.getNakshatra(moon);
    const nakEnd = findTransitionTime(
      sunriseDate,
      (d) => getSunMoonSidereal(d).moon / nakSpan,
      nakInfo.index,
      27
    );

    const yogaIdx = Math.floor(normalizeDeg(sun + moon) / nakSpan) % 27;
    const halfTithiIdx = Math.floor(elongation / 6) % 60;
    const karana = getKaranaName(halfTithiIdx);

    // Amanta / Purnimanta Lunar Month & Vikram Samvat
    const sunSignIdx = Math.floor(sun / 30) % 12;
    const amantaMonth = LUNAR_MONTHS_BY_SOLAR_SIGN[sunSignIdx];
    const purnimantaMonth =
      paksha === "Krishna Paksha"
        ? LUNAR_MONTHS_BY_SOLAR_SIGN[(sunSignIdx + 1) % 12]
        : amantaMonth;

    const [y, m] = dateStr.split("-").map(Number);
    // Vikram Samvat advances at Chaitra Shukla Pratipada (approx late March / April)
    const beforeNewYear = m < 3 || (m === 3 && paksha === "Krishna Paksha");
    const vikramSamvat = beforeNewYear ? y + 56 : y + 57;

    // Rahu Kaal (1/8 of actual local daylight)
    const daylightMs = sunsetDate.getTime() - sunriseDate.getTime();
    const slot = RAHU_KAAL_SLOT[weekdayNum] ?? 2;
    const rahuStart = new Date(sunriseDate.getTime() + ((slot - 1) / 8) * daylightMs);
    const rahuEnd = new Date(sunriseDate.getTime() + (slot / 8) * daylightMs);

    // Auto-detected lunar observances from real Tithi
    let observance: string | undefined;
    if (tithiIdx === 10 || tithiIdx === 25) observance = "Ekadashi Vrat";
    else if (tithiIdx === 14) observance = "Purnima (Full Moon)";
    else if (tithiIdx === 29) observance = "Amavasya (New Moon)";
    else if (tithiIdx === 12 || tithiIdx === 27) observance = "Pradosh Vrat";

    // Touch ephemerisService import so engine stays unified
    void ephemerisService.getEngineInfo();

    return {
      date: dateStr,
      location,
      vara,
      sunrise: fmtLocalTime(sunriseObj?.date ?? null, location.timezone),
      sunset: fmtLocalTime(sunsetObj?.date ?? null, location.timezone),
      moonrise: fmtLocalTime(moonriseObj?.date ?? null, location.timezone),
      moonset: fmtLocalTime(moonsetObj?.date ?? null, location.timezone),
      tithi: {
        index: tithiIdx,
        name: TITHI_NAMES[tithiIdx],
        paksha,
        endsAt: fmtLocalTime(tithiEnd, location.timezone),
      },
      nakshatra: {
        index: nakInfo.index,
        name: nakInfo.name,
        lord: nakInfo.lordLabel,
        endsAt: fmtLocalTime(nakEnd, location.timezone),
      },
      yoga: {
        index: yogaIdx,
        name: YOGA_NAMES[yogaIdx],
      },
      karana,
      amantaMonth,
      purnimantaMonth,
      vikramSamvat,
      rahuKaal: `${fmtLocalTime(rahuStart, location.timezone)} – ${fmtLocalTime(rahuEnd, location.timezone)}`,
      observance,
    };
  }

  calculateMonth(year: number, month: number, location: PanchangLocation): DailyPanchang[] {
    const daysInMonth = new Date(year, month, 0).getDate();
    const results: DailyPanchang[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      results.push(this.calculateDaily(ds, location));
    }
    return results;
  }
}

export const panchangService = new PanchangService();
