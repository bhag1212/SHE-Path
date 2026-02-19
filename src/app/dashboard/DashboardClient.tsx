"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Clock,
  Briefcase,
  ExternalLink,
  LogOut,
  Settings,
  Loader2,
  AlertCircle,
} from "lucide-react";

type User = {
  id: string;
  email: string;
  fullName: string;
  preferences: {
    maxTravelDistanceKm: number;
    safeWindowStart: string;
    safeWindowEnd: string;
    homeAddress: string | null;
  } | null;
};

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salary_min?: number | null;
  salary_max?: number | null;
  contract_type?: string;
  redirect_url: string;
  distance_km?: number;
};

type FiltersApplied = {
  maxDistanceKm: number;
  hasExactLocation: boolean;
  safeWindowStart: string;
  safeWindowEnd: string;
};

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${period}`;
}

export default function DashboardClient({ user }: { user: User }) {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filters, setFilters] = useState<FiltersApplied | null>(null);
  const [loading, setLoading] = useState(true);
  const [locationQuery, setLocationQuery] = useState(
    user.preferences?.homeAddress?.split(",")[0] || "Mumbai"
  );

  async function loadJobs() {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/jobs?location=${encodeURIComponent(locationQuery)}`
      );
      const data = await res.json();
      setJobs(data.jobs ?? []);
      setFilters(data.filtersApplied ?? null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
  }, [locationQuery]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const prefs = user.preferences;
  const hasExactLocation = filters?.hasExactLocation ?? false;

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <span className="font-semibold text-lg text-safe-600">Safety Radius</span>
            <span className="ml-3 text-stone-500">Hi, {user.fullName}</span>
          </div>
          <nav className="flex items-center gap-3">
            <Link
              href="/onboarding"
              className="flex items-center gap-2 text-stone-600 hover:text-stone-900"
            >
              <Settings className="w-4 h-4" />
              Preferences
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-stone-600 hover:text-stone-900"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="mb-6 p-4 rounded-xl bg-safe-50 border border-safe-100">
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-safe-600" />
              <strong>Radius:</strong> {filters?.maxDistanceKm ?? prefs?.maxTravelDistanceKm ?? 5} km
              {!hasExactLocation && (
                <Link href="/onboarding" className="text-safe-600 underline ml-1">
                  Set exact location
                </Link>
              )}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-safe-600" />
              <strong>Safe window:</strong>{" "}
              {filters ? formatTime(filters.safeWindowStart) : "9:00 AM"} –{" "}
              {filters ? formatTime(filters.safeWindowEnd) : "3:00 PM"}
            </span>
          </div>
        </div>

        {!hasExactLocation && (
          <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-amber-800">Set your exact location for distance</p>
              <p className="text-sm text-amber-700 mt-1">
                To see jobs within your safety radius and accurate distance, add your <strong>area or street + city</strong> (e.g. Koramangala, Bangalore) in{" "}
                <Link href="/onboarding" className="underline font-medium">Preferences</Link>.
                Until then, we show all jobs for the location you search.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 items-center mb-6">
          <label className="text-sm font-medium text-stone-700">Location for job search:</label>
          <input
            type="text"
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
            placeholder="e.g. Mumbai, London"
            className="px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none w-48"
          />
          <button
            type="button"
            onClick={() => loadJobs()}
            className="px-4 py-2 rounded-lg bg-safe-600 text-white text-sm font-medium hover:bg-safe-700"
          >
            Search
          </button>
        </div>

        <h2 className="text-xl font-bold text-stone-900 mb-4">
          Jobs within your safety radius
        </h2>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-safe-600" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white p-12 text-center text-stone-600">
            <Briefcase className="w-12 h-12 mx-auto mb-4 text-stone-400" />
            <p className="font-medium">No jobs match your filters right now.</p>
            <p className="text-sm mt-1">
              Try a different location or increase your safety radius in Preferences.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {jobs.map((job) => (
              <li
                key={job.id}
                className="rounded-xl border border-stone-200 bg-white p-5 hover:border-safe-200 transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-stone-900">{job.title}</h3>
                    <p className="text-stone-600 text-sm mt-0.5">{job.company}</p>
                  </div>
                  {job.distance_km != null && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-safe-100 text-safe-800 text-sm font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.distance_km} km
                    </span>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-stone-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>
                  {(job.salary_min != null || job.salary_max != null) && (
                    <span>
                      ₹{job.salary_min?.toLocaleString() ?? "?"} – ₹
                      {job.salary_max?.toLocaleString() ?? "?"}
                    </span>
                  )}
                  {job.contract_type && (
                    <span className="capitalize">{job.contract_type.replace("_", " ")}</span>
                  )}
                </div>
                {job.description && (
                  <p className="mt-3 text-sm text-stone-600 line-clamp-2">{job.description}</p>
                )}
                <a
                  href={job.redirect_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-safe-600 font-medium text-sm hover:underline"
                >
                  View job
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
