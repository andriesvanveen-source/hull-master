import { NextResponse } from "next/server";
import { serviceCutoff } from "./lib/serviceAvailability";

export function middleware() {
  if (Date.now() >= serviceCutoff()) {
    return NextResponse.json(
      { error: "Hull Master is discontinued until further notice." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.next();
}

export const config = { matcher: "/api/:path*" };
