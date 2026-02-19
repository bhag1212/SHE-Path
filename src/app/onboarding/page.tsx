"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, MapPin } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [maxTravelDistanceKm, setMaxTravelDistanceKm] = useState(5);
  const [safeWindowStart, setSafeWindowStart] = useState("09:00");
  const [safeWindowEnd, setSafeWindowEnd] = useState("15:00");
  const [homeAddress, setHomeAddress] = useState("");
  const [interests, setInterests] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [geocodeStatus, setGeocodeStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [addressError, setAddressError] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (!data.user) router.replace("/login");
        else {
          setCheckingAuth(false);
          const p = data.user.preferences;
          if (p) {
            setMaxTravelDistanceKm(p.maxTravelDistanceKm ?? 5);
            setSafeWindowStart(p.safeWindowStart ?? "09:00");
            setSafeWindowEnd(p.safeWindowEnd ?? "15:00");
            setHomeAddress(p.homeAddress ?? "");
            setInterests(p.interests ?? "");
            setExperienceYears(p.experienceYears ?? "");
          }
        }
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  function isExactAddress(val: string): boolean {
    const t = val.trim();
    if (t.length < 5) return false;
    if (!t.includes(",")) return false;
    return t.split(/[,\s]+/).filter(Boolean).length >= 2;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAddressError("");
    setGeocodeStatus("idle");
    const addressTrimmed = homeAddress.trim();

    if (addressTrimmed && !isExactAddress(addressTrimmed)) {
      setAddressError("Please enter your exact area or street with city (e.g. Koramangala, Bangalore). Distance will only work with a specific location.");
      return;
    }

    setLoading(true);
    try {
      let homeLat: number | null = null;
      let homeLon: number | null = null;

      if (addressTrimmed) {
        setGeocodeStatus("loading");
        const geoRes = await fetch(
          `/api/geocode?address=${encodeURIComponent(addressTrimmed)}`
        );
        if (geoRes.ok) {
          const data = await geoRes.json();
          homeLat = data.lat;
          homeLon = data.lon;
          setGeocodeStatus("ok");
        } else {
          setGeocodeStatus("error");
          setLoading(false);
          return;
        }
      }

      await fetch("/api/preferences", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          maxTravelDistanceKm,
          safeWindowStart,
          safeWindowEnd,
          interests: interests.trim() || null,
          experienceYears: experienceYears.trim() || null,
          ...(addressTrimmed
            ? { homeAddress: addressTrimmed, homeLatitude: homeLat, homeLongitude: homeLon }
            : { homeAddress: null, homeLatitude: null, homeLongitude: null }),
        }),
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      setGeocodeStatus("error");
    } finally {
      setLoading(false);
    }
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-safe-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-stone-50">
      <div className="w-full max-w-md">
        <Link href="/dashboard" className="inline-block text-safe-600 font-semibold mb-6">
          ← Dashboard
        </Link>
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-8">
          <h1 className="text-2xl font-bold text-stone-900">Set your safety preferences</h1>
          <p className="mt-1 text-stone-600">
            We’ll only show jobs within this distance and time window.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Maximum safe travel distance (km)
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={1}
                  max={20}
                  step={1}
                  value={maxTravelDistanceKm}
                  onChange={(e) => setMaxTravelDistanceKm(Number(e.target.value))}
                  className="flex-1 h-2 rounded-full appearance-none bg-stone-200 accent-safe-600"
                />
                <span className="w-12 text-right font-medium text-stone-900">
                  {maxTravelDistanceKm} km
                </span>
              </div>
              <p className="mt-1 text-xs text-stone-500">
                Jobs farther than this won’t be shown.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Safe working time window
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="block text-xs text-stone-500 mb-1">From</span>
                  <input
                    type="time"
                    value={safeWindowStart}
                    onChange={(e) => setSafeWindowStart(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  />
                </div>
                <div>
                  <span className="block text-xs text-stone-500 mb-1">To</span>
                  <input
                    type="time"
                    value={safeWindowEnd}
                    onChange={(e) => setSafeWindowEnd(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  />
                </div>
              </div>
              <p className="mt-1 text-xs text-stone-500">
                Your preferred working hours (e.g. 9 AM–3 PM).
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Exact home location (for accurate distance)
                </span>
              </label>
              <input
                type="text"
                value={homeAddress}
                onChange={(e) => {
                  setHomeAddress(e.target.value);
                  setGeocodeStatus("idle");
                  setAddressError("");
                }}
                className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                placeholder="e.g. Koramangala 5th Block, Bangalore"
              />
              <p className="mt-1 text-xs text-stone-500">
                Enter area or street + city (e.g. Indiranagar, Bangalore). Distance and “within radius” results only work with an exact location.
              </p>
              {addressError && (
                <p className="mt-2 text-sm text-amber-700 bg-amber-50 p-2 rounded">{addressError}</p>
              )}
              {geocodeStatus === "ok" && (
                <p className="mt-2 text-sm text-green-600">Exact location saved. Distance filtering is on.</p>
              )}
              {geocodeStatus === "error" && (
                <p className="mt-2 text-sm text-red-600">Could not find this address. Try a more specific location.</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Job interests (optional)
              </label>
              <input
                type="text"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                placeholder="e.g. teaching, data entry, admin, reception"
              />
              <p className="mt-1 text-xs text-stone-500">
                We’ll prioritise jobs that match your interests.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Years of experience (optional)
              </label>
              <select
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
              >
                <option value="">Select</option>
                <option value="0-2">0–2 years</option>
                <option value="2-5">2–5 years</option>
                <option value="5+">5+ years</option>
              </select>
              <p className="mt-1 text-xs text-stone-500">
                Helps match you to suitable roles.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-safe-600 text-white font-medium hover:bg-safe-700 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving…
                </>
              ) : (
                "Save and see jobs"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
