import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/auth/validation";
import { authenticateUser } from "@/lib/auth/service";
import { signAccessToken } from "@/lib/auth/jwt";
import { ACCESS_COOKIE, accessCookieOptions } from "@/lib/auth/cookies";
import { jsonError, readAuthInput } from "@/lib/http";

export async function POST(req: Request) {
  const input = await readAuthInput(req, loginSchema);
  if (!input.ok) return input.response;

  const user = await authenticateUser(input.data);
  if (!user) return jsonError("Invalid credentials", 401);

  const token = await signAccessToken(user.id);
  const response = NextResponse.json({ message: "OK" }, {
    headers: { "Cache-Control": "no-store" },
  });
  response.cookies.set(ACCESS_COOKIE, token, accessCookieOptions());
  return response;
}
