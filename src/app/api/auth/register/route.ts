import { registerSchema } from "@/lib/auth/validation";
import { registerUser } from "@/lib/auth/service";
import { readAuthInput } from "@/lib/http";

export async function POST(req: Request) {
  const input = await readAuthInput(req, registerSchema);
  if (!input.ok) return input.response;

  await registerUser(input.data);

  return Response.json(
    { message: "Registracija obrađena. Pokušajte prijavu." },
    {
      headers: { "Cache-Control": "no-store" },
    },
  );
}
