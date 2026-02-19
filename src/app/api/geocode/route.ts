import { NextRequest, NextResponse } from "next/server";
import { geocodeAddress } from "@/lib/geo";

export async function GET(req: NextRequest) {
  const address = req.nextUrl.searchParams.get("address");
  if (!address || address.trim().length < 3) {
    return NextResponse.json(
      { error: "Provide an address query (min 3 characters)" },
      { status: 400 }
    );
  }
  const result = await geocodeAddress(address.trim());
  if (!result) {
    return NextResponse.json({ error: "Address could not be geocoded" }, { status: 404 });
  }
  return NextResponse.json({
    lat: result.lat,
    lon: result.lon,
    display_name: result.display_name,
  });
}
