import { Button, Dialog, Field, Input, Menu, Select, Toggle, ToggleGroup } from "@replicas/ui";
import { useEffect, useState } from "react";

// What each pro.aave.com example holds, rebuilt from the replicas' own parts.

const upDown = (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--button-fg-3)" }} aria-hidden>
    <path d="M7 13.041L10 15.541L13 13.041" />
    <path d="M13 7L10 4.5L7 7" />
  </svg>
);

// The live site rolls its values over one character at a time, so each stands on its own.
const rolling = (value: string) =>
  (value.startsWith("December") ? ["December", ...value.slice(8)] : [...value]).map((part, index) => (
    <span key={index} style={{ display: "inline-block", whiteSpace: "pre" }}>
      {part}
    </span>
  ));

const picker = (value: string) => (
  <Button variant="quaternary" size="md" style={{ paddingRight: 7 }}>
    <span>{rolling(value)}</span>
    {upDown}
  </Button>
);

export const ButtonSpecimen = () => picker("December 16, 2026");

// The live setting shows the theme the page is in.
function Theme() {
  const [value, setValue] = useState("Light");
  useEffect(() => setValue(document.documentElement.dataset.theme === "dark" ? "Dark" : "Light"), []);
  return (
    <ToggleGroup variant="card" value={[value]} aria-label="Theme">
      {["System", "Light", "Dark"].map((option) => (
        <Toggle key={option} value={option}>
          {option}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

export const ToggleGroupSpecimen = () => <Theme />;

const formats = [
  ["Month / Day / Year", "December 16, 2026"],
  ["Day / Month / Year", "16 December 2026"],
  ["Year - Month - Day", "2026-12-16"],
];

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button variant="quaternary" size="md" />}>December 16, 2026</Menu.Trigger>
    <Menu.Popup>
      {formats.map(([format, example]) => (
        <Menu.Item key={format} shortcut={example}>
          {format}
        </Menu.Item>
      ))}
    </Menu.Popup>
  </Menu.Root>
);

export const SelectSpecimen = () => (
  <Select.Root items={formats.map(([format]) => ({ value: format, label: format }))}>
    <Select.Trigger aria-label="Date Format">
      <Select.Value placeholder="Date Format" />
    </Select.Trigger>
    <Select.Popup>
      {formats.map(([format, example]) => (
        <Select.Item key={format} value={format} shortcut={example}>
          {format}
        </Select.Item>
      ))}
    </Select.Popup>
  </Select.Root>
);

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button />}>Add Address</Dialog.Trigger>
    <Dialog.Popup>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: "24px 28px 28px" }}>
        <div style={{ width: 64, height: 64, borderRadius: 19.2, backgroundColor: "var(--button-bg-4)" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Dialog.Title>Watch Address</Dialog.Title>
          <Dialog.Description style={{ maxWidth: 420 }}>
            Watch any Ethereum address to track positions, transactions, and protocol activity in read-only mode. You won’t be able to perform transactions.
          </Dialog.Description>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", padding: "0 28px" }}>
        <Field.Root style={{ gap: 16 }}>
          <Field.Label>Wallet Address</Field.Label>
          <Field.Control size="lg" placeholder="Search Ethereum address or ENS name" style={{ fontWeight: 500 }} />
        </Field.Root>
        <div style={{ height: 1, marginBlock: 20, backgroundColor: "var(--border-0)" }} />
        <Field.Root style={{ gap: 16 }}>
          <Field.Label>
            Name <span style={{ color: "var(--fg-4)", fontWeight: 400 }}>Optional</span>
          </Field.Label>
          <Field.Control size="lg" placeholder="Wallet Name" style={{ paddingInline: 16 }} />
        </Field.Root>
      </div>
      <div style={{ display: "flex", flexDirection: "row-reverse", gap: 12, padding: "32px 24px 24px" }}>
        <Button variant="primary" size="xl" disabled>
          Watch Address
        </Button>
        <Dialog.Close render={<Button variant="tertiary" size="xl" />}>Cancel</Dialog.Close>
      </div>
    </Dialog.Popup>
  </Dialog.Root>
);

export const InputSpecimen = () => <Input size="lg" placeholder="Wallet Name" style={{ width: 472, paddingInline: 16 }} />;

export const FieldSpecimen = () => (
  <Field.Root style={{ width: "fit-content" }}>
    <Field.Label>Wallet Address</Field.Label>
  </Field.Root>
);
