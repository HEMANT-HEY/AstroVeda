"use client";

import type { ChartOccupant, DivisionalChartData } from "@/lib/astrology/DivisionalChartService";
import { ZODIAC_DATA } from "@/lib/astrology/NakshatraService";
import type { VedicPlanetId } from "@/lib/astrology/types";

interface KundliChartSVGProps {
  chart: DivisionalChartData;
  style: "north" | "south";
  selectedHouse: number | null;
  selectedPlanet: VedicPlanetId | null;
  onSelectHouse: (house: number) => void;
  onSelectPlanet: (planet: VedicPlanetId) => void;
}

// North Indian polygon geometry in 400x400 viewBox for houses 1..12
const NORTH_HOUSES: Array<{
  house: number;
  points: string;
  cx: number;
  cy: number;
  signX: number;
  signY: number;
}> = [
  { house: 1, points: "200,200 100,100 200,0 300,100", cx: 200, cy: 96, signX: 200, signY: 168 },
  { house: 2, points: "0,0 200,0 100,100", cx: 100, cy: 40, signX: 100, signY: 82 },
  { house: 3, points: "0,0 100,100 0,200", cx: 42, cy: 100, signX: 82, signY: 106 },
  { house: 4, points: "0,200 100,100 200,200 100,300", cx: 98, cy: 200, signX: 168, signY: 205 },
  { house: 5, points: "0,200 100,300 0,400", cx: 42, cy: 300, signX: 82, signY: 304 },
  { house: 6, points: "0,400 100,300 200,400", cx: 100, cy: 360, signX: 100, signY: 326 },
  { house: 7, points: "200,200 100,300 200,400 300,300", cx: 200, cy: 304, signX: 200, signY: 238 },
  { house: 8, points: "200,400 300,300 400,400", cx: 300, cy: 360, signX: 300, signY: 326 },
  { house: 9, points: "400,400 300,300 400,200", cx: 358, cy: 300, signX: 318, signY: 304 },
  { house: 10, points: "200,200 300,100 400,200 300,300", cx: 302, cy: 200, signX: 232, signY: 205 },
  { house: 11, points: "400,200 300,100 400,0", cx: 358, cy: 100, signX: 318, signY: 106 },
  { house: 12, points: "400,0 300,100 200,0", cx: 300, cy: 40, signX: 300, signY: 82 },
];

// South Indian fixed sign grid positions (row, col) on 4x4 grid (0..3)
const SOUTH_SIGN_CELLS: Array<{ signIndex: number; col: number; row: number }> = [
  { signIndex: 11, col: 0, row: 0 }, // Pisces
  { signIndex: 0, col: 1, row: 0 },  // Aries
  { signIndex: 1, col: 2, row: 0 },  // Taurus
  { signIndex: 2, col: 3, row: 0 },  // Gemini
  { signIndex: 3, col: 3, row: 1 },  // Cancer
  { signIndex: 4, col: 3, row: 2 },  // Leo
  { signIndex: 5, col: 3, row: 3 },  // Virgo
  { signIndex: 6, col: 2, row: 3 },  // Libra
  { signIndex: 7, col: 1, row: 3 },  // Scorpio
  { signIndex: 8, col: 0, row: 3 },  // Sagittarius
  { signIndex: 9, col: 0, row: 2 },  // Capricorn
  { signIndex: 10, col: 0, row: 1 }, // Aquarius
];

function renderOccupantsList(
  occupants: ChartOccupant[],
  cx: number,
  cy: number,
  selectedPlanet: VedicPlanetId | null,
  onSelectPlanet: (planet: VedicPlanetId) => void
) {
  if (occupants.length === 0) return null;
  const cols = occupants.length > 3 ? 2 : 1;
  const rows = Math.ceil(occupants.length / cols);
  const xSpacing = 28;
  const ySpacing = 16;

  return occupants.map((occ, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = cx + (col - (cols - 1) / 2) * xSpacing;
    const y = cy + (row - (rows - 1) / 2) * ySpacing;
    const isPlanet = occ.id !== "lagna";
    const isActive = isPlanet && selectedPlanet === occ.id;

    return (
      <text
        key={`${occ.id}-${idx}`}
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={occ.id === "lagna" ? 13 : 12.5}
        fontWeight={isActive || occ.id === "lagna" ? "700" : "600"}
        fill={
          occ.id === "lagna"
            ? "#F5C76A"
            : isActive
              ? "#FFFFFF"
              : "#48D9E8"
        }
        className={isPlanet ? "cursor-pointer transition-opacity hover:opacity-80" : ""}
        onClick={(e) => {
          if (isPlanet) {
            e.stopPropagation();
            onSelectPlanet(occ.id as VedicPlanetId);
          }
        }}
      >
        {occ.label}
        {occ.isRetrograde ? "*" : ""}
      </text>
    );
  });
}

