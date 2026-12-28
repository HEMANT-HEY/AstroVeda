import { NextResponse } from "next/server";
import { validateBirthDetails, type BirthDetailsFormValues } from "@/types/birthDetails";
import { birthChartService } from "@/lib/astrology/BirthChartService";
import { calculateAshtakoota } from "@/lib/astrology/KundliMatchingService";

function toFormValues(raw: Record<string, unknown>): BirthDetailsFormValues {
  return {
    fullName: String(raw?.fullName ?? ""),
    gender: (raw?.gender ?? "") as BirthDetailsFormValues["gender"],
    birthDate: String(raw?.birthDate ?? ""),
    birthHour: raw?.birthHour !== undefined ? String(raw.birthHour) : "",
    birthMinute: raw?.birthMinute !== undefined ? String(raw.birthMinute) : "",
    birthSecond: raw?.birthSecond !== undefined ? String(raw.birthSecond) : "",
    city: String(raw?.city ?? ""),
    state: String(raw?.state ?? ""),
    country: String(raw?.country ?? ""),
    latitude: raw?.latitude !== undefined ? String(raw.latitude) : "",
    longitude: raw?.longitude !== undefined ? String(raw.longitude) : "",
    timezone: String(raw?.timezone ?? ""),
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const boyValidation = validateBirthDetails(toFormValues(body?.boy ?? {}));
    const girlValidation = validateBirthDetails(toFormValues(body?.girl ?? {}));

    if (!boyValidation.valid || !boyValidation.data) {
      return NextResponse.json(
        { error: "Invalid Boy's birth details.", fields: boyValidation.errors },
        { status: 400 }
      );
    }

    if (!girlValidation.valid || !girlValidation.data) {
      return NextResponse.json(
        { error: "Invalid Girl's birth details.", fields: girlValidation.errors },
        { status: 400 }
      );
    }

    const [boyChart, girlChart] = await Promise.all([
      birthChartService.calculateChart(boyValidation.data),
      birthChartService.calculateChart(girlValidation.data),
    ]);

    const report = calculateAshtakoota(boyChart, girlChart);
    return NextResponse.json(report, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Unable to calculate Kundli matching.",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
