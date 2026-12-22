import { AlertDialog, Banner, Button, InputGroup } from "@replicas/ui";

// What each Polaris harness element holds, rebuilt from the replicas' own parts.

const icon = (d: string) => (
  <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden>
    <path fill="currentColor" fillRule="evenodd" d={d} />
  </svg>
);

// A filled circle with a tick cut out of it, and one with an exclamation mark cut out.
const ticked = icon(
  "M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1ZM4.72 8.78l2 2 .58.22.54-.29 3.5-4.5a.75.75 0 0 0-1.18-.92L7.18 9.12 5.78 7.72a.75.75 0 0 0-1.06 1.06Z",
);
const alerted = icon("M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1Zm0 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm0-6a.75.75 0 0 0-.75.75v3.5a.75.75 0 0 0 1.5 0v-3.5A.75.75 0 0 0 8 4Z");

const banner = (variant: string, glyph: typeof ticked, title: string, description: string) => () => (
  <Banner.Root variant={variant} style={{ width: "100%" }}>
    <Banner.Icon>{glyph}</Banner.Icon>
    <Banner.Content>
      <Banner.Title>{title}</Banner.Title>
      <Banner.Description>{description}</Banner.Description>
    </Banner.Content>
  </Banner.Root>
);

export const SuccessBannerSpecimen = banner("success", ticked, "Payment captured", "The payment was captured.");
export const WarningBannerSpecimen = banner("warning", alerted, "Shipping rates", "Some rates could not load.");
export const CriticalBannerSpecimen = banner("critical", alerted, "Failed", "The store could not be saved.");

export const InputGroupSpecimen = () => (
  <InputGroup.Root>
    <InputGroup.Addon>≈</InputGroup.Addon>
    <InputGroup.Input aria-label="Weight" />
    <InputGroup.Addon>kg</InputGroup.Addon>
  </InputGroup.Root>
);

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
