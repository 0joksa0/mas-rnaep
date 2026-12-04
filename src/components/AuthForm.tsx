"use client";

import { SyntheticEvent, useState} from "react";
import { useRouter } from "next/navigation";

type Props = { mode: "register" | "login" };

export default function AuthForm({ mode }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();

  async function submit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      setMessage(data.message ?? "Neočekivan odgovor.");
      if (response.ok && mode === "login") {
        router.replace("/dashboard");
        router.refresh();
      }
    } catch {
      setMessage("Greška pri komunikaciji sa serverom.");
    } finally {
      setPassword("");
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Email
        <input type="email" value={email} required maxLength={254}
          autoComplete="email" onChange={e => setEmail(e.target.value)} />
      </label>
      <label>Lozinka
        <input type="password" value={password} required maxLength={128}
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          onChange={e => setPassword(e.target.value)} />
      </label>
      <button disabled={pending}>
        {pending ? "Sačekajte..." : mode === "register" ? "Registruj se" : "Prijavi se"}
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
