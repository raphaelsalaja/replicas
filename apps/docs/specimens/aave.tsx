import { Button, Card, DataTable, Dialog, Empty, Field, Input, Menu, Select, Settings, SettingsLayout, Switch, Table, Toggle, ToggleGroup } from "@replicas/ui";
import { type ReactNode, useEffect, useState } from "react";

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

const segmented = (name: string, options: string[], value: string) => (
  <ToggleGroup variant="card" defaultValue={[value]} aria-label={name}>
    {options.map((option) => (
      <Toggle key={option} value={option}>
        {option}
      </Toggle>
    ))}
  </ToggleGroup>
);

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

const row = (label: string, hint: string, control: ReactNode) => (
  <Settings.Row>
    <Settings.Text>
      <Settings.Label>{label}</Settings.Label>
      <Settings.Hint>{hint}</Settings.Hint>
    </Settings.Text>
    <Settings.Control>{control}</Settings.Control>
  </Settings.Row>
);

const sections = (
  <>
    <Settings.Section>
      <Settings.Title>Appearance</Settings.Title>
      <Settings.Group>
        {row("Theme", "Change the look and feel of the app", <Theme />)}
        {row("Time Format", "Choose between 12-hour or 24-hour time format", segmented("Time Format", ["12h", "24h"], "12h"))}
        {row("Date Format", "Select how dates are displayed", picker("December 16, 2026"))}
      </Settings.Group>
    </Settings.Section>
    <Settings.Section>
      <Settings.Title>Transactions</Settings.Title>
      <Settings.Group>{row("Approvals", "Choose how token spending is approved", picker("Permit"))}</Settings.Group>
    </Settings.Section>
    <Settings.Section>
      <Settings.Title>Security</Settings.Title>
      <Settings.Group>{row("Analytics", "Manage cookies and tracking preferences", <Switch aria-label="Analytics" />)}</Settings.Group>
    </Settings.Section>
  </>
);

export const SettingsSpecimen = () => (
  <Settings.Root style={{ width: 610 }}>
    <SettingsLayout.Title>Preferences</SettingsLayout.Title>
    {sections}
  </Settings.Root>
);

const external = (
  <svg viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "auto", marginRight: -2, color: "var(--fg-4)" }} aria-hidden>
    <path d="M5.25 12.75L12.25 5.75M12.25 5.75H6.25M12.25 5.75V11.75" />
  </svg>
);

