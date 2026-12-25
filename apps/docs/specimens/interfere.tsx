import {
  Accordion,
  AlertDialog,
  Avatar,
  Badge,
  Button,
  Checkbox,
  Collapsible,
  ContextMenu,
  Dialog,
  Drawer,
  Input,
  Menu,
  OtpField,
  Popover,
  RadioGroup,
  ScrollArea,
  Select,
  Switch,
  Tabs,
  Toast,
  Toggle,
  ToggleGroup,
} from "@replicas/ui";
import type { CSSProperties, ReactNode } from "react";

// What each design.interfere.com example holds, rebuilt from the replicas' own parts.

const icons = {
  close: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3.64645 3.64645C3.84171 3.45118 4.15829 3.45118 4.35355 3.64645L8 7.29289L11.6464 3.64645C11.8417 3.45119 12.1583 3.45119 12.3536 3.64645C12.5488 3.84171 12.5488 4.15829 12.3536 4.35355L8.70711 8L12.3536 11.6464C12.5488 11.8417 12.5488 12.1583 12.3536 12.3536C12.1583 12.5488 11.8417 12.5488 11.6464 12.3536L8 8.70711L4.35355 12.3536C4.15829 12.5488 3.84171 12.5488 3.64645 12.3536C3.45118 12.1583 3.45118 11.8417 3.64645 11.6464L7.29289 8L3.64645 4.35355C3.45118 4.15829 3.45118 3.84171 3.64645 3.64645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M12 4.2227C12.1532 3.99294 12.4636 3.93085 12.6933 4.08403C12.9231 4.23721 12.9852 4.54762 12.832 4.77739L7.91596 11.9001C7.83291 12.0247 7.6984 12.1053 7.54942 12.1201C7.40035 12.1349 7.25235 12.0822 7.14643 11.9763L3.79297 8.62284C3.59771 8.42758 3.59771 8.11107 3.79297 7.91581C3.98823 7.72055 4.30474 7.72055 4.5 7.91581L7.42182 10.8376L12 4.2227Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M8 2.5C8.27614 2.5 8.5 2.72386 8.5 3V7.5H13C13.2761 7.5 13.5 7.72386 13.5 8C13.5 8.27614 13.2761 8.5 13 8.5H8.5V13C8.5 13.2761 8.27614 13.5 8 13.5C7.72386 13.5 7.5 13.2761 7.5 13V8.5H3C2.72386 8.5 2.5 8.27614 2.5 8C2.5 7.72386 2.72386 7.5 3 7.5H7.5V3C7.5 2.72386 7.72386 2.5 8 2.5Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M3 10C3 9.58579 3.33579 9.25 3.75 9.25L14.3879 9.25L10.2302 5.29062C9.93159 5.00353 9.92228 4.52875 10.2094 4.23017C10.4965 3.93159 10.9713 3.92228 11.2698 4.20937L16.7698 9.45937C16.9169 9.60078 17 9.79599 17 10C17 10.204 16.9169 10.3992 16.7698 10.5406L11.2698 15.7906C10.9713 16.0777 10.4965 16.0684 10.2094 15.7698C9.92228 15.4713 9.93159 14.9965 10.2302 14.7094L14.3879 10.75L3.75 10.75C3.33579 10.75 3 10.4142 3 10Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M13.2678 2.73223C12.2915 1.75592 10.7085 1.75592 9.73223 2.73223L6.73223 5.73223C5.75592 6.70854 5.75592 8.29146 6.73223 9.26777C6.93948 9.47501 7.17318 9.63769 7.42202 9.75656C7.67119 9.87559 7.77669 10.1741 7.65766 10.4232C7.53863 10.6724 7.24014 10.7779 6.99097 10.6589C6.64113 10.4918 6.31375 10.2635 6.02513 9.97487C4.65829 8.60804 4.65829 6.39196 6.02513 5.02513L9.02513 2.02513C10.392 0.658291 12.608 0.658291 13.9749 2.02513C15.3417 3.39196 15.3417 5.60804 13.9749 6.97487L12.8036 8.14619C12.6083 8.34145 12.2917 8.34145 12.0965 8.14619C11.9012 7.95093 11.9012 7.63434 12.0965 7.43908L13.2678 6.26777C14.2441 5.29146 14.2441 3.70854 13.2678 2.73223ZM8.34234 5.57676C8.46137 5.32759 8.75986 5.22208 9.00903 5.34112C9.35888 5.50824 9.68625 5.7365 9.97487 6.02513C11.3417 7.39196 11.3417 9.60804 9.97487 10.9749L6.97487 13.9749C5.60804 15.3417 3.39196 15.3417 2.02513 13.9749C0.658291 12.608 0.658291 10.392 2.02513 9.02513L3.19644 7.85381C3.3917 7.65855 3.70828 7.65855 3.90355 7.85381C4.09881 8.04907 4.09881 8.36566 3.90355 8.56092L2.73223 9.73223C1.75592 10.7085 1.75592 12.2915 2.73223 13.2678C3.70854 14.2441 5.29146 14.2441 6.26777 13.2678L9.26777 10.2678C10.2441 9.29146 10.2441 7.70854 9.26777 6.73223C9.06052 6.52499 8.82682 6.36232 8.57798 6.24345C8.32881 6.12441 8.22331 5.82593 8.34234 5.57676Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  open: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M10.5 1.5L14 1.5C14.1326 1.5 14.2598 1.55268 14.3536 1.64645C14.4473 1.74021 14.5 1.86739 14.5 2V5.5C14.5 5.77614 14.2761 6 14 6C13.7239 6 13.5 5.77614 13.5 5.5V3.20711L5.35355 11.3536C5.15829 11.5488 4.84171 11.5488 4.64645 11.3536C4.45118 11.1583 4.45118 10.8417 4.64645 10.6464L12.7929 2.5L10.5 2.5C10.2239 2.5 10 2.27614 10 2C10 1.72386 10.2239 1.5 10.5 1.5ZM3.5 4.5C2.94772 4.5 2.5 4.94772 2.5 5.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H10.5C11.0523 13.5 11.5 13.0523 11.5 12.5V7C11.5 6.72386 11.7239 6.5 12 6.5C12.2761 6.5 12.5 6.72386 12.5 7V12.5C12.5 13.6046 11.6046 14.5 10.5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V5.5C1.5 4.39543 2.39543 3.5 3.5 3.5H9C9.27614 3.5 9.5 3.72386 9.5 4C9.5 4.27614 9.27614 4.5 9 4.5H3.5Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M11.0001 2.98521V3.13641C11.6366 3.19467 12.2678 3.27129 12.8932 3.36574C13.1247 3.40071 13.3555 3.43812 13.5854 3.47795C13.8575 3.52509 14.0399 3.78387 13.9927 4.05596C13.9456 4.32805 13.6868 4.51041 13.4147 4.46328C13.3683 4.45524 13.3219 4.44731 13.2754 4.43947L12.6051 13.1531C12.525 14.1951 11.6561 14.9998 10.611 14.9998H5.38913C4.34406 14.9998 3.47517 14.1951 3.39502 13.1531L2.72474 4.43947C2.67826 4.4473 2.63183 4.45524 2.58542 4.46328C2.31333 4.51041 2.05455 4.32805 2.00742 4.05596C1.96029 3.78387 2.14265 3.52509 2.41474 3.47795C2.64467 3.43812 2.87543 3.40071 3.10699 3.36574C3.73239 3.27129 4.3636 3.19467 5.00008 3.13641V2.98521C5.00008 1.94223 5.80844 1.05188 6.87704 1.01769C7.24994 1.00577 7.62432 0.999756 8.00008 0.999756C8.37585 0.999756 8.75022 1.00577 9.12313 1.01769C10.1917 1.05188 11.0001 1.94223 11.0001 2.98521ZM6.90901 2.01718C7.27126 2.00559 7.63498 1.99976 8.00008 1.99976C8.36518 1.99976 8.7289 2.00559 9.09115 2.01718C9.59423 2.03328 10.0001 2.45571 10.0001 2.98521V3.0603C9.33851 3.02013 8.67164 2.99976 8.00008 2.99976C7.32852 2.99976 6.66166 3.02013 6.00008 3.0603V2.98521C6.00008 2.45571 6.40593 2.03328 6.90901 2.01718ZM6.67248 5.98054C6.66187 5.7046 6.42957 5.48951 6.15364 5.50013C5.8777 5.51074 5.66261 5.74303 5.67322 6.01897L5.90399 12.019C5.9146 12.2949 6.1469 12.51 6.42284 12.4994C6.69878 12.4888 6.91386 12.2565 6.90325 11.9805L6.67248 5.98054ZM10.3263 6.01897C10.3369 5.74303 10.1219 5.51074 9.84591 5.50013C9.56998 5.48951 9.33768 5.7046 9.32707 5.98054L9.0963 11.9805C9.08568 12.2565 9.30077 12.4888 9.57671 12.4994C9.85265 12.51 10.0849 12.2949 10.0956 12.019L10.3263 6.01897Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
};

