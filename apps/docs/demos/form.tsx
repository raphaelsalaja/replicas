"use client";

import { Button, Field, Form } from "@replicas/ui";
import { useState } from "react";

export default function FormDemo() {
  const [created, setCreated] = useState<string | null>(null);

  return (
    <Form style={{ width: 300 }} onFormSubmit={(values) => setCreated(String(values.title))}>
      <Field.Root name="title">
        <Field.Label>Issue title</Field.Label>
        <Field.Control required placeholder="Fix login redirect loop" />
        <Field.Error match="valueMissing">Add a title to create the issue</Field.Error>
      </Field.Root>
      <Field.Root name="team">
        <Field.Label>Team</Field.Label>
        <Field.Control defaultValue="Engineering" />
      </Field.Root>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {created ? <span style={{ flex: 1, color: "var(--text-tertiary)" }}>Created “{created}”</span> : null}
        <Button type="submit" variant="primary" style={{ marginLeft: "auto" }}>
          Create issue
        </Button>
      </div>
    </Form>
  );
}
