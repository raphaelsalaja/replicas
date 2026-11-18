"use client";

import { Button, Field, Form } from "@replicas/ui";
import { useState } from "react";

export default function FormDemo() {
  const [created, setCreated] = useState<string | null>(null);

  return (
    <Form style={{ width: 300 }} onFormSubmit={(values) => setCreated(String(values.title))}>
      <Field.Root name="title">
        <Field.Label>Project name</Field.Label>
        <Field.Control required placeholder="Website redesign" />
        <Field.Error match="valueMissing">Add a name to create the project</Field.Error>
      </Field.Root>
      <Field.Root name="team">
        <Field.Label>Team</Field.Label>
        <Field.Control defaultValue="Marketing" />
      </Field.Root>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {created ? <span style={{ flex: 1, color: "var(--text-tertiary)" }}>Created “{created}”</span> : null}
        <Button type="submit" variant="primary" style={{ marginLeft: "auto" }}>
          Create project
        </Button>
      </div>
    </Form>
  );
}
