import { NextRequest, NextResponse } from "next/server";

export type WeatherState = "clear" | "rain" | "wind" | "night";

/** WMO codes that read as precipitation: drizzle, rain, snow, showers, thunder. */
const RAIN_CODES = new Set([
  51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86,
  95, 96, 99,
]);

const WINDY_KMH = 20;

/** Pune — dev fallback when Vercel geo headers are absent (localhost). */
const FALLBACK = { lat: 18.52, lon: 73.86 };

function coord(value: string | null, fallback: number): string {
  // Number(null) and Number("") are 0, not NaN — a missing header must
  // not read as valid coordinates (0,0 is a windy patch of Atlantic)
  const n = value === null || value.trim() === "" ? NaN : Number(value);
  // Round to ~11km so nearby visitors share one upstream cache entry
  return (Number.isFinite(n) ? n : fallback).toFixed(1);
}

export async function GET(req: NextRequest) {
  const lat = coord(req.headers.get("x-vercel-ip-latitude"), FALLBACK.lat);
  const lon = coord(req.headers.get("x-vercel-ip-longitude"), FALLBACK.lon);
  const rawCity = req.headers.get("x-vercel-ip-city");
  const city = rawCity ? decodeURIComponent(rawCity) : null;

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=is_day,weather_code,wind_speed_10m`,
      { next: { revalidate: 900 } }
    );
    if (!res.ok) throw new Error(`open-meteo ${res.status}`);
    const data = await res.json();
    const current = data?.current ?? {};

    let state: WeatherState = "clear";
    if (current.is_day === 0) state = "night";
    else if (RAIN_CODES.has(current.weather_code)) state = "rain";
    else if (current.wind_speed_10m >= WINDY_KMH) state = "wind";

    return NextResponse.json(
      { state, city },
      { headers: { "cache-control": "private, max-age=600" } }
    );
  } catch {
    // Weather is decoration — never let it break the page
    return NextResponse.json({ state: "clear" as WeatherState, city: null });
  }
}
