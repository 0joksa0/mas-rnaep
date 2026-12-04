import Link from "next/link";
import RefreshButton from "@/components/RefreshButton";
export default function Refresh() {
  return (
    <>
      <h1>Obnovi pristup</h1>
      <RefreshButton />
      <Link href="/login">Nova prijava</Link>
    </>
  );
}
