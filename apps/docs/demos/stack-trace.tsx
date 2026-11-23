"use client";

import { StackTrace } from "@replicas/ui";

export default function StackTraceDemo() {
  return (
    <StackTrace.Root defaultOpen style={{ width: "100%", maxWidth: 480 }}>
      <StackTrace.Trigger>Failed: Cannot read properties of undefined (reading 'total')</StackTrace.Trigger>
      <StackTrace.Content>
        <StackTrace.Error type="TypeError">Cannot read properties of undefined (reading 'total')</StackTrace.Error>
        <StackTrace.Frames>
          <StackTrace.Frame name="formatInvoice" location="app/lib/billing.ts:42:31" />
          <StackTrace.Frame name="InvoiceRow" location="app/components/invoice-row.tsx:18:12" />
          <StackTrace.Frame name="renderWithHooks" location="node_modules/react-dom/cjs/react-dom.development.js:14985:18" internal />
          <StackTrace.Frame name="beginWork" location="node_modules/react-dom/cjs/react-dom.development.js:19049:16" internal />
        </StackTrace.Frames>
      </StackTrace.Content>
    </StackTrace.Root>
  );
}
