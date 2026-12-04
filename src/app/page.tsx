import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Resolve</h1>
      <nav>
        <Link href="/register">Registracija</Link>
        <Link href="/login">Prijava</Link>
        <Link href="/dashboard">Dashboard</Link>
      </nav>
      <p>Secure full-stack development</p>
    </>
  );
}
