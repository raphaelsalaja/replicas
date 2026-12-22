import { AlertDialog, Button, } from "@replicas/ui";

// Polaris's small modal: a heading with a close button, the message, then the actions at the end.
export const AlertDialogSpecimen = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger render={<Button>Discard</Button>} />
    <AlertDialog.Popup>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 16px 16px 20px" }}>
        <AlertDialog.Title style={{ flex: 1 }}>Discard changes?</AlertDialog.Title>
        <AlertDialog.Close
          render={
            <Button iconOnly aria-label="Close">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
                <path d="M4.75 4.75l6.5 6.5M4.75 11.25l6.5-6.5" />
              </svg>
            </Button>
          }
        />
      </div>
      <div style={{ padding: "4px 20px" }}>
        <AlertDialog.Description>Changes will be lost.</AlertDialog.Description>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "12px 16px 16px" }}>
        <AlertDialog.Close render={<Button>Cancel</Button>} />
        <AlertDialog.Close render={<Button variant="critical">Discard</Button>} />
      </div>
    </AlertDialog.Popup>
  </AlertDialog.Root>
);
