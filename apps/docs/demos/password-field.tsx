"use client";

import { PasswordField } from "@replicas/ui";
import { useId } from "react";

export default function PasswordFieldDemo() {
  const id = useId();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 256 }}>
      <label htmlFor={id} style={{ fontSize: "var(--font-size-small)", color: "var(--text-secondary)" }}>
        Password
      </label>
      <PasswordField.Root defaultValue="correct horse">
        <PasswordField.Input id={id} />
        <PasswordField.Toggle />
      </PasswordField.Root>
    </div>
  );
}
