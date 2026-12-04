import "server-only";
import type { ZodType } from "zod";

export function jsonError(message: string, status: number) {
  return Response.json({ message }, {
    status, headers: { "Cache-Control": "no-store" },
  });
}

export function sameOrigin(req: Request) {
  return !!process.env.APP_ORIGIN &&
    req.headers.get("origin") === process.env.APP_ORIGIN;
}


export async function readAuthInput<T>(req: Request, schema: ZodType<T>) {
  if (!sameOrigin(req)) {
    return { ok: false as const, response: jsonError("Forbidden", 403) };
  }

  const contentType = req.headers.get("content-type")?.split(";")[0].trim();
  if (contentType !== "application/json") {
    return { ok: false as const, response: jsonError("Expected JSON", 415) };
  }
  const raw: unknown = await req.json().catch(() => null);
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false as const, response: jsonError("Invalid input", 400) };
  }
  return { ok: true as const, data: parsed.data };
}
