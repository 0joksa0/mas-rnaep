import "server-only";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { verifyAccessToken } from "./jwt";
import { ACCESS_COOKIE } from "./cookies";
import type { Role } from "@/lib/access/roles";

export type Actor = {
  id: string;
  email: string;
  role: Role;
};

export async function getActor(): Promise<Actor | null> {
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!token) return null;

  const userId = await verifyAccessToken(token);
  if (!userId) return null;

  const [user] = await db.select({
    id: users.id, email: users.email, role: users.role,
  }).from(users).where(eq(users.id, userId)).limit(1);

  return user ?? null;
}
