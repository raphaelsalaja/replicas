"use client";

import { Field } from "@replicas/ui";

export default function FieldDemo() {
  return (
    <Field.Root validationMode="onBlur" style={{ width: 280 }}>
      <Field.Label>Team name</Field.Label>
      <Field.Control required placeholder="Engineering" />
      <Field.Error match="valueMissing">Enter a name for the team</Field.Error>
      <Field.Description>Shown in the sidebar and in team pickers.</Field.Description>
    </Field.Root>
  );
}
