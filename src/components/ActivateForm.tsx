"use client";
import { SyntheticEvent, useState} from "react";
import Link from "next/link";

export default function ActivateForm() {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const token = new URLSearchParams(window.location.hash.slice(1)).get("token");
    if (!token) { setMessage("Nedostaje aktivacioni token."); return; }
    setPending(true);
    try {
      const response = await fetch("/api/auth/activate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await response.json();
      setMessage(data.message ?? "Neočekivan odgovor.");
      if (response.ok) window.history.replaceState(null, "", "/activate");
    } catch { setMessage("Greška pri komunikaciji."); }
    finally { setPending(false); }
  }
  return <><form onSubmit={submit}>
    <button disabled={pending}>Potvrdi aktivaciju naloga</button>
    <p role="status">{message}</p>
  </form><Link href="/login">Prijava</Link></>;
}
