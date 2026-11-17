"use client";

import { AlertDialog, Button } from "@replicas/ui";

export default function AlertDialogDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button>Delete issue</Button>} />
      <AlertDialog.Popup>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "18px 18.5px 12px" }}>
          <AlertDialog.Title>Delete PGD-12?</AlertDialog.Title>
          <AlertDialog.Description>
            The issue, its comments and attachments will be removed for everyone. This can't be undone.
          </AlertDialog.Description>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: 12 }}>
          <AlertDialog.Close render={<Button>Cancel</Button>} />
          <AlertDialog.Close render={<Button variant="primary">Delete issue</Button>} />
        </div>
      </AlertDialog.Popup>
    </AlertDialog.Root>
  );
}
