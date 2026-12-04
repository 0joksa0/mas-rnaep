import { z } from "zod";

const email = z.email().trim().toLowerCase().max(254);

export const registerSchema = z.object({
  email,
  password: z.string().min(5).max(128),
}).strict();

export const loginSchema = z.object({
  email,
  password: z.string().min(1).max(128),
}).strict();

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
