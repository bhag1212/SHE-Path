import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import {
  filterJobsByDistance,
  normalizeAdzunaJob,
  sortJobsByMatchAndDistance,
  type JobListing,
  type UserProfileForMatching,
} from "@/lib/jobs";
import {
  fallbackJobs,
  filterFallbackJobsByLocation,
  generateJobsForCity,
} from "@/lib/fallback-jobs";
import { geocodeAddress } from "@/lib/geo";
import { distanceKm } from "@/lib/geo";
import { isExactAddress } from "@/lib/address";

/** If search location is farther than this from user's home, we show all jobs in that city (no radius filter). */
const SAME_REGION_KM = 80;

const ADZUNA_BASE = "https://api.adzuna.com/v1/api/jobs";

async function fetchAdzunaJobs(
  country: string,
  appId: string,
  appKey: string,
  where: string,
  page: number = 1,
  perPage: number = 50
): Promise<JobListing[]> {
  const params = new URLSearchParams({
    app_id: appId,
    app_key: appKey,
    results_per_page: String(perPage),
    what: "jobs",
    where: where || "london",
    content_type: "application/json",
  });
  const url = `${ADZUNA_BASE}/${country.toLowerCase()}/search/${page}?${params}`;
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) return [];
  const data = await res.json();
  const results = data?.results ?? [];
  return results.map((r: unknown) => normalizeAdzunaJob(r as Parameters<typeof normalizeAdzunaJob>[0]));
}

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  const searchParams = req.nextUrl.searchParams;
  const locationQuery = searchParams.get("location") || "";
  const useAdzuna =
    process.env.ADZUNA_APP_ID && process.env.ADZUNA_APP_KEY;
  const country = process.env.ADZUNA_COUNTRY || "gb";

  let jobs: JobListing[];
  let searchCenter: { lat: number; lon: number } | null = null;

  if (useAdzuna && locationQuery) {
    jobs = await fetchAdzunaJobs(
      country,
      process.env.ADZUNA_APP_ID!,
      process.env.ADZUNA_APP_KEY!,
      locationQuery,
      1,
      50
    );
    if (locationQuery.trim()) {
      const geo = await geocodeAddress(locationQuery);
      if (geo) searchCenter = { lat: geo.lat, lon: geo.lon };
    }
  } else {
    jobs = filterFallbackJobsByLocation([...fallbackJobs], locationQuery);
    if (jobs.length === 0 && locationQuery.trim()) {
      const geo = await geocodeAddress(locationQuery);
      if (geo) {
        searchCenter = { lat: geo.lat, lon: geo.lon };
        jobs = generateJobsForCity(locationQuery, geo.lat, geo.lon);
      }
    } else if (locationQuery.trim()) {
      const geo = await geocodeAddress(locationQuery);
      if (geo) searchCenter = { lat: geo.lat, lon: geo.lon };
    }
  }

  const prefs = user?.preferences;
  const maxDistanceKm = prefs?.maxTravelDistanceKm ?? 5;
  const homeAddress = prefs?.homeAddress ?? "";
  const userLat = prefs?.homeLatitude ?? null;
  const userLon = prefs?.homeLongitude ?? null;

  const hasExactLocation = isExactAddress(homeAddress) && userLat != null && userLon != null;
  let applyRadiusFilter = hasExactLocation;
  if (applyRadiusFilter && searchCenter) {
    const distFromHomeToSearch = distanceKm(userLat!, userLon!, searchCenter.lat, searchCenter.lon);
    if (distFromHomeToSearch > SAME_REGION_KM) applyRadiusFilter = false;
  }

  const filtered = filterJobsByDistance(jobs, {
    maxDistanceKm,
    userLat: applyRadiusFilter ? userLat : null,
    userLon: applyRadiusFilter ? userLon : null,
  });

  const userProfile: UserProfileForMatching | null = user
    ? {
        fieldOfStudy: user.fieldOfStudy ?? null,
        highestDegree: user.highestDegree ?? null,
        interests: prefs?.interests ?? null,
        experienceYears: prefs?.experienceYears ?? null,
      }
    : null;
  const sorted = sortJobsByMatchAndDistance(filtered, userProfile);

  return NextResponse.json({
    jobs: sorted,
    filtersApplied: {
      maxDistanceKm,
      hasExactLocation,
      safeWindowStart: prefs?.safeWindowStart ?? "09:00",
      safeWindowEnd: prefs?.safeWindowEnd ?? "15:00",
    },
  });
}
