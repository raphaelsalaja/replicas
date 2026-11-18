"use client";

import { AlertDialog, Button } from "@replicas/ui";

export default function AlertDialogDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button>Delete project</Button>} />
      <AlertDialog.Popup>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "18px 18.5px 12px" }}>
          <AlertDialog.Title>Delete Website redesign?</AlertDialog.Title>
          <AlertDialog.Description>
            The project, its files and comments will be removed for everyone. This can't be undone.
          </AlertDialog.Description>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: 12 }}>
          <AlertDialog.Close render={<Button>Cancel</Button>} />
          <AlertDialog.Close render={<Button variant="primary">Delete project</Button>} />
        </div>
      </AlertDialog.Popup>
    </AlertDialog.Root>
  );
}
