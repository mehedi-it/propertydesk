import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.user) {
      return NextResponse.json({ authenticated: false });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: session.user.id,
        name: session.user.name,
        role: session.user.role,
        mobile: session.user.mobile,
        status: session.user.account_status,
      },
    });
  } catch (error) {
    return NextResponse.json({ authenticated: false });
  }
}