export const SettingsLayoutSpecimen = () => (
  <SettingsLayout.Root style={{ flexShrink: 0, width: 1280, height: 720 }}>
    <SettingsLayout.Nav style={{ paddingBlock: 0 }}>
      <SettingsLayout.NavGroup>
        <SettingsLayout.NavItem
          href="#"
          active
          icon={
            <svg viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
<path d="M11.75 13.25C11.75 12.0074 12.7574 11 14 11C15.2426 11 16.25 12.0074 16.25 13.25C16.25 14.4926 15.2426 15.5 14 15.5C12.7574 15.5 11.75 14.4926 11.75 13.25ZM11.75 13.25L3.75 13.25"/><path d="M6.25 5.25C6.25 6.49264 5.24264 7.5 4 7.5C2.75736 7.5 1.75 6.49264 1.75 5.25C1.75 4.00736 2.75736 3 4 3C5.24264 3 6.25 4.00736 6.25 5.25ZM6.25 5.25L14.25 5.25"/>
</svg>
          }
        >
          Preferences
        </SettingsLayout.NavItem>
        <SettingsLayout.NavItem
          href="#"
          icon={
            <svg viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
<path d="M9 16C5.134 16 2 12.866 2 9C2 5.134 5.134 2 9 2C12.866 2 16 5.134 16 9C16 12.866 12.866 16 9 16Z"/><path d="M9 9.72414C7.6669 9.72414 6.58621 8.64343 6.58621 7.31034C6.58621 5.97724 7.6669 4.89655 9 4.89655C10.3331 4.89655 11.4138 5.97724 11.4138 7.31034C11.4138 8.64343 10.3331 9.72414 9 9.72414Z"/><path d="M4.43902 13.8276C5.66409 12.7744 7.25768 12.1379 8.99993 12.1379C10.7422 12.1379 12.3358 12.7744 13.5608 13.8276"/>
</svg>
          }
        >
          Account
        </SettingsLayout.NavItem>
        <SettingsLayout.NavItem
          href="#"
          icon={
            <svg viewBox="0 0 18 18" width={18} height={18} fill="currentColor" aria-hidden>
              <path fillRule="evenodd" clipRule="evenodd" d="M12.6953 3C13.3015 3.00005 13.8598 3.15677 14.3467 3.4834L14.3477 3.48242C14.8394 3.80829 15.1982 4.27366 15.4346 4.84375C15.4468 4.87325 15.4573 4.90452 15.4648 4.93555L16.8105 10.4551C16.8121 10.4613 16.8112 10.4684 16.8125 10.4746C16.9322 10.8345 16.999 11.219 16.999 11.6191C16.999 13.6211 15.3759 15.244 13.374 15.2441C11.3721 15.244 9.74902 13.6211 9.74902 11.6191C9.74902 11.5022 9.7548 11.3866 9.76562 11.2725L9.85059 9.24414H8.14941L8.23828 11.3408C8.24526 11.4327 8.25 11.5255 8.25 11.6191C8.25 13.6211 6.62687 15.244 4.625 15.2441C2.62326 15.2438 1 13.621 1 11.6191C1 11.2938 1.04366 10.9787 1.12402 10.6787C1.12547 10.6718 1.12529 10.6641 1.12695 10.6572L2.53418 4.93359L2.56348 4.84375L2.6582 4.63477C2.89185 4.1596 3.22129 3.7685 3.65137 3.4834C4.13817 3.15668 4.69659 3.00015 5.30273 3C6.06544 3 6.73839 3.23721 7.25391 3.75488C7.76598 4.26951 7.99788 4.94215 7.99805 5.70312L8.0957 7.99414H9.90332L10.001 5.67773C10.0062 4.92727 10.2379 4.26376 10.7441 3.75488C11.2596 3.23701 11.9326 3.00013 12.6953 3ZM4.625 9.24414C3.31361 9.24448 2.25 10.3077 2.25 11.6191C2.25 12.9306 3.31361 13.9938 4.625 13.9941C5.93652 13.994 7 12.9307 7 11.6191C7 10.3076 5.93652 9.24433 4.625 9.24414ZM13.374 9.24414C12.1476 9.24426 11.1375 10.174 11.0117 11.3672L11 11.6455C11.0141 12.945 12.0713 13.994 13.374 13.9941C14.6856 13.994 15.749 12.9307 15.749 11.6191C15.749 10.3076 14.6856 9.24429 13.374 9.24414ZM5.30273 4.25C4.91794 4.25014 4.60565 4.34573 4.34473 4.52148L4.34082 4.52441C4.09236 4.68924 3.88822 4.9343 3.73535 5.28711L2.97168 8.39258C3.4672 8.13821 4.02972 7.99424 4.625 7.99414C5.47676 7.99422 6.2602 8.28846 6.87891 8.78027L6.74902 5.73047C6.74865 5.72173 6.74805 5.71185 6.74805 5.70312C6.74789 5.20742 6.60487 4.87461 6.36816 4.63672L6.27344 4.55078C6.04116 4.36067 5.73207 4.25 5.30273 4.25ZM12.6953 4.25C12.2052 4.25013 11.8723 4.39428 11.6309 4.63672H11.6299C11.3934 4.87459 11.2511 5.20767 11.251 5.70312C11.251 5.71163 11.2504 5.72098 11.25 5.72949L11.1211 8.78027C11.7397 8.28873 12.5225 7.9942 13.374 7.99414C13.9664 7.99419 14.5257 8.13664 15.0195 8.38867L14.2617 5.2832C14.1089 4.93218 13.9051 4.68864 13.6572 4.52441L13.6533 4.52148C13.3923 4.34578 13.0802 4.25005 12.6953 4.25Z"/>
            </svg>
          }
        >
          Watch Address
        </SettingsLayout.NavItem>
      </SettingsLayout.NavGroup>
      <SettingsLayout.NavGroup>
        <SettingsLayout.NavLabel>Resources</SettingsLayout.NavLabel>
        <SettingsLayout.NavItem
          href="#"
          icon={
            <svg viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
<path d="M13.25 3.75L6.75 3.75"/><path d="M15.25 14.25L8.75 14.25"/><path d="M15.25 9L8.75 9"/><circle fill="currentColor" stroke="none" cx="3.24999" cy="3.75" r="1.25" transform="rotate(90 3.24999 3.75)"/><circle fill="currentColor" stroke="none" cx="5.25" cy="9" r="1.25" transform="rotate(90 5.25 9)"/><circle fill="currentColor" stroke="none" cx="5.25" cy="14.25" r="1.25" transform="rotate(90 5.25 14.25)"/>
</svg>
          }
        >
          Changelog
        </SettingsLayout.NavItem>
        <SettingsLayout.NavItem
          href="#"
          icon={
            <svg viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
<path d="M9 16C12.866 16 16 12.866 16 9C16 5.13401 12.866 2 9 2C5.13401 2 2 5.13401 2 9C2 12.866 5.13401 16 9 16Z"/><path d="M9.00007 11.8966C10.5998 11.8966 11.8966 10.5998 11.8966 9.00007C11.8966 7.40035 10.5998 6.10352 9.00007 6.10352C7.40035 6.10352 6.10352 7.40035 6.10352 9.00007C6.10352 10.5998 7.40035 11.8966 9.00007 11.8966Z"/><path d="M13.8275 4.17236L11.4137 6.58616M4.17236 4.17236L6.58616 6.58616M4.17236 13.8275L6.58616 11.4137M13.8275 13.8275L11.4137 11.4137"/>
</svg>
          }
        >
          Help Center
          {external}
        </SettingsLayout.NavItem>
        <SettingsLayout.NavItem
          href="#"
          icon={
            <svg viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
<path d="M4.75 16.25H13.25C14.3546 16.25 15.25 15.3546 15.25 14.25V3.75C15.25 2.64543 14.3546 1.75 13.25 1.75H4.75C3.64543 1.75 2.75 2.64543 2.75 3.75V14.25C2.75 15.3546 3.64543 16.25 4.75 16.25Z"/><path d="M11.75 12.75L6.25 12.75"/><path d="M9.25 9.75L6.25 9.75"/>
</svg>
          }
        >
          Developer Docs
          {external}
        </SettingsLayout.NavItem>
      </SettingsLayout.NavGroup>
    </SettingsLayout.Nav>
    <SettingsLayout.Content>
      <Settings.Root>
        <SettingsLayout.Title>Preferences</SettingsLayout.Title>
        {sections}
      </Settings.Root>
    </SettingsLayout.Content>
  </SettingsLayout.Root>
);

