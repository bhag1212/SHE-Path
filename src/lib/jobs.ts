import { distanceKm } from "./geo";

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  latitude: number | null;
  longitude: number | null;
  description: string;
  salary_min?: number | null;
  salary_max?: number | null;
  contract_type?: string;
  redirect_url: string;
  distance_km?: number;
  /** For matching: e.g. "Healthcare", "IT", "Education", "Admin" */
  category?: string | null;
  /** Preferred qualification: e.g. "High School", "Bachelor's" */
  preferredDegree?: string | null;
  /** Experience range: e.g. "0-2", "2-5", "5+" */
  experienceRange?: string | null;
}

export interface JobFilters {
  maxDistanceKm: number;
  userLat: number | null;
  userLon: number | null;
}

/**
 * Filter jobs by safety radius (distance). Jobs without coords are excluded when user location is set.
 */
export function filterJobsByDistance(
  jobs: JobListing[],
  filters: JobFilters
): JobListing[] {
  const { maxDistanceKm, userLat, userLon } = filters;
  if (userLat == null || userLon == null) {
    return jobs.map((j) => ({ ...j, distance_km: undefined }));
  }
  return jobs
    .filter((j) => {
      if (j.latitude == null || j.longitude == null) return false;
      const d = distanceKm(userLat, userLon, j.latitude, j.longitude);
      return d <= maxDistanceKm;
    })
    .map((j) => ({
      ...j,
      distance_km:
        j.latitude != null && j.longitude != null
          ? Math.round(distanceKm(userLat, userLon, j.latitude, j.longitude) * 10) / 10
          : undefined,
    }));
}

/**
 * Normalize Adzuna API response to our JobListing shape.
 */
export function normalizeAdzunaJob(raw: {
  id: string;
  title: string;
  company?: { display_name?: string };
  location?: { display_name?: string };
  latitude?: number;
  longitude?: number;
  description?: string;
  salary_min?: number;
  salary_max?: number;
  contract_type?: string;
  redirect_url?: string;
}): JobListing {
  return {
    id: String(raw.id),
    title: raw.title ?? "",
    company: raw.company?.display_name ?? "Company",
    location: raw.location?.display_name ?? "",
    latitude: raw.latitude ?? null,
    longitude: raw.longitude ?? null,
    description: raw.description ?? "",
    salary_min: raw.salary_min ?? null,
    salary_max: raw.salary_max ?? null,
    contract_type: raw.contract_type ?? undefined,
    redirect_url: raw.redirect_url ?? "#",
    category: null,
    preferredDegree: null,
    experienceRange: null,
  };
}

export interface UserProfileForMatching {
  fieldOfStudy?: string | null;
  highestDegree?: string | null;
  interests?: string | null;
  experienceYears?: string | null;
}

/** Score 0–3: how well the job matches user's qualification, interests, experience. */
export function jobMatchScore(
  job: JobListing,
  user: UserProfileForMatching
): number {
  if (!user) return 0;
  let score = 0;
  const study = (user.fieldOfStudy ?? "").toLowerCase();
  const degree = (user.highestDegree ?? "").toLowerCase();
  const interests = (user.interests ?? "").toLowerCase().split(/[,;]+/).map((s) => s.trim()).filter(Boolean);
  const jobCat = (job.category ?? "").toLowerCase();
  const jobTitle = (job.title ?? "").toLowerCase();
  const jobDesc = (job.description ?? "").toLowerCase();
  const jobDegree = (job.preferredDegree ?? "").toLowerCase();
  const jobExp = (job.experienceRange ?? "").trim();
  const userExp = (user.experienceYears ?? "").trim();

  if (jobCat && (study.includes(jobCat) || jobCat.includes(study) || degree && jobDegree && degree.includes(jobDegree))) score += 1;
  if (interests.length > 0 && interests.some((i) => jobTitle.includes(i) || jobDesc.includes(i) || jobCat.includes(i))) score += 1;
  if (jobExp && userExp && (jobExp === userExp || jobExp.includes(userExp) || userExp.includes(jobExp))) score += 1;

  return score;
}

/** Sort jobs by match score (highest first), then by distance if present. */
export function sortJobsByMatchAndDistance(
  jobs: JobListing[],
  user: UserProfileForMatching | null
): JobListing[] {
  if (!user) return jobs;
  return [...jobs].sort((a, b) => {
    const sa = jobMatchScore(a, user);
    const sb = jobMatchScore(b, user);
    if (sb !== sa) return sb - sa;
    const da = a.distance_km ?? 9999;
    const db = b.distance_km ?? 9999;
    return da - db;
  });
}
