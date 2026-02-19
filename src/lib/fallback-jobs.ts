import type { JobListing } from "./jobs";

/**
 * Fallback job listings when Adzuna API is not configured or for demo.
 * Jobs in Mumbai, Bangalore, and Chennai with lat/long for distance filtering.
 */
export const fallbackJobs: JobListing[] = [
  // —— Mumbai ——
  {
    id: "m1",
    title: "Receptionist",
    company: "City Health Clinic",
    location: "Andheri East, Mumbai",
    latitude: 19.1136,
    longitude: 72.8697,
    description: "Front desk and patient coordination. Day shift.",
    salary_min: 18000,
    salary_max: 25000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Healthcare",
    experienceRange: "0-2",
  },
  {
    id: "m2",
    title: "Data Entry Operator",
    company: "Tech Solutions Pvt Ltd",
    location: "Powai, Mumbai",
    latitude: 19.1197,
    longitude: 72.9081,
    description: "Data entry and basic Excel. Flexible hours within 9–5.",
    salary_min: 15000,
    salary_max: 22000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "IT",
    experienceRange: "0-2",
  },
  {
    id: "m3",
    title: "Teaching Assistant",
    company: "Bright Future School",
    location: "Bandra West, Mumbai",
    latitude: 19.0596,
    longitude: 72.8295,
    description: "Support primary classes. School hours only.",
    salary_min: 20000,
    salary_max: 28000,
    contract_type: "part_time",
    redirect_url: "#",
    category: "Education",
    experienceRange: "0-2",
  },
  {
    id: "m4",
    title: "Customer Support Representative",
    company: "Retail Connect",
    location: "Malad West, Mumbai",
    latitude: 19.1872,
    longitude: 72.8486,
    description: "Phone and email support. 9 AM–4 PM.",
    salary_min: 20000,
    salary_max: 26000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Admin",
    experienceRange: "0-2",
  },
  {
    id: "m5",
    title: "HR Coordinator",
    company: "People First Consulting",
    location: "Bandra Kurla Complex, Mumbai",
    latitude: 19.0596,
    longitude: 72.8656,
    description: "Recruitment support and admin. 9:30 AM–3:30 PM option.",
    salary_min: 28000,
    salary_max: 38000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Admin",
    experienceRange: "2-5",
  },
  // —— Bangalore ——
  {
    id: "b1",
    title: "Receptionist",
    company: "HealthFirst Clinic",
    location: "Koramangala, Bangalore",
    latitude: 12.9352,
    longitude: 77.6245,
    description: "Front desk and patient coordination. Day shift.",
    salary_min: 18000,
    salary_max: 26000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Healthcare",
    experienceRange: "0-2",
  },
  {
    id: "b2",
    title: "Data Entry Operator",
    company: "DataPro Solutions",
    location: "Indiranagar, Bangalore",
    latitude: 12.9784,
    longitude: 77.6408,
    description: "Data entry and basic Excel. 9 AM–5 PM.",
    salary_min: 16000,
    salary_max: 24000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "IT",
    experienceRange: "0-2",
  },
  {
    id: "b3",
    title: "Teaching Assistant",
    company: "Green Valley School",
    location: "HSR Layout, Bangalore",
    latitude: 12.9121,
    longitude: 77.6446,
    description: "Support primary classes. School hours only.",
    salary_min: 22000,
    salary_max: 30000,
    contract_type: "part_time",
    redirect_url: "#",
    category: "Education",
    experienceRange: "0-2",
  },
  {
    id: "b4",
    title: "Customer Support Representative",
    company: "SupportHub India",
    location: "Electronic City, Bangalore",
    latitude: 12.8456,
    longitude: 77.6603,
    description: "Phone and email support. 9 AM–4 PM.",
    salary_min: 22000,
    salary_max: 28000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Admin",
    experienceRange: "0-2",
  },
  {
    id: "b5",
    title: "Content Writer",
    company: "Content Studio",
    location: "Whitefield, Bangalore",
    latitude: 12.9698,
    longitude: 77.7499,
    description: "Blog and social content. Flexible start within 9–5.",
    salary_min: 25000,
    salary_max: 35000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "IT",
    experienceRange: "0-2",
  },
  {
    id: "b6",
    title: "Accounts Assistant",
    company: "FinServe Pvt Ltd",
    location: "Jayanagar, Bangalore",
    latitude: 12.925,
    longitude: 77.5937,
    description: "Tally and basic accounts. 10 AM–5 PM.",
    salary_min: 22000,
    salary_max: 32000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Admin",
    experienceRange: "2-5",
  },
  {
    id: "b7",
    title: "Pharmacy Assistant",
    company: "MedPlus",
    location: "Marathahalli, Bangalore",
    latitude: 12.9592,
    longitude: 77.6974,
    description: "Dispensing and inventory. Day shift only.",
    salary_min: 17000,
    salary_max: 24000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Healthcare",
    experienceRange: "0-2",
  },
  {
    id: "b8",
    title: "Admin Coordinator",
    company: "Office Solutions",
    location: "MG Road, Bangalore",
    latitude: 12.9755,
    longitude: 77.6063,
    description: "Admin and front office. 9:30 AM–3:30 PM option.",
    salary_min: 20000,
    salary_max: 28000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Admin",
    experienceRange: "0-2",
  },
  // —— Chennai ——
  {
    id: "c1",
    title: "Receptionist",
    company: "Care Hospital",
    location: "Tambaram, Chennai",
    latitude: 12.9246,
    longitude: 80.1143,
    description: "Front desk and patient coordination. Day shift.",
    salary_min: 16000,
    salary_max: 24000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Healthcare",
    experienceRange: "0-2",
  },
  {
    id: "c2",
    title: "Data Entry Operator",
    company: "InfoTech Chennai",
    location: "Chrompet, Chennai",
    latitude: 12.9513,
    longitude: 80.1462,
    description: "Data entry and Excel. 9 AM–5 PM.",
    salary_min: 15000,
    salary_max: 22000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "IT",
    experienceRange: "0-2",
  },
  {
    id: "c3",
    title: "Teaching Assistant",
    company: "Chennai Public School",
    location: "Adyar, Chennai",
    latitude: 13.0067,
    longitude: 80.2206,
    description: "Support primary classes. School hours only.",
    salary_min: 20000,
    salary_max: 28000,
    contract_type: "part_time",
    redirect_url: "#",
    category: "Education",
    experienceRange: "0-2",
  },
  {
    id: "c4",
    title: "Customer Support Representative",
    company: "CallServe India",
    location: "T Nagar, Chennai",
    latitude: 13.0418,
    longitude: 80.2341,
    description: "Phone and email support. 9 AM–4 PM.",
    salary_min: 19000,
    salary_max: 26000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Admin",
    experienceRange: "0-2",
  },
  {
    id: "c5",
    title: "Content Writer",
    company: "Digital Chennai",
    location: "Anna Nagar, Chennai",
    latitude: 13.0878,
    longitude: 80.2085,
    description: "Blog and social content. Flexible hours.",
    salary_min: 24000,
    salary_max: 34000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "IT",
    experienceRange: "0-2",
  },
  {
    id: "c6",
    title: "Accounts Assistant",
    company: "Chennai Finance Ltd",
    location: "Velachery, Chennai",
    latitude: 12.9692,
    longitude: 80.2193,
    description: "Tally and basic accounts. 10 AM–5 PM.",
    salary_min: 20000,
    salary_max: 30000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Admin",
    experienceRange: "2-5",
  },
  {
    id: "c7",
    title: "Pharmacy Assistant",
    company: "Apollo Pharmacy",
    location: "Guindy, Chennai",
    latitude: 13.0068,
    longitude: 80.2206,
    description: "Dispensing and inventory. Day shift only.",
    salary_min: 16000,
    salary_max: 22000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Healthcare",
    experienceRange: "0-2",
  },
  {
    id: "c8",
    title: "HR Coordinator",
    company: "Talent First",
    location: "Nungambakkam, Chennai",
    latitude: 13.0604,
    longitude: 80.2426,
    description: "Recruitment support. 9:30 AM–3:30 PM option.",
    salary_min: 26000,
    salary_max: 36000,
    contract_type: "full_time",
    redirect_url: "#",
    category: "Admin",
    experienceRange: "2-5",
  },
];

