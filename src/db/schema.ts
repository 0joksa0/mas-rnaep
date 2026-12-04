import { pgEnum, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { roles } from "../lib/access/roles";

export const roleEnum = pgEnum("role", roles);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: roleEnum("role").notNull().default("USER"),
});
