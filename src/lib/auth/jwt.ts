import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { z } from "zod";

export const ACCESS_TTL = 15 * 60;
const issuer = "resolve";
const audience = "resolve-app";

function secretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret || new TextEncoder().encode(secret).length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 bytes");
  }
  return new TextEncoder().encode(secret);
}

export async function signAccessToken(userId: string) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256", typ: "at+jwt" })
    .setSubject(userId)
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TTL}s`)
    .sign(secretKey());
}

export async function verifyAccessToken(token: string) {
  const key = secretKey();
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"], issuer, audience, typ: "at+jwt",
      requiredClaims: ["sub", "iat", "exp"], maxTokenAge: `${ACCESS_TTL}s`,
    });
    const result = z.uuid().safeParse(payload.sub);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}
