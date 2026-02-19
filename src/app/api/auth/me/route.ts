import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ user: null }, { status: 200 });
  const { password: _, ...rest } = user;
  return NextResponse.json({
    user: {
      ...rest,
      preferences: user.preferences
        ? {
            maxTravelDistanceKm: user.preferences.maxTravelDistanceKm,
            safeWindowStart: user.preferences.safeWindowStart,
            safeWindowEnd: user.preferences.safeWindowEnd,
            homeAddress: user.preferences.homeAddress,
            homeLatitude: user.preferences.homeLatitude,
            homeLongitude: user.preferences.homeLongitude,
            interests: user.preferences.interests,
            experienceYears: user.preferences.experienceYears,
          }
        : null,
    },
  });
}
