"use client";

import { Field, Fieldset } from "@replicas/ui";

export default function FieldsetDemo() {
  return (
    <Fieldset.Root style={{ width: 300 }}>
      <Fieldset.Legend>Team details</Fieldset.Legend>
      <Field.Root>
        <Field.Label>Name</Field.Label>
        <Field.Control defaultValue="Engineering" />
      </Field.Root>
      <Field.Root>
        <Field.Label>Identifier</Field.Label>
        <Field.Control defaultValue="ENG" />
        <Field.Description>Used in issue IDs like ENG-123.</Field.Description>
      </Field.Root>
    </Fieldset.Root>
  );
}