const sized = (icon: ReactNode, size: number, style?: CSSProperties) => (
  <span style={{ display: "flex", flexShrink: 0, width: size, height: size, ...style }}>{icon}</span>
);

const body: CSSProperties = { margin: 0, fontSize: "var(--font-size-small)", fontWeight: "var(--font-weight-normal)", lineHeight: "20px" };

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
];

export const SelectSpecimen = () => (
  <div style={{ width: 320 }}>
    <Select.Root items={frameworks} defaultValue="react">
      <Select.Trigger aria-label="Framework" style={{ width: "100%" }}>
        <Select.Value />
      </Select.Trigger>
      <Select.Popup>
        {frameworks.map(({ value, label }) => (
          <Select.Item key={value} value={value}>
            {label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  </div>
);

const menuLabel: CSSProperties = {
  margin: 0,
  padding: "6px 8px 2px",
  color: "var(--color-secondary-foreground)",
  fontSize: "var(--font-scale-01)",
  fontWeight: 600,
  lineHeight: "16px",
  letterSpacing: "0.05em",
  textTransform: "uppercase",
};

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Account</Button>} />
    <Menu.Popup style={{ width: 224 }}>
      <p style={menuLabel}>Actions</p>
      <Menu.Item>Edit</Menu.Item>
      <Menu.Item>Duplicate</Menu.Item>
      <Menu.Separator />
      <Menu.Item style={{ color: "var(--tomato-a11)" }}>Delete</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

const closer: CSSProperties = {
  position: "absolute",
  top: 12,
  right: 12,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 24,
  height: 24,
  padding: 0,
  border: 0,
  borderRadius: 6,
  background: "none",
  color: "inherit",
};

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button>Invite</Button>} />
    <Dialog.Popup>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingRight: 32 }}>
        <Dialog.Title>Invitation sent</Dialog.Title>
        <p style={body}>Your teammate will get an email with a link to join.</p>
      </div>
      <Dialog.Close
        aria-label="Close"
        style={closer}
      >
        {sized(icons.close, 16)}
      </Dialog.Close>
    </Dialog.Popup>
  </Dialog.Root>
);

