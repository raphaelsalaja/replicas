import { Avatar, Badge, Button, Menu, Select, Tabs, } from "@replicas/ui";
import type { CSSProperties, ReactNode } from "react";

// What each visitors.now example holds, rebuilt from the replicas' own parts.

const icon = (children: ReactNode, size = 16, style?: CSSProperties) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden>
    {children}
  </svg>
);

const upDown = (
  <>
    <path d="M4 9.5L8 13.5L12 9.5" />
    <path d="M4 6.5L8 2.5L12 6.5" />
  </>
);

export const SurfaceButtonSpecimen = () => (
  <Button variant="surface" size="sm">
    Today
    {icon(upDown, 16, { marginLeft: -2, color: "var(--fg-2)" })}
  </Button>
);

export const GhostButtonSpecimen = () => (
  <Button variant="ghost" size="xs" style={{ gap: 2, paddingRight: 4 }}>
    Realtime
    {icon(<path d="M6 12L10 8L6 4" strokeWidth={1.25} />)}
  </Button>
);

export const DisabledGhostButtonSpecimen = () => (
  <Button variant="ghost" size="xs" disabled style={{ gap: 2, paddingRight: 4 }}>
    Performance
    {icon(<path d="M6 12L10 8L6 4" strokeWidth={1.25} />)}
  </Button>
);

export const GoogleButtonSpecimen = () => (
  <Button variant="ghost" size="default" style={{ width: 164 }}>
    <svg viewBox="0 0 16 16" width={16} height={16} fill="none" aria-hidden>
      <path
        d="M15.68 8.18177C15.68 7.6145 15.6291 7.06905 15.5345 6.54541H8V9.64359H12.3055C12.1164 10.64 11.5491 11.4836 10.6982 12.0509V14.0654H13.2945C14.8073 12.669 15.68 10.6181 15.68 8.18177Z"
        fill="#5881F3"
      />
      <path
        d="M7.99729 15.9998C10.1573 15.9998 11.9682 15.2871 13.2918 14.0653L10.6955 12.0507C9.98274 12.5307 9.07365 12.8216 7.99729 12.8216C5.91729 12.8216 4.15001 11.418 3.51729 9.5271H0.855469V11.5926C2.17183 14.2035 4.87001 15.9998 7.99729 15.9998Z"
        fill="#34A853"
      />
      <path
        d="M3.52 9.52001C3.36 9.04001 3.26545 8.53091 3.26545 8.00001C3.26545 7.4691 3.36 6.96001 3.52 6.48001V4.41455H0.858182C0.312727 5.49091 0 6.70546 0 8.00001C0 9.29455 0.312727 10.5091 0.858182 11.5855L2.93091 9.97091L3.52 9.52001Z"
        fill="#FBC605"
      />
      <path
        d="M7.99729 3.18545C9.17547 3.18545 10.2227 3.59273 11.0591 4.37818L13.35 2.08727C11.9609 0.792727 10.1573 0 7.99729 0C4.87001 0 2.17183 1.79636 0.855469 4.41455L3.51729 6.48C4.15001 4.58909 5.91729 3.18545 7.99729 3.18545Z"
        fill="#EA4335"
      />
    </svg>
    Google
  </Button>
);

export const SubmitButtonSpecimen = () => (
  <Button variant="primary" size="default" disabled style={{ width: 344 }}>
    Continue with email
  </Button>
);

const favicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23918df6'/%3E%3C/svg%3E";

export const AvatarSpecimen = () => (
  <Avatar.Root size="xs">
    <Avatar.Image src={favicon} alt="" />
    <Avatar.Fallback />
  </Avatar.Root>
);

const periods = [
  ["Today", "Yesterday", "This week", "This month", "This year"],
  ["7 days", "30 days", "6 months", "12 months"],
  ["All time"],
];

const heading = { padding: "6px 8px 4px", color: "var(--fg-2)", fontSize: 14, fontWeight: 500, lineHeight: "20px" };

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button variant="surface" size="sm" />}>Today</Menu.Trigger>
    <Menu.Popup style={{ width: 220 }}>
      <div style={{ ...heading, marginInline: 5 }}>Period</div>
      {periods.map((group, index) => [
        index > 0 && <Menu.Separator key={group[0] + "-separator"} />,
        ...group.map((period) => (
          <Menu.Item key={period}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              {period}
              {period === "Today" && <span style={{ width: 8, height: 8, borderRadius: "var(--radius-rounded)", backgroundColor: "var(--purple-4)" }} />}
            </span>
          </Menu.Item>
        )),
      ])}
    </Menu.Popup>
  </Menu.Root>
);

const items = periods.flat().map((period) => ({ value: period, label: period }));

export const SelectSpecimen = () => (
  <Select.Root items={items} defaultValue="Today">
    <Select.Trigger aria-label="Period">
      <Select.Value />
    </Select.Trigger>
    <Select.Popup style={{ width: 220 }}>
      <div style={heading}>Period</div>
      {periods.map((group, index) => [
        index > 0 && <Select.Separator key={group[0] + "-separator"} />,
        ...group.map((period) => (
          <Select.Item key={period} value={period}>
            {period}
          </Select.Item>
        )),
      ])}
    </Select.Popup>
  </Select.Root>
);

export const TabsSpecimen = () => (
  <Tabs.Root defaultValue="monthly">
    <Tabs.List variant="segmented" aria-label="Billing">
      <Tabs.Tab value="monthly">Monthly</Tabs.Tab>
      <Tabs.Tab value="yearly" style={{ paddingRight: 10 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          Yearly
          <Badge variant="warning" size="sm">
            -20%
          </Badge>
        </span>
      </Tabs.Tab>
    </Tabs.List>
  </Tabs.Root>
);
