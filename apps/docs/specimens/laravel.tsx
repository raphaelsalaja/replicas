import { Avatar, Button, Card, CodeBlock, CommandPalette, Drawer, Empty, Field, Input, Label, Link, Menu, Popover, PreviewCard, Select, Settings, Switch, Terminal, Textarea } from "@replicas/ui";
import type { CSSProperties } from "react";

// What each Laravel Cloud example holds, rebuilt from the replicas' own parts.

// Cloud's icons are 24-unit line drawings, 1.8 wide with round ends.
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const plus = icon("M12 6.75v10.5M6.75 12h10.5");
// A bin: a tapering can under a lid, a curved handle, and two grooves.
const bin = icon("M4.75 6.5l.95 13.6a1.25 1.25 0 0 0 1.25 1.15h10.1a1.25 1.25 0 0 0 1.25-1.15l.95-13.6M3.25 5.75h17.5M8.55 5.6a3.47 3.47 0 0 1 6.9 0M10 10.5v5.75M14 10.5v5.75");

export const NewApplicationButtonSpecimen = () => (
  <Button variant="black">
    {plus}
    New application
  </Button>
);

export const DeleteOrganizationButtonSpecimen = () => (
  <Button variant="danger-outline">
    {bin}
    Delete organization
  </Button>
);

// Cloud draws an avatar's initial as text in a 100-unit svg, under a hairline ring.
const avatar = (size: string, shape?: string, palette?: CSSProperties) => () => (
  <Avatar.Root size={size} shape={shape} style={palette}>
    <svg viewBox="0 0 100 100" aria-hidden>
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle">
        A
      </text>
    </svg>
    <span className="ui-avatar-ring" aria-hidden />
  </Avatar.Root>
);

export const UserAvatarSpecimen = avatar("large");
// Cloud picks an organization's colours from its name. This is the rose set.
export const OrganizationAvatarSpecimen = avatar("small", "square", {
  "--avatar-text": "#e44e67",
  "--avatar-bg": "#fff1f4",
  "--avatar-ring": "#ffd8db",
} as CSSProperties);

// Cloud puts a field's hint inside its label.
export const LabelSpecimen = () => (
  <Label style={{ width: 357 }}>
    Organization name
    <span className="ui-field-description">The name used to identify your organization.</span>
  </Label>
);

// The usage page's billing period: the dates, then the plan in a lighter grey.
const periods = ["Jun 27 - Jul 24", "May 27 - Jun 26", "Apr 27 - May 26"];

export const PeriodSelectSpecimen = () => (
  <Select.Root defaultValue={periods[0]}>
    <Select.Trigger aria-label="Billing period" style={{ width: 380 }}>
      <Select.Value>
        {({ labels }: { labels: string[] }) => (
          <>
            {labels[0]}
            <span className="ui-select-detail">Free trial</span>
          </>
        )}
      </Select.Value>
    </Select.Trigger>
    <Select.Popup>
      {periods.map((period) => (
        <Select.Item key={period} value={period} detail="Free trial">
          {period}
        </Select.Item>
      ))}
    </Select.Popup>
  </Select.Root>
);

const person = icon("M5.85 18.9a7.5 7.5 0 0 1 12.3 0M15.25 9.5a3.25 3.25 0 1 1-6.5 0 3.25 3.25 0 0 1 6.5 0M21.25 12a9.25 9.25 0 1 1-18.5 0 9.25 9.25 0 0 1 18.5 0");
const page = icon("M12.25 2.75h-5.5a2 2 0 0 0-2 2v14.5a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2v-9.5l-7-7ZM12.75 3.25v4a2 2 0 0 0 2 2h4M8.75 13.25h3.5M8.75 17.25h6.5");
const help = icon("M9.75 9.25a2.25 2.25 0 1 1 3.4 1.95c-.7.4-1.15 1-1.15 1.8v.25M12 16.75v.01M21.25 12a9.25 9.25 0 1 1-18.5 0 9.25 9.25 0 0 1 18.5 0");
const leave = icon("M20.25 12H9M20.25 12l-4.5 4.5M20.25 12l-4.5-4.5M11.25 20.25h-5.5a2 2 0 0 1-2-2V5.75a2 2 0 0 1 2-2h5.5");

