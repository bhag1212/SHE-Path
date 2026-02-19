# Safety Radius Employment Filter

A mobility-centred job matching platform that shows only jobs **within your safety radius** and **safe working time window**. Built for hackathon MVP.

## What it does

- **Register** with personal info (name, email, phone, address, city, state, pincode) and **education** (degree, institution, year, field).
- **Onboarding**: set maximum travel distance (1–20 km), safe time window (e.g. 9 AM–3 PM), and optional **home address** for distance filtering.
- **Jobs**: listed from **Adzuna API** (when keys are set) or a **fallback Mumbai-area dataset**. Jobs are filtered so only those within your radius are shown when you have set your address (geocoded via free [geocode.maps.co](https://geocode.maps.co/)).

## Quick start

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## External APIs

### Jobs (optional)

- **Adzuna**: free job listings with location. Sign up at [developer.adzuna.com/signup](https://developer.adzuna.com/signup), then add to `.env`:

```env
ADZUNA_APP_ID=your_app_id
ADZUNA_APP_KEY=your_app_key
ADZUNA_COUNTRY=gb
```

- Without these, the app uses a built-in **fallback list** of sample jobs (Mumbai) so distance filtering still works.

### Location

- **Geocoding**: home address → coordinates uses [geocode.maps.co](https://geocode.maps.co/) (no API key for normal use). Used to compute distance from home to each job.

## Tech stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- SQLite + Prisma (User, UserPreferences)
- Cookie-based session auth (bcrypt for passwords)

## Success metric

**100% of recommended jobs fall within the user-defined safety radius** (and, where data allows, time window). Secondary: reduced drop-off and higher perceived accessibility for mobility-constrained users.
