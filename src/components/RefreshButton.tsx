"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";


export default function RefreshButton() {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  const router = useRouter();
  async function renew() {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    try {
      const response = await fetch("/api/auth/refresh", { method: "POST" });
      if (response.ok) { router.replace("/dashboard"); router.refresh(); }
      else setMessage("Obnavljanje nije uspelo. Prijavi se ponovo.");
    } catch { setMessage("Greška pri komunikaciji."); }
    finally { busy.current = false; setPending(false); }
  }
  return <><button type="button" disabled={pending} onClick={renew}>Obnovi pristup</button><p role="status">{message}</p></>;
}
