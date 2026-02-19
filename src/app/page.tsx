import Link from "next/link";
import { Shield, Clock, MapPin } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="font-semibold text-lg text-safe-600">Safety Radius</span>
          <nav className="flex gap-4">
            <Link
              href="/login"
              className="text-stone-600 hover:text-stone-900 font-medium"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="bg-safe-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-safe-700"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 max-w-2xl leading-tight">
          Jobs that fit your <span className="text-safe-600">safety</span> and your <span className="text-safe-600">time</span>
        </h1>
        <p className="mt-6 text-lg text-stone-600 max-w-xl">
          Set your maximum travel distance and safe working hours. We show only roles that are realistically reachable—no long commutes or late shifts unless you want them.
        </p>

        <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-2xl text-left">
          <div className="flex gap-3 p-4 rounded-xl bg-safe-50 border border-safe-100">
            <MapPin className="w-6 h-6 text-safe-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-stone-900">Safety radius</strong>
              <p className="text-sm text-stone-600 mt-1">Choose how far you can travel (e.g. 2–5 km). Every job shown is within that distance.</p>
            </div>
          </div>
          <div className="flex gap-3 p-4 rounded-xl bg-safe-50 border border-safe-100">
            <Clock className="w-6 h-6 text-safe-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-stone-900">Safe time window</strong>
              <p className="text-sm text-stone-600 mt-1">Set your preferred working hours (e.g. 9 AM–3 PM). We prioritise roles that fit.</p>
            </div>
          </div>
          <div className="flex gap-3 p-4 rounded-xl bg-safe-50 border border-safe-100">
            <Shield className="w-6 h-6 text-safe-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-stone-900">Constraint-first</strong>
              <p className="text-sm text-stone-600 mt-1">We don’t ask you to adjust your life to jobs—we filter jobs to your reality.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4 justify-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-safe-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-safe-700"
          >
            Create free account
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 border border-stone-300 text-stone-700 px-6 py-3 rounded-lg font-medium hover:bg-stone-100"
          >
            I already have an account
          </Link>
        </div>
      </main>

      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        Safety Radius Employment Filter — Hackathon MVP
      </footer>
    </div>
  );
}
