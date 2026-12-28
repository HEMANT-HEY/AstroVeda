import { NextResponse } from "next/server";
import { validateBirthDetails, type BirthDetailsFormValues } from "@/types/birthDetails";
import { birthChartService } from "@/lib/astrology/BirthChartService";
import type { CalculationConfig } from "@/lib/astrology/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawDetails = body?.birthDetails ?? body;
    const config: Partial<CalculationConfig> = body?.config ?? {};

    const formValues: BirthDetailsFormValues = {
      fullName: String(rawDetails?.fullName ?? ""),
      gender: (rawDetails?.gender ?? "") as BirthDetailsFormValues["gender"],
      birthDate: String(rawDetails?.birthDate ?? ""),
      birthHour:
        rawDetails?.birthHour !== undefined ? String(rawDetails.birthHour) : "",
      birthMinute:
        rawDetails?.birthMinute !== undefined
          ? String(rawDetails.birthMinute)
          : "",
      birthSecond:
        rawDetails?.birthSecond !== undefined
          ? String(rawDetails.birthSecond)
          : "",
      city: String(rawDetails?.city ?? ""),
      state: String(rawDetails?.state ?? ""),
      country: String(rawDetails?.country ?? ""),
      latitude:
        rawDetails?.latitude !== undefined ? String(rawDetails.latitude) : "",
      longitude:
        rawDetails?.longitude !== undefined ? String(rawDetails.longitude) : "",
      timezone: String(rawDetails?.timezone ?? ""),
    };

    const validation = validateBirthDetails(formValues);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        {
          error: "Invalid birth details.",
          fields: validation.errors,
        },
        { status: 400 }
      );
    }

    const chart = await birthChartService.calculateChart(
      validation.data,
      config
    );
    return NextResponse.json(chart, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Unable to calculate birth chart.",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
