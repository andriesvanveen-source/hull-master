import { NextResponse } from "next/server";
import { serviceCutoff } from "./lib/serviceAvailability";

export function middleware() {
  if (Date.now() >= serviceCutoff()) {
    return NextResponse.json(
      { error: "Hull Master access is suspended pending subscription renewal." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.next();
}

export const config = { matcher: "/api/:path*" };
