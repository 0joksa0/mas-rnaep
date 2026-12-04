import { NextResponse } from "next/server";
import { ACCESS_COOKIE, accessCookieOptions } from "@/lib/auth/cookies";
import { jsonError, sameOrigin } from "@/lib/http";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError("Forbidden", 403);

  const response = NextResponse.redirect(new URL("/login", process.env.APP_ORIGIN), 303);
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set(ACCESS_COOKIE, "", { ...accessCookieOptions(), maxAge: 0 });
  return response;
}