const row: CSSProperties = {
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  gap: 6,
  height: 28,
  padding: "0 8px",
  borderRadius: 6,
  fontWeight: "var(--font-weight-semimedium)",
};
const hairline = "0.5px solid var(--color-border-default)";

const person = (name: string, initials: string, chosen?: boolean) => (
  <div key={name} style={chosen ? { ...row, background: "var(--color-transparent-hover)" } : row}>
    <Avatar.Root size="xs">
      <Avatar.Fallback>{initials}</Avatar.Fallback>
    </Avatar.Root>
    {name}
    {chosen ? sized(icons.check, 16, { marginLeft: "auto", color: "var(--color-secondary-foreground)" }) : null}
  </div>
);

export const PopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button>Assign</Button>} />
    <Popover.Popup style={{ gap: 0, width: 224, padding: 0 }}>
      <div
        style={{
          boxSizing: "border-box",
          height: 32,
          padding: "5.5px 12px",
          borderBottom: hairline,
          color: "var(--color-secondary-foreground)",
          fontWeight: "var(--font-weight-semimedium)",
        }}
      >
        Assign to…
      </div>
      <div style={{ padding: 4 }}>{person("Jakub Krehel", "JK", true)}</div>
      <div style={{ flexShrink: 0, height: 0.5, background: "var(--color-border-default)" }} />
      <div style={{ padding: 4 }}>
        {person("Luke Shiels", "LS")}
        {person("Paul Faivret", "PF")}
        {person("Philip Snyder", "PS")}
      </div>
      <div style={{ boxSizing: "border-box", height: 37, padding: 4, borderTop: hairline, background: "var(--surface-bg)" }}>
        <div style={row}>
          <span style={{ width: 16 }} />
          Clear assignee
        </div>
      </div>
    </Popover.Popup>
  </Popover.Root>
);

