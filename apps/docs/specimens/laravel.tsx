import { Avatar, Button, Card, Empty, Label, Menu, Popover, PreviewCard, Select, Textarea } from "@replicas/ui";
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
