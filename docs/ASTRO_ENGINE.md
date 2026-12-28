# AstroVeda Astronomical Calculation Engine

## 1. Ephemeris Licensing Evaluation

### Swiss Ephemeris (Astrodienst AG)
- **AGPL-3.0 (Free)**: Under AGPL Section 13, running Swiss Ephemeris on a server for a web app or SaaS requires open-sourcing the entire application codebase.
- **Commercial License**: One-time fee of **CHF 700** from Astrodienst AG for closed-source apps and SaaS platforms (no royalties, does not permit operating a public third-party astrology API).

### Selected Engine: `astronomy-engine` (MIT License)
- **License**: MIT License — 100% free and permissive for commercial and closed-source websites, SaaS, and APIs.
- **Runtime**: Pure TypeScript/JavaScript with zero native C++ bindings (runs reliably on Windows, Linux, Vercel, and serverless environments).
- **Standards**: VSOP87 / ELP2000-82B geocentric apparent ecliptic longitudes (typically ~1–2 arcminute accuracy for Sun, Moon, and classical planets).
- **Upgrade Path**: Wrapped cleanly behind `EphemerisService` (`src/lib/astrology/EphemerisService.ts`) so a commercially licensed Swiss Ephemeris backend can be swapped in later without modifying any UI or downstream service.

---

## 2. Engine Architecture (`src/lib/astrology/`)

| Module | Responsibility |
| --- | --- |
| `types.ts` | Shared TypeScript interfaces & `DEFAULT_CALCULATION_CONFIG` |
| `AyanamsaService.ts` | Lahiri (Chitrapaksha), KP, and Raman ayanamsa formulas, Julian Day (UT), and DST-aware IANA local-to-UTC conversion |
| `EphemerisService.ts` | Geocentric tropical longitudes via `astronomy-engine`, daily motion/retrograde detection, GAST, and Meeus Mean Lunar Node (Rahu/Ketu) |
| `AscendantService.ts` | Eastern-horizon Ascendant (Lagna) from LST, latitude, and mean obliquity; Whole-Sign & Equal house assignment |
| `NakshatraService.ts` | Zodiac sign (0–11), degree in sign (`DD° MM' SS"`), 27 Nakshatras, lord, and Pada (1–4) |
| `PlanetaryPositionService.ts` | Complete `PlanetPosition[]` records for all 9 Navgrahas |
| `DashaService.ts` | 120-year Vimshottari Mahadasha and Antardasha timeline from exact Moon Nakshatra balance |
| `BirthChartService.ts` | Orchestrates all modules into `CalculatedBirthChart` |
| `/api/kundli/calculate` | Server-side Next.js POST route validating input and executing calculations |

---

## 3. Default Configuration

- **Zodiac Mode**: `sidereal` (configurable: `sidereal` | `tropical`)
- **Ayanamsa**: `lahiri` (configurable: `lahiri` | `kp` | `raman`)
- **House System**: `whole-sign` (configurable: `whole-sign` | `equal`)
- **Lunar Nodes**: Mean Ascending/Descending Nodes (Meeus Eq. 47.7)

---

## 4. Verification

Run the independent verification suite:
```bash
npx tsx scripts/verify-astro-engine.ts
```

Note: This suite validates astronomical invariants, J2000.0 epoch values, leap years, IST, EDT/EST, BST, Rahu–Ketu 180° opposition, retrograde flags, and house/Pada bounds. Before production launch of paid astrology services, cross-check additional historical charts against an independent published ephemeris (such as NASA JPL Horizons or the Indian Astronomical Ephemeris).
