"use client";

import { Link } from "@replicas/ui";

export default function LinkDemo() {
  return (
    <p style={{ margin: 0 }}>
      Read the <Link href="#">changelog</Link> to see what shipped this week.
    </p>
  );
}