export default function KundliChartSVG({
  chart,
  style,
  selectedHouse,
  selectedPlanet,
  onSelectHouse,
  onSelectPlanet,
}: KundliChartSVGProps) {
  if (style === "north") {
    return (
      <svg
        viewBox="0 0 400 400"
        className="mx-auto aspect-square w-full max-w-[420px] select-none rounded-2xl border border-[#F5C76A]/45 bg-[#090B24]/90 p-1 shadow-[0_12px_40px_rgba(4,5,20,0.65)] print:border-black print:bg-white"
        role="img"
        aria-label={`${chart.title} North Indian chart`}
      >
        {NORTH_HOUSES.map((h) => {
          const signIndex = (chart.ascSignIndex + h.house - 1) % 12;
          const occupants = chart.occupants.filter((o) => o.house === h.house);
          const isSelected = selectedHouse === h.house;

          return (
            <g
              key={h.house}
              onClick={() => onSelectHouse(h.house)}
              className="cursor-pointer"
            >
              <polygon
                points={h.points}
                fill={
                  isSelected
                    ? "rgba(245, 199, 106, 0.14)"
                    : "rgba(16, 21, 53, 0.55)"
                }
                stroke="#F5C76A"
                strokeWidth="1.25"
                strokeOpacity="0.65"
                className="transition-colors hover:fill-[#25205B]/70"
              />
              {/* Rashi number (1..12) */}
              <text
                x={h.signX}
                y={h.signY}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="11"
                fill="#B9B4D5"
                opacity="0.88"
              >
                {signIndex + 1}
              </text>
              {renderOccupantsList(
                occupants,
                h.cx,
                h.cy,
                selectedPlanet,
                onSelectPlanet
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  // South Indian Square Chart
  return (
    <svg
      viewBox="0 0 400 400"
      className="mx-auto aspect-square w-full max-w-[420px] select-none rounded-2xl border border-[#F5C76A]/45 bg-[#090B24]/90 p-1 shadow-[0_12px_40px_rgba(4,5,20,0.65)] print:border-black print:bg-white"
      role="img"
      aria-label={`${chart.title} South Indian chart`}
    >
      {/* Center label block */}
      <rect
        x="100"
        y="100"
        width="200"
        height="200"
        fill="rgba(16, 21, 53, 0.85)"
        stroke="#F5C76A"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <text
        x="200"
        y="188"
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill="#F5C76A"
      >
        {chart.code}
      </text>
      <text
        x="200"
        y="212"
        textAnchor="middle"
        fontSize="11"
        fill="#B9B4D5"
      >
        {chart.ascSignName}
      </text>

      {SOUTH_SIGN_CELLS.map((cell) => {
        const x = cell.col * 100;
        const y = cell.row * 100;
        const house = ((cell.signIndex - chart.ascSignIndex + 12) % 12) + 1;
        const occupants = chart.occupants.filter((o) => o.signIndex === cell.signIndex);
        const isAsc = cell.signIndex === chart.ascSignIndex;
        const isSelected = selectedHouse === house;

        return (
          <g
            key={cell.signIndex}
            onClick={() => onSelectHouse(house)}
            className="cursor-pointer"
          >
            <rect
              x={x}
              y={y}
              width="100"
              height="100"
              fill={
                isSelected
                  ? "rgba(245, 199, 106, 0.14)"
                  : "rgba(16, 21, 53, 0.55)"
              }
              stroke="#F5C76A"
              strokeWidth="1.25"
              strokeOpacity="0.65"
              className="transition-colors hover:fill-[#25205B]/70"
            />
            {isAsc && (
              <line
                x1={x}
                y1={y + 18}
                x2={x + 18}
                y2={y}
                stroke="#F5C76A"
                strokeWidth="2"
              />
            )}
            <text
              x={x + 8}
              y={y + 14}
              fontSize="9.5"
              fill="#B9B4D5"
              opacity="0.82"
            >
              {ZODIAC_DATA[cell.signIndex].sanskrit} ({house})
            </text>
            {renderOccupantsList(
              occupants,
              x + 50,
              y + 58,
              selectedPlanet,
              onSelectPlanet
            )}
          </g>
        );
      })}
    </svg>
  );
}