export const CardSpecimen = () => (
  <Card.Root style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: 610, padding: "4px 20px" }}>
    <Settings.Text style={{ paddingBlock: "0.91rem" }}>
      <Card.Title>Analytics</Card.Title>
      <Card.Description>Manage cookies and tracking preferences</Card.Description>
    </Settings.Text>
    <Switch aria-label="Analytics" />
  </Card.Root>
);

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

const assets = [
  { asset: "Ethereum", deposits: 12 },
  { asset: "Tether", deposits: 9 },
];

export const DataTableSpecimen = () => (
  <DataTable
    aria-label="Markets"
    data={assets}
    getRowId={(asset) => asset.asset}
    columns={[
      { id: "asset", header: "Asset", value: (asset) => asset.asset, sortable: true },
      { id: "deposits", header: "Total Deposits", value: (asset) => asset.deposits, sortable: true },
    ]}
  />
);

export const TableSpecimen = () => (
  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head>Asset</Table.Head>
        <Table.Head style={{ paddingInline: 0 }}>Deposit APY</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Ethereum</Table.Cell>
        <Table.Cell>3.2%</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table.Root>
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

export const EmptySpecimen = () => (
  <Empty.Root style={{ width: 610, maxWidth: "none" }}>
    <Empty.Title>No watched addresses</Empty.Title>
    <Empty.Description>Add an address to start tracking its positions and activity.</Empty.Description>
  </Empty.Root>
);

export const FieldSpecimen = () => (
  <Field.Root style={{ width: "fit-content" }}>
    <Field.Label>Wallet Address</Field.Label>
  </Field.Root>
);
