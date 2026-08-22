import { NextRequest, NextResponse } from "next/server";
import { getThanasWithAreas } from "@/lib/locations";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const thanaIdParam = request.nextUrl.searchParams.get("thanaId");
  const data = await getThanasWithAreas(false);

  const areas = thanaIdParam
    ? data.areas.filter((a) => a.thana_id === Number(thanaIdParam))
    : data.areas;

  return NextResponse.json(
    {
      thanas: data.thanas,
      areas,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
