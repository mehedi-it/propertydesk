import { NextResponse } from "next/server";
import { getCategoryTree } from "@/lib/categories";

export const dynamic = "force-dynamic";

export async function GET() {
  const tree = await getCategoryTree(false);
  return NextResponse.json(
    { categories: tree },
    {
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
