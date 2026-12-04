import { redirect } from "next/navigation";
import { getActor } from "@/lib/auth/current-user";

export default async function Dashboard() {
  const actor = await getActor();
  if (!actor) redirect("/login");
  return <>
    <h1>Dashboard</h1>
    <p>{actor.email} — {actor.role}</p>
    <form action="/api/auth/logout" method="post"><button>Odjavi se</button></form>
  </>;
}