/** Match user's location search to job location (city name). */
const CITY_ALIASES: Record<string, string[]> = {
  bangalore: ["bangalore", "bengaluru"],
  bengaluru: ["bangalore", "bengaluru"],
  chennai: ["chennai", "madras"],
  madras: ["chennai", "madras"],
  mumbai: ["mumbai", "bombay"],
  bombay: ["mumbai", "bombay"],
};

function locationMatchesQuery(jobLocation: string, locationQuery: string): boolean {
  if (!locationQuery.trim()) return true;
  const q = locationQuery.trim().toLowerCase();
  const loc = jobLocation.toLowerCase();
  if (loc.includes(q)) return true;
  const aliases = CITY_ALIASES[q];
  if (aliases) {
    return aliases.some((a) => loc.includes(a));
  }
  return false;
}

/**
 * Filter fallback jobs by the user's location search (e.g. "Bangalore" → only Bangalore jobs).
 */
export function filterFallbackJobsByLocation(
  jobs: JobListing[],
  locationQuery: string
): JobListing[] {
  if (!locationQuery.trim()) return jobs;
  return jobs.filter((j) => locationMatchesQuery(j.location, locationQuery));
}

/** Curated city names we have detailed jobs for (lowercase). */
const CURATED_CITIES = ["mumbai", "bangalore", "bengaluru", "chennai", "madras", "bombay"];

