import assert from "node:assert/strict";
import { birthChartService } from "../src/lib/astrology/BirthChartService";
import type { BirthDetails } from "../src/types/birthDetails";

function angleDiff(a: number, b: number): number {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

async function runTests() {
  console.log("=== AstroVeda Phase 05 Astronomical Engine Verification ===\n");

  // 1. J2000.0 Epoch check (UTC)
  const j2000: BirthDetails = {
    birthDate: "2000-01-01",
    birthHour: 12,
    birthMinute: 0,
    birthSecond: 0,
    city: "London",
    state: "England",
    country: "United Kingdom",
    latitude: 51.4769,
    longitude: 0.0,
    timezone: "UTC",
    submittedAt: "2026-12-28T00:00:00Z",
  };
  const c1 = await birthChartService.calculateChart(j2000);
  assert.equal(c1.utcTimestamp, "2000-01-01T12:00:00.000Z");
  assert.ok(Math.abs(c1.julianDayUT - 2451545.0) < 1e-6, "J2000 JD mismatch");
  assert.ok(Math.abs(c1.ayanamsaDeg - 23.853056) < 0.005, "Lahiri J2000 mismatch");
  console.log("PASS 1: J2000.0 epoch -> JD =", c1.julianDayUT, "| Lahiri =", c1.ayanamsaFormatted);

  // 2. Leap Year + IST check (2000-02-29 06:30 IST = 01:00 UTC)
  const leapIst: BirthDetails = {
    birthDate: "2000-02-29",
    birthHour: 6,
    birthMinute: 30,
    birthSecond: 0,
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    latitude: 28.6139,
    longitude: 77.209,
    timezone: "Asia/Kolkata",
    submittedAt: "2026-12-28T00:00:00Z",
  };
  const c2 = await birthChartService.calculateChart(leapIst);
  assert.equal(c2.utcTimestamp, "2000-02-29T01:00:00.000Z");
  assert.equal(c2.planets.length, 9);
  console.log("PASS 2: Leap year + IST -> UTC =", c2.utcTimestamp, "| Asc =", c2.ascendant.sign.sanskritName, c2.ascendant.sign.formattedDegree);

  // 3. Varanasi reference date (1995-08-15 06:30 IST)
  const varanasi: BirthDetails = {
    birthDate: "1995-08-15",
    birthHour: 6,
    birthMinute: 30,
    birthSecond: 0,
    city: "Varanasi",
    state: "Uttar Pradesh",
    country: "India",
    latitude: 25.3176,
    longitude: 82.9739,
    timezone: "Asia/Kolkata",
    submittedAt: "2026-12-28T00:00:00Z",
  };
  const c3 = await birthChartService.calculateChart(varanasi);
  const sun = c3.planets.find((p) => p.id === "surya")!;
  const moon = c3.planets.find((p) => p.id === "chandra")!;
  const rahu = c3.planets.find((p) => p.id === "rahu")!;
  const ketu = c3.planets.find((p) => p.id === "ketu")!;

  assert.equal(sun.isRetrograde, false, "Sun cannot be retrograde");
  assert.equal(moon.isRetrograde, false, "Moon cannot be retrograde");
  assert.equal(rahu.isRetrograde, true, "Rahu must be retrograde");
  assert.equal(ketu.isRetrograde, true, "Ketu must be retrograde");
  assert.ok(Math.abs(angleDiff(rahu.longitude, ketu.longitude) - 180) < 0.001, "Ketu must be 180° opposite Rahu");
  assert.equal(sun.sign.sanskritName, "Karka", "Aug 15 sidereal Sun should be in Cancer (Karka)");
  assert.equal(c3.dashas.length, 9, "Should produce 9 Mahadasha cycles");
  console.log(
    `PASS 3: Varanasi 1995-08-15 -> Sun: ${sun.sign.sanskritName} ${sun.sign.formattedDegree}, Moon: ${moon.sign.sanskritName} ${moon.nakshatra.name} P${moon.nakshatra.pada}, Asc: ${c3.ascendant.sign.sanskritName} ${c3.ascendant.sign.formattedDegree}`
  );

  // 4. US Eastern Daylight Time (EDT = UTC-4)
  const nySummer: BirthDetails = {
    birthDate: "2020-07-04",
    birthHour: 12,
    birthMinute: 0,
    birthSecond: 0,
    city: "New York",
    state: "New York",
    country: "United States",
    latitude: 40.7128,
    longitude: -74.006,
    timezone: "America/New_York",
    submittedAt: "2026-12-28T00:00:00Z",
  };
  const c4 = await birthChartService.calculateChart(nySummer);
  assert.equal(c4.utcTimestamp, "2020-07-04T16:00:00.000Z");
  console.log("PASS 4: New York Summer EDT (UTC-4) -> UTC =", c4.utcTimestamp);

  // 5. US Eastern Standard Time (EST = UTC-5)
  const nyWinter: BirthDetails = {
    birthDate: "2020-01-15",
    birthHour: 12,
    birthMinute: 0,
    birthSecond: 0,
    city: "New York",
    state: "New York",
    country: "United States",
    latitude: 40.7128,
    longitude: -74.006,
    timezone: "America/New_York",
    submittedAt: "2026-12-28T00:00:00Z",
  };
  const c5 = await birthChartService.calculateChart(nyWinter);
  assert.equal(c5.utcTimestamp, "2020-01-15T17:00:00.000Z");
  console.log("PASS 5: New York Winter EST (UTC-5) -> UTC =", c5.utcTimestamp);

  // 6. UK British Summer Time (BST = UTC+1)
  const londonSummer: BirthDetails = {
    birthDate: "2024-06-21",
    birthHour: 12,
    birthMinute: 0,
    birthSecond: 0,
    city: "London",
    state: "England",
    country: "United Kingdom",
    latitude: 51.5072,
    longitude: -0.1276,
    timezone: "Europe/London",
    submittedAt: "2026-12-28T00:00:00Z",
  };
  const c6 = await birthChartService.calculateChart(londonSummer);
  assert.equal(c6.utcTimestamp, "2024-06-21T11:00:00.000Z");
  console.log("PASS 6: London Summer BST (UTC+1) -> UTC =", c6.utcTimestamp);

  // 7. Configurable Ayanamsa check (KP and Raman differ properly from Lahiri)
  const cKP = await birthChartService.calculateChart(j2000, { ayanamsaSystem: "kp" });
  const cRaman = await birthChartService.calculateChart(j2000, { ayanamsaSystem: "raman" });
  assert.ok(cKP.ayanamsaDeg < c1.ayanamsaDeg, "KP ayanamsa < Lahiri");
  assert.ok(cRaman.ayanamsaDeg < cKP.ayanamsaDeg, "Raman ayanamsa < KP");
  console.log(
    `PASS 7: Configurable Ayanamsa -> Lahiri ${c1.ayanamsaDeg.toFixed(4)}° | KP ${cKP.ayanamsaDeg.toFixed(4)}° | Raman ${cRaman.ayanamsaDeg.toFixed(4)}°`
  );

  // 8. House range invariant (every planet in houses 1..12)
  for (const p of c3.planets) {
    assert.ok(p.house >= 1 && p.house <= 12, `Invalid house for ${p.id}`);
    assert.ok(p.nakshatra.pada >= 1 && p.nakshatra.pada <= 4, `Invalid pada for ${p.id}`);
    assert.ok(p.longitude >= 0 && p.longitude < 360, `Invalid longitude for ${p.id}`);
  }
  console.log("PASS 8: All 9 planetary house (1-12), Pada (1-4), and longitude [0,360) invariants passed.");

  console.log("\nALL 8 ASTRONOMICAL ENGINE CHECKS PASSED!");
}

runTests().catch((err) => {
  console.error("TEST FAILED:", err);
  process.exit(1);
});