export const DrawerSpecimen = () => (
  <Drawer.Root side="bottom">
    <Drawer.Trigger render={<Button>Open</Button>} />
    <Drawer.Popup>
      <div style={{ boxSizing: "border-box", display: "flex", flexDirection: "column", width: "100%", maxWidth: 512, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "4px 20px" }}>
          <Drawer.Title>Details</Drawer.Title>
          <p style={{ ...body, color: "var(--color-tertiary-foreground)" }}>Review the details, then close this panel.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: 20 }}>
          <Drawer.Close render={<Button variant="tertiary" size="xl" />}>Close</Drawer.Close>
        </div>
      </div>
    </Drawer.Popup>
  </Drawer.Root>
);

function Invite() {
  const manager = Toast.useToastManager();
  return <Button onClick={() => manager.add({ title: "Invitation sent" })}>Invite</Button>;
}

export const ToastSpecimen = () => (
  <Toast.Provider>
    <Invite />
  </Toast.Provider>
);

export const ScrollAreaSpecimen = () => (
  <ScrollArea.Root style={{ width: 728, height: 192 }}>
    <ScrollArea.Viewport>
      <ScrollArea.Content style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {Array.from({ length: 25 }, (_, index) => (
          <p key={index} style={body}>
            Item {index + 1}
          </p>
        ))}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical" />
  </ScrollArea.Root>
);

const inline: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 };
const column: CSSProperties = { display: "flex", flexDirection: "column", gap: 12 };

export const ButtonVariantsSpecimen = () => (
  <div style={inline}>
    <Button variant="tertiary" size="md">
      Tertiary
    </Button>
    <Button variant="brand" size="md">
      Brand
    </Button>
    <Button variant="danger" size="md">
      Danger
    </Button>
    <Button variant="danger-subtle" size="md">
      Danger subtle
    </Button>
    <Button variant="warning" size="md">
      Warning
    </Button>
    <Button variant="transparent" size="md">
      Transparent
    </Button>
  </div>
);

export const ButtonSizesSpecimen = () => (
  <div style={inline}>
    <Button variant="primary" size="sm">
      Small
    </Button>
    <Button variant="primary" size="lg">
      Large
    </Button>
    <Button variant="primary" size="xl">
      Extra Large
    </Button>
  </div>
);

export const ButtonIconsSpecimen = () => (
  <div style={inline}>
    <Button variant="primary" size="md">
      {icons.plus}
      Leading icon
    </Button>
    <Button variant="primary" size="md">
      Trailing icon
      {icons.arrow}
    </Button>
    {["xs", "sm", "md", "lg", "xl"].map((size) => (
      <Button key={size} iconOnly size={size} aria-label="Add item">
        {icons.plus}
      </Button>
    ))}
  </div>
);

export const ButtonStatesSpecimen = () => (
  <div style={inline}>
    {["primary", "secondary"].map((variant) => (
      <div key={variant} style={inline}>
        <Button variant={variant} size="md" loading>
          Pending
        </Button>
        <Button variant={variant} size="md" disabled>
          Disabled
        </Button>
      </div>
    ))}
  </div>
);

export const BadgeVariantsSpecimen = () => (
  <div style={inline}>
    {["transparent", "inverted", "outline", "danger", "brand"].map((variant) => (
      <Badge key={variant} variant={variant} size="md">
        {variant}
      </Badge>
    ))}
  </div>
);

export const BadgeSizesSpecimen = () => (
  <div style={inline}>
    <Badge size="sm">Small</Badge>
    <Badge size="lg">Large</Badge>
    <Badge size="sm" variant="enterprise">
      Enterprise
    </Badge>
  </div>
);

export const TabsUnderlineSpecimen = () => (
  <div style={{ width: 728 }}>
    <Tabs.Root defaultValue="overview">
      <Tabs.List variant="underline">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="sessions">Sessions</Tabs.Tab>
        <Tabs.Tab value="releases">Releases</Tabs.Tab>
      </Tabs.List>
    </Tabs.Root>
  </div>
);

