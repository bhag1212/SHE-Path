"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<"personal" | "education" | "account">("personal");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [personal, setPersonal] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [education, setEducation] = useState({
    highestDegree: "",
    institution: "",
    graduationYear: "",
    fieldOfStudy: "",
  });
  const [account, setAccount] = useState({ password: "", confirmPassword: "" });

  function nextStep() {
    if (step === "personal") setStep("education");
    else if (step === "education") setStep("account");
  }
  function prevStep() {
    if (step === "account") setStep("education");
    else if (step === "education") setStep("personal");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (account.password !== account.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (account.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...personal,
          ...education,
          password: account.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }
      router.push("/onboarding");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-stone-50">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-block text-safe-600 font-semibold mb-6">
          ← Safety Radius
        </Link>
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-8">
          <h1 className="text-2xl font-bold text-stone-900">Create account</h1>
          <p className="mt-1 text-stone-600">
            {step === "personal" && "Personal information"}
            {step === "education" && "Education"}
            {step === "account" && "Set your password"}
          </p>

          {step === "personal" && (
            <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Full name *</label>
                <input
                  required
                  value={personal.fullName}
                  onChange={(e) => setPersonal((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={personal.email}
                  onChange={(e) => setPersonal((p) => ({ ...p, email: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={personal.phone}
                  onChange={(e) => setPersonal((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Address</label>
                <input
                  value={personal.address}
                  onChange={(e) => setPersonal((p) => ({ ...p, address: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="Street, area"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">City</label>
                  <input
                    value={personal.city}
                    onChange={(e) => setPersonal((p) => ({ ...p, city: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">State</label>
                  <input
                    value={personal.state}
                    onChange={(e) => setPersonal((p) => ({ ...p, state: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                    placeholder="State"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Pincode</label>
                <input
                  value={personal.pincode}
                  onChange={(e) => setPersonal((p) => ({ ...p, pincode: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="400001"
                />
              </div>
              <button type="submit" className="w-full py-3 rounded-lg bg-safe-600 text-white font-medium hover:bg-safe-700">
                Next: Education
              </button>
            </form>
          )}

          {step === "education" && (
            <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Highest degree</label>
                <select
                  value={education.highestDegree}
                  onChange={(e) => setEducation((p) => ({ ...p, highestDegree: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                >
                  <option value="">Select</option>
                  <option value="High School">High School</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Bachelor's">Bachelor's</option>
                  <option value="Master's">Master's</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Institution</label>
                <input
                  value={education.institution}
                  onChange={(e) => setEducation((p) => ({ ...p, institution: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="School / College name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Year of graduation</label>
                <input
                  value={education.graduationYear}
                  onChange={(e) => setEducation((p) => ({ ...p, graduationYear: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="e.g. 2020"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Field of study</label>
                <input
                  value={education.fieldOfStudy}
                  onChange={(e) => setEducation((p) => ({ ...p, fieldOfStudy: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="e.g. Commerce, Arts, Science"
                />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={prevStep} className="flex-1 py-3 rounded-lg border border-stone-300 text-stone-700 font-medium hover:bg-stone-50">
                  Back
                </button>
                <button type="submit" className="flex-1 py-3 rounded-lg bg-safe-600 text-white font-medium hover:bg-safe-700">
                  Next: Password
                </button>
              </div>
            </form>
          )}

          {step === "account" && (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>
              )}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Password *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={account.password}
                  onChange={(e) => setAccount((a) => ({ ...a, password: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="At least 6 characters"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Confirm password *</label>
                <input
                  type="password"
                  required
                  value={account.confirmPassword}
                  onChange={(e) => setAccount((a) => ({ ...a, confirmPassword: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-safe-500 outline-none"
                  placeholder="Repeat password"
                />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={prevStep} className="flex-1 py-3 rounded-lg border border-stone-300 text-stone-700 font-medium hover:bg-stone-50">
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-lg bg-safe-600 text-white font-medium hover:bg-safe-700 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Creating…
                    </>
                  ) : (
                    "Create account"
                  )}
                </button>
              </div>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-stone-600">
            Already have an account?{" "}
            <Link href="/login" className="text-safe-600 font-medium hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
