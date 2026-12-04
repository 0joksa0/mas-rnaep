import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is missing");

const globalDb = globalThis as typeof globalThis & { pool?: Pool };
const pool = globalDb.pool ?? new Pool({ connectionString: url, max: 5 });
if (process.env.NODE_ENV !== "production") globalDb.pool = pool;

export const db = drizzle(pool);