export function hasCuratedJobsForLocation(locationQuery: string): boolean {
  const q = locationQuery.trim().toLowerCase();
  if (!q) return true;
  return CURATED_CITIES.some((c) => q.includes(c) || c.includes(q));
}

/** Generic job templates for generating listings in any city (with category & experience for matching). */
const JOB_TEMPLATES: Omit<JobListing, "id" | "location" | "latitude" | "longitude">[] = [
  { title: "Receptionist", company: "Local Clinic", description: "Front desk and patient coordination. Day shift.", salary_min: 16000, salary_max: 24000, contract_type: "full_time", redirect_url: "#", category: "Healthcare", preferredDegree: "High School", experienceRange: "0-2" },
  { title: "Data Entry Operator", company: "Office Solutions", description: "Data entry and Excel. 9 AM–5 PM.", salary_min: 15000, salary_max: 22000, contract_type: "full_time", redirect_url: "#", category: "IT", preferredDegree: "High School", experienceRange: "0-2" },
  { title: "Teaching Assistant", company: "School Network", description: "Support primary classes. School hours only.", salary_min: 18000, salary_max: 26000, contract_type: "part_time", redirect_url: "#", category: "Education", preferredDegree: "Bachelor's", experienceRange: "0-2" },
  { title: "Customer Support Representative", company: "Support Hub", description: "Phone and email support. 9 AM–4 PM.", salary_min: 19000, salary_max: 26000, contract_type: "full_time", redirect_url: "#", category: "Admin", preferredDegree: "High School", experienceRange: "0-2" },
  { title: "Content Writer", company: "Digital Media", description: "Blog and social content. Flexible hours.", salary_min: 22000, salary_max: 32000, contract_type: "full_time", redirect_url: "#", category: "IT", preferredDegree: "Bachelor's", experienceRange: "0-2" },
  { title: "Accounts Assistant", company: "Finance Solutions", description: "Tally and basic accounts. 10 AM–5 PM.", salary_min: 20000, salary_max: 30000, contract_type: "full_time", redirect_url: "#", category: "Admin", preferredDegree: "Bachelor's", experienceRange: "2-5" },
  { title: "Pharmacy Assistant", company: "Pharmacy Chain", description: "Dispensing and inventory. Day shift only.", salary_min: 15000, salary_max: 22000, contract_type: "full_time", redirect_url: "#", category: "Healthcare", preferredDegree: "Diploma", experienceRange: "0-2" },
  { title: "HR Coordinator", company: "Talent Partners", description: "Recruitment support. 9:30 AM–3:30 PM option.", salary_min: 24000, salary_max: 34000, contract_type: "full_time", redirect_url: "#", category: "Admin", preferredDegree: "Bachelor's", experienceRange: "2-5" },
  { title: "Admin Executive", company: "Business Services", description: "Admin and front office. Day shift.", salary_min: 18000, salary_max: 26000, contract_type: "full_time", redirect_url: "#", category: "Admin", preferredDegree: "High School", experienceRange: "0-2" },
  { title: "Sales Coordinator", company: "Retail Group", description: "Sales support and coordination. 9 AM–5 PM.", salary_min: 20000, salary_max: 28000, contract_type: "full_time", redirect_url: "#", category: "Admin", preferredDegree: "High School", experienceRange: "0-2" },
  { title: "Back Office Executive", company: "BPO Services", description: "Back office operations. Flexible start.", salary_min: 17000, salary_max: 25000, contract_type: "full_time", redirect_url: "#", category: "IT", preferredDegree: "High School", experienceRange: "0-2" },
  { title: "Front Desk Associate", company: "Hospitality Services", description: "Guest and front desk. Day shift.", salary_min: 16000, salary_max: 24000, contract_type: "full_time", redirect_url: "#", category: "Admin", preferredDegree: "High School", experienceRange: "0-2" },
];

/** Small deterministic offset (km ≈ 0.01 deg) so jobs are spread around the city. */
function offsetForIndex(index: number, axis: "lat" | "lon"): number {
  const sign = (index % 2 === 0 ? 1 : -1) * (axis === "lat" ? (index % 3) - 1 : ((index + 1) % 3) - 1);
  return (sign * (0.02 + (index % 5) * 0.008));
}

/**
 * Generate job listings for any city using its coordinates.
 * Used when the user searches for a city we don't have in our curated list (e.g. Hyderabad, Pune, Delhi).
 */
export function generateJobsForCity(
  cityName: string,
  centerLat: number,
  centerLon: number
): JobListing[] {
  const city = cityName.trim() || "City";
  return JOB_TEMPLATES.map((t, i) => ({
    ...t,
    id: `gen-${city.replace(/\s+/g, "-").toLowerCase()}-${i + 1}`,
    location: cityName.trim(),
    latitude: centerLat + offsetForIndex(i, "lat"),
    longitude: centerLon + offsetForIndex(i, "lon"),
  }));
}
