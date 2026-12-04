import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { hashPassword, verifyPassword } from "./password";
import type { RegisterInput, LoginInput } from "./validation";

// Javni dummy hash, nije hash lozinke stvarnog korisnika.
const DUMMY_HASH = "$argon2id$v=19$m=19456,t=2,p=1$Y66AWvMtI+zY7mZ724CXvQ$/vjHa3xCKAxHRdXfFI0yRLws5B9S97Os8KIGjc+RZ9U";

export async function registerUser(input: RegisterInput) {
  const passwordHash = await hashPassword(input.password);
  await db.insert(users).values({
    email: input.email,
    passwordHash,
    role: "USER",
  }).onConflictDoNothing({ target: users.email });
}

export async function authenticateUser(input: LoginInput) {
  const [user] = await db.select({
    id: users.id,
    passwordHash: users.passwordHash,
  }).from(users).where(eq(users.email, input.email)).limit(1);

  const valid = await verifyPassword(user?.passwordHash ?? DUMMY_HASH, input.password);
  if (!user || !valid) return null;

  return { id: user.id };
}