export const TabsSizesSpecimen = () => (
  <div style={{ ...column, alignItems: "flex-start" }}>
    {["sm", "lg", "xl", "2xl"].map((size) => (
      <Tabs.Root key={size} defaultValue="size">
        <Tabs.List size={size}>
          <Tabs.Tab value="size">{size}</Tabs.Tab>
          <Tabs.Tab value="sessions">Sessions</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))}
  </div>
);

export const ToggleGroupSpecimen = () => (
  <ToggleGroup size="md" defaultValue={["monthly"]} aria-label="Billing period">
    <Toggle value="monthly">Monthly</Toggle>
    <Toggle value="yearly">Yearly</Toggle>
  </ToggleGroup>
);

export const CollapsibleSpecimen = () => (
  <div style={{ width: 728 }}>
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger>Toggle content</Collapsible.Trigger>
      <Collapsible.Panel style={{ marginTop: 8 }}>
        <div
          style={{
            ...body,
            padding: "12px 16px",
            border: "1px dashed var(--color-border-default)",
            borderRadius: 10,
            backgroundColor: "var(--color-component-on-container-subtle)",
          }}
        >
          This section starts open.
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  </div>
);

export const ContextMenuSpecimen = () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger style={{ width: 300, height: 120 }}>Right-click</ContextMenu.Trigger>
    <ContextMenu.Popup style={{ width: 224 }}>
      <p style={menuLabel}>Problem</p>
      <ContextMenu.Item>
        {icons.copy}
        Copy link
      </ContextMenu.Item>
      <ContextMenu.Item>
        {icons.open}
        Open in new tab
      </ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item disabled>
        {icons.trash}
        Delete
      </ContextMenu.Item>
    </ContextMenu.Popup>
  </ContextMenu.Root>
);

export const MenuShortcutsSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Account</Button>} />
    <Menu.Popup style={{ width: 224 }}>
      <Menu.Item shortcut="⌘Z">Undo</Menu.Item>
      <Menu.Item shortcut="⇧⌘Z">Redo</Menu.Item>
      <Menu.Separator />
      <Menu.Item shortcut="⌘X">Cut</Menu.Item>
      <Menu.Item shortcut="⌘C">Copy</Menu.Item>
      <Menu.Item shortcut="⌘V">Paste</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

export const InputVariantsSpecimen = () => (
  <div style={{ ...column, width: 320 }}>
    <Input variant="ghost" size="lg" placeholder="Ghost" />
    <Input size="sm" placeholder="Small" />
    <Input size="lg" placeholder="Large" />
    <Input size="xl" placeholder="Extra Large" />
    <Input size="lg" placeholder="Disabled" disabled />
    <Input size="lg" placeholder="Invalid" aria-invalid />
  </div>
);

export const SelectSizesSpecimen = () => (
  <div style={{ ...column, width: 320 }}>
    {["sm", "md", "xl"].map((size) => (
      <Select.Root key={size} items={[{ value: size, label: size }]} defaultValue={size}>
        <Select.Trigger size={size} aria-label={size} style={{ width: "100%" }}>
          <Select.Value />
        </Select.Trigger>
      </Select.Root>
    ))}
    <Select.Root items={[{ value: "disabled", label: "Disabled" }]} defaultValue="disabled" disabled>
      <Select.Trigger aria-label="Disabled" style={{ width: "100%" }}>
        <Select.Value />
      </Select.Trigger>
    </Select.Root>
    <Select.Root items={[{ value: "invalid", label: "Invalid" }]} defaultValue="invalid">
      <Select.Trigger aria-label="Invalid" aria-invalid style={{ width: "100%" }}>
        <Select.Value />
      </Select.Trigger>
    </Select.Root>
  </div>
);

const actions = ["Edit", "Rename", "Duplicate", "Move", "Archive", "Delete"].map((label) => ({ value: label, label }));

export const SelectOpenSpecimen = () => (
  <div style={{ width: 320 }}>
    <Select.Root items={actions} defaultValue="Edit">
      <Select.Trigger aria-label="Action" style={{ width: "100%" }}>
        <Select.Value />
      </Select.Trigger>
      <Select.Popup>
        {actions.slice(0, 5).map(({ value, label }) => (
          <Select.Item key={value} value={value}>
            {label}
          </Select.Item>
        ))}
        <Select.Separator />
        <Select.Item value="Delete" style={{ color: "var(--tomato-a11)" }}>
          Delete
        </Select.Item>
      </Select.Popup>
    </Select.Root>
  </div>
);

