import { NextResponse } from "next/server";
import { LOCAL_CITIES } from "@/data/geoData";
import { panchangService } from "@/lib/astrology/PanchangService";

function todayInTz(tz: string): string {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return fmt.format(new Date());
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const cityName = searchParams.get("city") ?? "New Delhi";
    const mode = searchParams.get("mode") ?? "day";

    const cityData =
      LOCAL_CITIES.find((c) => c.city.toLowerCase() === cityName.toLowerCase()) ??
      LOCAL_CITIES[0];

    const location = {
      city: cityData.city,
      latitude: cityData.latitude,
      longitude: cityData.longitude,
      timezone: cityData.timezone,
    };

    const dateParam = searchParams.get("date") ?? todayInTz(location.timezone);

    if (mode === "month") {
      const [y, m] = dateParam.split("-").map(Number);
      const days = panchangService.calculateMonth(y, m, location);
      return NextResponse.json({ location, year: y, month: m, days }, { status: 200 });
    }

    const daily = panchangService.calculateDaily(dateParam, location);
    return NextResponse.json(daily, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Unable to calculate Panchang.",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