// The profile menu: who is signed in, then links, then signing out.
export const ProfileMenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Account</Button>} />
    <Menu.Popup>
      <div className="ui-menu-account">
        {avatar("large")()}
        <div className="ui-menu-account-text">
          <div>Acme Studio</div>
          <div className="ui-menu-account-email">you@example.com</div>
        </div>
      </div>
      <Menu.Separator />
      <Menu.LinkItem href="#account">
        {person}
        Account
      </Menu.LinkItem>
      <Menu.LinkItem href="#docs">
        {page}
        Docs
      </Menu.LinkItem>
      <Menu.Item>
        {help}
        Help
      </Menu.Item>
      <Menu.Separator />
      <Menu.Item>
        {leave}
        Sign out
      </Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

// The New secret slideover's value field, which takes machine text.
export const SecretTextareaSpecimen = () => <Textarea rows={1} placeholder="Value" data-font="mono" style={{ width: 536 }} />;

// Hovering a timestamp shows it in UTC and in local time, a label on the left and the time on the right.
const time = "Dec 18, 2026, 4:12:44 AM";
const row = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 } as const;
const zone = { fontWeight: "var(--font-weight-medium)", color: "var(--text-color-default)" } as const;
const stamp = { textAlign: "right", color: "var(--text-color-weak)" } as const;
const Timestamps = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%", fontSize: "var(--text-xs)", fontVariantNumeric: "tabular-nums" }}>
    <div style={row}>
      <div style={zone}>UTC</div>
      <div style={stamp}>{time}</div>
    </div>
    <div style={row}>
      <div style={zone}>
        Local <span>UTC</span>
      </div>
      <div style={stamp}>{time}</div>
    </div>
  </div>
);

export const TimestampPreviewCardSpecimen = () => (
  <PreviewCard.Root>
    <PreviewCard.Trigger href="#">Created 2 hours ago</PreviewCard.Trigger>
    <PreviewCard.Popup>
      <Timestamps />
    </PreviewCard.Popup>
  </PreviewCard.Root>
);

export const TimestampPopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button variant="white">Project status</Button>} />
    <Popover.Popup style={{ width: 288 }}>
      <Timestamps />
    </Popover.Popup>
  </Popover.Root>
);

// Cloud's overview before the first application. The illustration is drawn here, not Cloud's own: three app windows stacked in hairlines.
const windows = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 156 132" fill="none" stroke="#d9d9e0" stroke-width="1.5">` +
    `<rect x="34" y="12" width="88" height="56" rx="8" fill="#fcfcfd"/>` +
    `<rect x="22" y="36" width="112" height="64" rx="9" fill="#f9f9fb"/>` +
    `<rect x="10" y="62" width="136" height="64" rx="10" fill="#fff"/>` +
    `<path d="M10 80h136M22 71h4M30 71h4M38 71h4M26 96h48M26 108h72"/>` +
    `</svg>`,
);

export const NoApplicationsSpecimen = () => (
  <Empty.Root>
    <Empty.Icon>
      <img src={`data:image/svg+xml,${windows}`} width={156} height={132} alt="" />
    </Empty.Icon>
    <Empty.Title>No applications yet</Empty.Title>
    <Empty.Description>Get started and create your first application.</Empty.Description>
    <Empty.Actions>
      <Button variant="black">
        {plus}
        New application
      </Button>
    </Empty.Actions>
  </Empty.Root>
);

