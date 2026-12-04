import { getActor } from "@/lib/auth/current-user";
import { jsonError } from "@/lib/http";
export async function GET() {
  const actor = await getActor();
  if (!actor) return jsonError("Unauthorized", 401);
  return Response.json(actor, { headers: { "Cache-Control": "no-store" } });
}
