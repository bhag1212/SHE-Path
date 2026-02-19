import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { isExactAddress } from "@/lib/address";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const prefs = user.preferences;
  return NextResponse.json({
    maxTravelDistanceKm: prefs?.maxTravelDistanceKm ?? 5,
    safeWindowStart: prefs?.safeWindowStart ?? "09:00",
    safeWindowEnd: prefs?.safeWindowEnd ?? "15:00",
    homeAddress: prefs?.homeAddress ?? null,
    homeLatitude: prefs?.homeLatitude ?? null,
    homeLongitude: prefs?.homeLongitude ?? null,
    interests: prefs?.interests ?? null,
    experienceYears: prefs?.experienceYears ?? null,
  });
}

export async function PUT(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const {
    maxTravelDistanceKm,
    safeWindowStart,
    safeWindowEnd,
    homeAddress,
    homeLatitude,
    homeLongitude,
    interests,
    experienceYears,
  } = body;

  const data: {
    maxTravelDistanceKm?: number;
    safeWindowStart?: string;
    safeWindowEnd?: string;
    homeAddress?: string | null;
    homeLatitude?: number | null;
    homeLongitude?: number | null;
    interests?: string | null;
    experienceYears?: string | null;
  } = {};

  if (typeof maxTravelDistanceKm === "number" && maxTravelDistanceKm > 0)
    data.maxTravelDistanceKm = Math.min(100, maxTravelDistanceKm);
  if (typeof safeWindowStart === "string") data.safeWindowStart = safeWindowStart;
  if (typeof safeWindowEnd === "string") data.safeWindowEnd = safeWindowEnd;
  if (interests !== undefined) data.interests = interests == null || interests === "" ? null : String(interests).trim();
  if (experienceYears !== undefined) data.experienceYears = experienceYears == null || experienceYears === "" ? null : String(experienceYears).trim();

  if (homeAddress !== undefined) {
    data.homeAddress = homeAddress == null || homeAddress === "" ? null : String(homeAddress).trim();
    if (!isExactAddress(data.homeAddress ?? "")) {
      data.homeLatitude = null;
      data.homeLongitude = null;
    } else if (homeLatitude !== undefined && homeLongitude !== undefined) {
      data.homeLatitude = homeLatitude ?? null;
      data.homeLongitude = homeLongitude ?? null;
    }
  } else if (homeLatitude !== undefined && homeLongitude !== undefined) {
    data.homeLatitude = homeLatitude ?? null;
    data.homeLongitude = homeLongitude ?? null;
  }

  const prefs = await prisma.userPreferences.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      ...data,
    },
    update: data,
  });

  return NextResponse.json({
    maxTravelDistanceKm: prefs.maxTravelDistanceKm,
    safeWindowStart: prefs.safeWindowStart,
    safeWindowEnd: prefs.safeWindowEnd,
    homeAddress: prefs.homeAddress,
    homeLatitude: prefs.homeLatitude,
    homeLongitude: prefs.homeLongitude,
    interests: prefs.interests,
    experienceYears: prefs.experienceYears,
  });
}
