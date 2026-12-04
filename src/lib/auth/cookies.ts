import "server-only";
import { ACCESS_TTL } from "./jwt";

export const ACCESS_COOKIE = "access_token";

export function accessCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.APP_ORIGIN?.startsWith("https://") ?? false,
    sameSite: "lax" as const,
    path: "/",
    maxAge: ACCESS_TTL,
  };
}
