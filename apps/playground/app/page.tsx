import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 32, fontFamily: "system-ui" }}>
      <h1 style={{ fontSize: 16 }}>Replicas</h1>
      <ul>
        <li>
          <Link href="/linear">Linear</Link>
        </li>
      </ul>
    </main>
  );
}