// The usage page's spend tile: a small label over the amount, and a note pinned to the bottom. It stands in a row of tiles as tall as the tallest.
const small = { margin: 0, fontSize: "var(--text-xs)", lineHeight: "calc(var(--text-xs) * var(--text-xs--line-height))" } as const;
export const SpendCardSpecimen = () => (
  <Card.Root style={{ width: 302.7, height: 123.7 }}>
    <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: 16 }}>
      <div>
        <p style={{ ...small, fontWeight: "var(--font-weight-medium)", color: "var(--text-color-strong)" }}>Total spend</p>
        <p style={{ margin: 0, fontSize: "var(--text-base)", lineHeight: "24px", fontWeight: "var(--font-weight-medium)", color: "var(--text-color-strong)" }}>$0</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", height: 24, marginTop: "auto" }}>
        <p style={{ ...small, color: "var(--text-color-weak)" }}>Based on this period&apos;s usage</p>
      </div>
    </div>
  </Card.Root>
);

// General settings: each row's label and hint on the left, its control on the right.
const rose = { "--avatar-text": "#e44e67", "--avatar-bg": "#fff1f4", "--avatar-ring": "#ffd8db" } as CSSProperties;
const inline = { all: "unset", fontWeight: "var(--font-weight-medium)", color: "var(--text-color-default)", cursor: "default" } as const;