const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23999'/%3E%3C/svg%3E";

export const AvatarSizesSpecimen = () => (
  <div style={inline}>
    {["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"].map((size) => (
      <Avatar.Root key={size} size={size}>
        <Avatar.Image src={photo} alt="Jakub Krehel" />
      </Avatar.Root>
    ))}
    <Avatar.Root size="xl" shape="square">
      <Avatar.Image src={photo} alt="Jakub Krehel" />
    </Avatar.Root>
  </div>
);

export const SwitchStatesSpecimen = () => (
  <div style={inline}>
    <Switch disabled aria-label="Disabled off" />
    <Switch disabled defaultChecked aria-label="Disabled on" />
  </div>
);

export const CheckboxStatesSpecimen = () => (
  <div style={inline}>
    <Checkbox defaultChecked="indeterminate" aria-label="Indeterminate" />
    <Checkbox disabled aria-label="Disabled" />
    <Checkbox disabled defaultChecked aria-label="Disabled checked" />
    <Checkbox disabled defaultChecked="indeterminate" aria-label="Disabled indeterminate" />
  </div>
);

function Usage() {
  const manager = Toast.useToastManager();
  return <Button onClick={() => manager.add({ title: "Session limit almost reached", action: { label: "Review usage" } })}>Notify</Button>;
}

export const ToastActionSpecimen = () => (
  <Toast.Provider>
    <Usage />
  </Toast.Provider>
);

export const AccordionSpecimen = () => (
  <div style={{ width: 728 }}>
    <Accordion.Root defaultValue={["accessible"]}>
      <Accordion.Item value="accessible">
        <Accordion.Header>
          <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>Use Tab to focus a heading, then Enter or Space to open it.</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="styled">
        <Accordion.Header>
          <Accordion.Trigger>Is it styled?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>It comes with default styles.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  </div>
);

export const AlertDialogSpecimen = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger render={<Button>Delete</Button>} />
    <AlertDialog.Popup>
      <div style={{ display: "grid", gap: 16, padding: "12px 16px 16px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingInlineEnd: 32 }}>
          <AlertDialog.Title>Delete attachment</AlertDialog.Title>
          <AlertDialog.Description>Permanently remove this attachment from the comment.</AlertDialog.Description>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <AlertDialog.Close render={<Button variant="tertiary" size="md" />}>Cancel</AlertDialog.Close>
          <AlertDialog.Close render={<Button variant="danger" size="md" />}>Delete attachment</AlertDialog.Close>
        </div>
      </div>
      <AlertDialog.Close
        aria-label="Close"
        style={closer}
      >
        {sized(icons.close, 16)}
      </AlertDialog.Close>
    </AlertDialog.Popup>
  </AlertDialog.Root>
);

export const DrawerRightSpecimen = () => (
  <Drawer.Root>
    <Drawer.Trigger render={<Button>Right</Button>} />
    <Drawer.Popup>
      <div style={{ boxSizing: "border-box", display: "flex", flex: 1, flexDirection: "column", width: "100%", maxWidth: 512, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "20px 20px 0" }}>
          <Drawer.Title>Details</Drawer.Title>
          <p style={{ ...body, color: "var(--color-tertiary-foreground)" }}>Review the details, then close this panel.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", padding: 20 }}>
          <Drawer.Close render={<Button variant="tertiary" size="xl" />}>Close</Drawer.Close>
        </div>
      </div>
    </Drawer.Popup>
  </Drawer.Root>
);

export const OtpFieldInvalidSpecimen = () => (
  <OtpField.Root length={4} aria-label="Verification code" aria-invalid>
    {[0, 1, 2, 3].map((index) => (
      <OtpField.Input key={index} aria-invalid />
    ))}
  </OtpField.Root>
);

export const RadioStatesSpecimen = () => (
  <div style={inline}>
    <RadioGroup.Root defaultValue="on" disabled aria-label="Disabled">
      <RadioGroup.Item value="off" aria-label="Off" />
      <RadioGroup.Item value="on" aria-label="On" />
    </RadioGroup.Root>
    <RadioGroup.Root aria-label="Invalid" aria-invalid>
      <RadioGroup.Item value="invalid" aria-label="Invalid" />
    </RadioGroup.Root>
  </div>
);
