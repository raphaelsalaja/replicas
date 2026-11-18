"use client";

import { Field, Fieldset } from "@replicas/ui";

export default function FieldsetDemo() {
  return (
    <Fieldset.Root style={{ width: 300 }}>
      <Fieldset.Legend>Team details</Fieldset.Legend>
      <Field.Root>
        <Field.Label>Name</Field.Label>
        <Field.Control defaultValue="Marketing" />
      </Field.Root>
      <Field.Root>
        <Field.Label>Handle</Field.Label>
        <Field.Control defaultValue="marketing" />
        <Field.Description>Used in links like example.com/marketing.</Field.Description>
      </Field.Root>
    </Fieldset.Root>
  );
}