const generalRows = (
  <>
    {/* The name field carries the organization's handle under it, so this row lines up at the top. */}
    <Settings.Row style={{ alignItems: "flex-start" }}>
      <Settings.Text>
        <Settings.Label htmlFor="organization-name">Organization name</Settings.Label>
        <Settings.Hint>The name used to identify your organization.</Settings.Hint>
      </Settings.Text>
      <Settings.Control>
        <div style={{ width: 260 }}>
          <Input id="organization-name" defaultValue="Acme Studio" />
          <p className="ui-settings-hint" style={{ minHeight: 20, marginTop: 8 }}>
            Your handle is <span>acme</span>.{" "}
            <button type="button" style={inline}>
              Change
            </button>
          </p>
        </div>
      </Settings.Control>
    </Settings.Row>
    <Settings.Row>
      <Settings.Text>
        <Settings.Label>Organization avatar</Settings.Label>
        <Settings.Hint>Add an image to identify your organization.</Settings.Hint>
      </Settings.Text>
      <Settings.Control>
        {/* The upload sits 40px in from the end, where Cloud keeps room for a remove button. */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {avatar("80", "square", rose)()}
            <Button variant="white">Upload file</Button>
          </div>
          <div style={{ width: 32 }} />
        </div>
      </Settings.Control>
    </Settings.Row>
    <Settings.Row>
      <Settings.Text>
        <Settings.Label>Enforce two-factor authentication</Settings.Label>
        <Settings.Hint>Require two-factor authentication to access Acme Studio.</Settings.Hint>
      </Settings.Text>
      <Settings.Control>
        {/* Two-factor enforcement needs a paid plan, so the switch is off and disabled. Cloud sets it 1px under the row's middle. */}
        <Switch aria-label="Enforce two-factor authentication" disabled style={{ marginTop: 8 }} />
      </Settings.Control>
    </Settings.Row>
    <Settings.Row>
      <Settings.Text>
        <Settings.Label>Enable single sign-on</Settings.Label>
        <Settings.Hint>Single sign-on is available as a paid upgrade.</Settings.Hint>
      </Settings.Text>
      <Settings.Control>
        <Button variant="white">Contact support</Button>
      </Settings.Control>
    </Settings.Row>
  </>
);

export const GeneralSettingsSpecimen = () => (
  <Settings.Root style={{ width: 753, flexShrink: 0 }}>
    <Settings.Section>
      <Settings.Header>
        <Settings.Title>General</Settings.Title>
        <Settings.Description>General settings related to this organization.</Settings.Description>
      </Settings.Header>
      <Settings.Group>{generalRows}</Settings.Group>
    </Settings.Section>
    <Settings.Section>
      <Settings.Header>
        <Settings.Title>Danger</Settings.Title>
        <Settings.Description>Destructive settings that cannot be undone.</Settings.Description>
      </Settings.Header>
      <Settings.Group variant="danger">
        <Settings.Row>
          <Settings.Text>
            <Settings.Label>Delete organization</Settings.Label>
            <Settings.Hint>Deleting your organization permanently deletes all of its applications, environments, and resources.</Settings.Hint>
          </Settings.Text>
          <Settings.Control>
            <Button variant="danger-outline">
              {bin}
              Delete organization
            </Button>
          </Settings.Control>
        </Settings.Row>
      </Settings.Group>
    </Settings.Section>
  </Settings.Root>
);

// The same General section as a card: Cloud builds its settings sections from it.
export const GeneralCardSpecimen = () => (
  <Card.Root variant="section" style={{ width: 753, flexShrink: 0 }}>
    <Card.Header>
      <Card.Title>General</Card.Title>
      <Card.Description>General settings related to this organization.</Card.Description>
    </Card.Header>
    <Card.Content style={{ padding: 0 }}>{generalRows}</Card.Content>
  </Card.Root>
);

// The slideover Cloud opens to add a shared secret: a form, then a footer tray that the form's card overhangs.
const environments = ["Production", "Staging"];

export const NewSecretDrawerSpecimen = () => (
  <Drawer.Root>
    <Drawer.Trigger render={<Button variant="white">New secret</Button>} />
    <Drawer.Popup>
      <div className="ui-drawer-header">
        <Drawer.Title>New secret</Drawer.Title>
        <Drawer.Description>
          Create a shared secret and use it across multiple environments.{" "}
          <Link href="#" variant="brand">
            Learn more
          </Link>
        </Drawer.Description>
      </div>
      <Drawer.Content className="ui-drawer-form">
        <Field.Root>
          <Field.Label>Key</Field.Label>
          <Input size="large" placeholder="AWS_ACCESS_KEY_ID" data-font="mono" />
        </Field.Root>
        <Field.Root>
          <Field.Label>Value</Field.Label>
          <Field.Description>Values are permanently hidden after you save them.</Field.Description>
          <Textarea rows={1} placeholder="ASIA12345678" data-size="large" data-font="mono" />
        </Field.Root>
        <Field.Root>
          <Field.Label>Notes</Field.Label>
          <Input size="large" placeholder="Optional notes" />
        </Field.Root>
        <Field.Root>
          <Field.Label>Environments</Field.Label>
          <Field.Description>Select which environments this secret is shared with.</Field.Description>
          <Select.Root>
            <Select.Trigger size="large">
              <Select.Value placeholder="Select environments" />
            </Select.Trigger>
            <Select.Popup>
              {environments.map((value) => (
                <Select.Item key={value} value={value}>
                  {value}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
        </Field.Root>
      </Drawer.Content>
      <div className="ui-drawer-footer">
        <label className="ui-drawer-toggle">
          <Switch defaultChecked />
          Create more
        </label>
        <div className="ui-drawer-actions">
          <Drawer.Close render={<Button variant="white" size="large">Cancel</Button>} />
          <Button variant="black" size="large">
            Create
          </Button>
        </div>
      </div>
    </Drawer.Popup>
  </Drawer.Root>
);

// Cloud's MCP page shows its install command in a "Terminal" panel: one unnumbered line, the program
// in the command colour and its arguments in the string colour. Each line is its own row, as wide as
// its text plus a character, so a long command scrolls sideways instead of wrapping.
const mcpCommand = ["claude", "mcp add --transport http laravel-cloud https://cloud.laravel.com/mcp"] as const;
const shellRow: CSSProperties = { width: "max-content", minWidth: "100%", boxSizing: "border-box", padding: "0 1ch 0 16px", backgroundColor: "var(--code-background)" };
const shellLine = (
  <div style={shellRow}>
    <span className="ui-code-block-token" data-token="function">
      {mcpCommand[0]}
    </span>{" "}
    <span className="ui-code-block-token" data-token="string">
      {mcpCommand[1]}
    </span>
  </div>
);
const panel: CSSProperties = { width: 464, flexShrink: 0 };

export function McpCodeBlockSpecimen() {
  return (
    <CodeBlock.Root style={panel}>
      <CodeBlock.Header>
        <CodeBlock.Title>Terminal</CodeBlock.Title>
      </CodeBlock.Header>
      <pre className="ui-code-block-content" style={{ paddingInline: 0 }} tabIndex={0}>
        <code>{shellLine}</code>
      </pre>
    </CodeBlock.Root>
  );
}

export function McpTerminalSpecimen() {
  return (
    <Terminal.Root style={panel}>
      <Terminal.Header>
        <Terminal.Title>Terminal</Terminal.Title>
      </Terminal.Header>
      <Terminal.Output style={{ paddingInline: 0, whiteSpace: "pre", overflowWrap: "normal" }}>{shellLine}</Terminal.Output>
    </Terminal.Root>
  );
}

// Cloud's ⌘K menu: one column of 44px rows, each with a 16px line icon, under Organization and Navigation.
// Cloud draws these icons from a commercial set, so these are the replicas' own in the same 24-unit, 1.8-wide style.
const paletteIcons = {
  Overview: icon("M4.75 10v9.25a1 1 0 0 0 1 1h4.5v-5.5h3.5v5.5h4.5a1 1 0 0 0 1-1V10M2.75 11.5 12 3.75l9.25 7.75"),
  Applications: icon("M3.75 6.75a2 2 0 0 1 2-2h12.5a2 2 0 0 1 2 2v10.5a2 2 0 0 1-2 2H5.75a2 2 0 0 1-2-2ZM3.75 9h16.5"),
  Databases: icon("M19.25 6c0 1.24-3.25 2.25-7.25 2.25S4.75 7.24 4.75 6 8 3.75 12 3.75 19.25 4.76 19.25 6ZM4.75 6v12c0 1.24 3.25 2.25 7.25 2.25s7.25-1.01 7.25-2.25V6M4.75 12c0 1.24 3.25 2.25 7.25 2.25s7.25-1.01 7.25-2.25"),
  Caches: icon("M13.25 3.75 5.75 13.25h6l-1 7 7.5-9.5h-6Z"),
  Buckets: icon("M4.25 7.25h15.5l-1.6 11.2a2 2 0 0 1-2 1.8H7.85a2 2 0 0 1-2-1.8ZM7.75 7.25a4.25 4.25 0 0 1 8.5 0"),
  "Websocket clusters": icon("M3.75 12h3.5l2-5.5 4 11 2-5.5h5"),
  Email: icon("M3.75 6.75a2 2 0 0 1 2-2h12.5a2 2 0 0 1 2 2v10.5a2 2 0 0 1-2 2H5.75a2 2 0 0 1-2-2ZM4.25 6.25 12 12.25l7.75-6"),
  Usage: icon("M5.75 19.25v-6M12 19.25V4.75M18.25 19.25v-9.5"),
  Settings: icon("M4.75 7.25h8.5M16.75 7.25h2.5M4.75 16.75h2.5M10.75 16.75h8.5M15 9.25a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM9 18.75a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"),
  Account: person,
  Docs: page,
  Help: help,
} as const;
const paletteGroups = [
  { value: "Organization", items: ["Overview", "Applications", "Databases", "Caches", "Buckets", "Websocket clusters", "Email", "Usage", "Settings"] },
  { value: "Navigation", items: ["Account", "Docs", "Help"] },
] as const;

export function CommandPaletteSpecimen() {
  return (
    <CommandPalette.Root>
      <CommandPalette.Trigger render={<Button variant="white" />}>Open command menu</CommandPalette.Trigger>
      <CommandPalette.Popup items={paletteGroups}>
        <CommandPalette.Input placeholder="Type a command or search…" aria-label="Search commands" />
        <CommandPalette.List>
          {(group: (typeof paletteGroups)[number]) => (
            <CommandPalette.Group key={group.value} items={group.items}>
              <CommandPalette.GroupLabel>{group.value}</CommandPalette.GroupLabel>
              <CommandPalette.Collection>
                {(label: keyof typeof paletteIcons) => (
                  <CommandPalette.Item key={label} value={label} icon={paletteIcons[label]}>
                    {label}
                  </CommandPalette.Item>
                )}
              </CommandPalette.Collection>
            </CommandPalette.Group>
          )}
        </CommandPalette.List>
      </CommandPalette.Popup>
    </CommandPalette.Root>
  );
}
