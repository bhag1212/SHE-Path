/**
 * Haversine distance in km between two lat/long points.
 */
export function distanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius km
  const p = Math.PI / 180;
  const a =
    0.5 -
    Math.cos((lat2 - lat1) * p) / 2 +
    (Math.cos(lat1 * p) * Math.cos(lat2 * p) * (1 - Math.cos((lon2 - lon1) * p))) / 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export interface GeocodeResult {
  lat: number;
  lon: number;
  display_name?: string;
}

/** Normalize query for Indian locations so geocoders return better results. */
function normalizeAddressForIndia(address: string): string {
  const trimmed = address.trim();
  const lower = trimmed.toLowerCase();
  if (
    lower.includes("india") ||
    lower.includes("indian") ||
    /\b(in)\b/.test(lower)
  )
    return trimmed;
  return `${trimmed}, India`;
}

const FETCH_OPTIONS: RequestInit = {
  headers: {
    "User-Agent": "SafetyRadiusEmploymentFilter/1.0 (hackathon MVP)",
  },
  next: { revalidate: 3600 },
};

/**
 * Try Nominatim (OpenStreetMap) - good for Indian cities/localities.
 */
async function geocodeWithNominatim(query: string): Promise<GeocodeResult | null> {
  const params = new URLSearchParams({
    q: query,
    format: "json",
    limit: "1",
  });
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?${params}`,
      { ...FETCH_OPTIONS }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;
    const first = data[0] as { lat?: string; lon?: string; display_name?: string };
    const lat = parseFloat(first.lat ?? "");
    const lon = parseFloat(first.lon ?? "");
    if (Number.isNaN(lat) || Number.isNaN(lon)) return null;
    return {
      lat,
      lon,
      display_name: first.display_name,
    };
  } catch {
    return null;
  }
}

/**
 * Geocode using geocode.maps.co (primary), then Nominatim (fallback).
 * Appends ", India" when the query doesn't mention a country for better results.
 */
export async function geocodeAddress(address: string): Promise<GeocodeResult | null> {
  const query = normalizeAddressForIndia(address);

  // 1) Try geocode.maps.co
  const paramsMapsCo = new URLSearchParams({
    q: query,
    format: "json",
  });
  try {
    const res = await fetch(
      `https://geocode.maps.co/search?${paramsMapsCo}`,
      FETCH_OPTIONS
    );
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const first = data[0] as { lat?: string; lon?: string; display_name?: string };
        const lat = parseFloat(first.lat ?? "");
        const lon = parseFloat(first.lon ?? "");
        if (!Number.isNaN(lat) && !Number.isNaN(lon))
          return { lat, lon, display_name: first.display_name };
      }
    }
  } catch {
    // ignore and try fallback
  }

  // 2) Fallback: Nominatim (OpenStreetMap) - works well for Indian addresses
  return geocodeWithNominatim(query);
}
