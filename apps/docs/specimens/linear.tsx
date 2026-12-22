import {
  Accordion,
  AlertDialog,
  Autocomplete,
  Avatar,
  Button,
  Checkbox,
  CheckboxGroup,
  Collapsible,
  Combobox,
  ContextMenu,
  Dialog,
  Drawer,
  Field,
  Fieldset,
  Form,
  Input,
  Menu,
  Meter,
  NavigationMenu,
  NumberField,
  OtpField,
  Popover,
  PreviewCard,
  Progress,
  RadioGroup,
  Select,
  Slider,
  Switch,
  Tabs,
  Toast,
  Toggle,
  ToggleGroup,
  Toolbar,
  Tooltip,
} from "@replicas/ui";
import type { CSSProperties, ReactNode } from "react";

// What each saved Linear page shows, rebuilt from the replicas' own parts.

// The settings pages' cards. In the dark theme, text on them is a step brighter than on the page behind.
const onCard = {
  "--text-secondary": "light-dark(lch(19.588% 1.25 282), lch(91.201% 1.65 272))",
  "--text-tertiary": "light-dark(lch(39.176% 1.25 282), lch(64.805% 1.65 272))",
  "--bg-hover": "light-dark(lch(96.914% 0 282), lch(21.431% 1.493 272))",
  display: "flex",
  flexDirection: "column",
  borderRadius: 10,
  background: "var(--settings-card-bg)",
} as CSSProperties;

// Linear's product icons aren't copied. Both sides draw this square in their place, so only size, place and colour count.
const square = (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
    <path d="M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z" />
  </svg>
);
// The small filled triangle that marks a submenu.
const submenu = (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden data-submenu="">
    <path d="M6 5.8v4.4a.5.5 0 0 0 .75.43l3.76-2.2a.5.5 0 0 0 0-.86L6.75 5.37A.5.5 0 0 0 6 5.8z" />
  </svg>
);

const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect width='32' height='32' fill='%23999'/%3E%3C/svg%3E";

const key = (...keys: string[]) => keys.map((name) => (name === "then" ? name : <Menu.Shortcut key={name}>{name}</Menu.Shortcut>));

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Help</Button>} />
    <Menu.Popup style={{ width: 267 }}>
      <Menu.Item>{square}Docs</Menu.Item>
      <Menu.Item>{square}Contact us…</Menu.Item>
      <Menu.Item shortcut={key("⌘", "/")}>{square}Keyboard shortcuts</Menu.Item>
      <Menu.Item>{square}Linear status</Menu.Item>
      <Menu.Item>{square}Slack community</Menu.Item>
      <Menu.Separator />
      <Menu.Item>{square}The place where your team builds</Menu.Item>
      <Menu.Item>{square}Linear Documents</Menu.Item>
      <Menu.Item>{square}Bring your own key (BYOK)</Menu.Item>
      <Menu.Item>Full changelog</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

const row = (label: string, keys: string[] = [], nested = true) => (
  <ContextMenu.Item key={label} shortcut={keys.length || nested ? [...key(...keys), nested ? submenu : null] : undefined}>
    {square}
    {label}
  </ContextMenu.Item>
);

export const ContextMenuSpecimen = () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger>Issue</ContextMenu.Trigger>
    <ContextMenu.Popup style={{ width: 184 }}>
      {row("Status", ["S"])}
      {row("Priority", ["P"])}
      {row("Assignee", ["A"])}
      {row("Due date", ["⇧", "D"])}
      {row("Labels", ["L"])}
      {row("Project", ["⇧", "P"])}
      {row("More properties")}
      <ContextMenu.Separator />
      {row("Create related")}
      {row("Mark as")}
      <ContextMenu.Separator />
      {row("Copy")}
      {row("Convert to")}
      {row("Make a copy…", [], false)}
      {row("Move")}
      {row("Open")}
      {row("Open in", ["W", "then", "O"])}
      <ContextMenu.Separator />
      {row("Favorite", ["⌥", "F"], false)}
      {row("Remind me", ["⇧", "H"])}
      <ContextMenu.Separator />
      {row("Delete", ["⌘", "⌫"], false)}
    </ContextMenu.Popup>
  </ContextMenu.Root>
);

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const SelectSpecimen = () => (
  <Select.Root items={days} defaultValue="Sunday">
    <Select.Trigger variant="secondary" aria-label="First day of the week">
      <Select.Value />
    </Select.Trigger>
    <Select.Popup>
      {days.map((day) => (
        <Select.Item key={day} value={day}>
          {day}
        </Select.Item>
      ))}
    </Select.Popup>
  </Select.Root>
);

export const SelectChipSpecimen = () => (
  <Select.Root defaultValue="All">
    <Select.Trigger variant="chip" style={{ width: 100 }}>
      <Select.Value />
    </Select.Trigger>
  </Select.Root>
);

const statuses = ["Backlog", "Todo", "In Progress", "In Review", "Done", "Canceled"];

export const ComboboxSpecimen = () => (
  <Combobox.Root items={statuses} defaultValue="Backlog">
    <Combobox.Trigger>
      <Combobox.Value />
    </Combobox.Trigger>
    <Combobox.Popup style={{ width: 207 }}>
      <Combobox.Input placeholder="Change status…" />
      <kbd>S</kbd>
      <Combobox.List>
        {(status: string) => (
          <Combobox.Item key={status} value={status} shortcut={statuses.indexOf(status) + 1}>
            {square}
            {status}
          </Combobox.Item>
        )}
      </Combobox.List>
    </Combobox.Popup>
  </Combobox.Root>
);

export const TooltipSpecimen = () => (
  <Tooltip content="Invite and manage members">
    <Button>Members</Button>
  </Tooltip>
);

export const TooltipShortcutSpecimen = () => (
  <Tooltip content="Select issue" shortcut="X">
    <Button>Select</Button>
  </Tooltip>
);

export const ButtonPrimaryLargeSpecimen = () => (
  <Button variant="primary" size="large" style={{ width: 288 }}>
    Continue with Google
  </Button>
);

export const ButtonSecondaryLargeSpecimen = () => (
  <Button variant="secondary" size="large" style={{ width: 288 }}>
    Continue with email
  </Button>
);

// On a settings card, where Linear's text is a step brighter in dark mode.
// On one of the settings pages' cards.
export const ButtonBorderlessSpecimen = () => (
  <div style={{ ...onCard, alignItems: "flex-start", padding: 16 }}>
    <Button variant="borderless" size="normal">
      Customize
    </Button>
  </div>
);

export const ButtonMutedSpecimen = () => (
  <Button variant="muted" size="medium">
    {square}
    New issue
  </Button>
);

export const ButtonIconSpecimen = () => (
  <Button variant="secondary" size="medium" iconOnly aria-label="Add filter">
    {square}
  </Button>
);

export const TabsSpecimen = () => (
  <Tabs.Root defaultValue="Assigned">
    <Tabs.List>
      {["Assigned", "Created", "Subscribed", "Activity"].map((name) => (
        <Tabs.Tab key={name} value={name}>
          {name}
        </Tabs.Tab>
      ))}
    </Tabs.List>
  </Tabs.Root>
);

export const ToggleGroupSpecimen = () => (
  <ToggleGroup defaultValue={["list"]} style={{ width: 284 }}>
    <Toggle size="medium" value="list">
      {square}
      List
    </Toggle>
    <Toggle size="medium" value="board">
      {square}
      Board
    </Toggle>
  </ToggleGroup>
);

export const AvatarSpecimen = () => (
  <Avatar.Root size="small">
    <Avatar.Image src={photo} alt="" />
  </Avatar.Root>
);

export const CollapsibleSpecimen = () => (
  <Collapsible.Root defaultOpen style={{ width: 215 }}>
    <Collapsible.Trigger>Workspace</Collapsible.Trigger>
    <Collapsible.Panel>Projects</Collapsible.Panel>
  </Collapsible.Root>
);

export const ToolbarSpecimen = () => (
  <Toolbar.Root>
    <span>
      <span style={{ fontVariantNumeric: "tabular-nums" }}>1</span> selected
    </span>
    <Toolbar.Button>
      {square}
      Actions
    </Toolbar.Button>
    <Toolbar.Button aria-label="Clear selected">
      {square}
    </Toolbar.Button>
  </Toolbar.Root>
);

const optionLabel = { fontSize: 12, fontWeight: 500, lineHeight: "normal", color: "var(--surface-text-muted)" } as const;
const optionSection = { padding: "8px 16px", borderTop: "0.5px solid var(--surface-divider)" } as const;
const properties = {
  ID: true,
  Status: true,
  Assignee: true,
  Creator: false,
  Priority: true,
  Project: true,
  "Due date": true,
  Milestone: false,
  Labels: true,
  Links: false,
  Customers: false,
  "Customer revenue": false,
  "Time in status": false,
  Created: true,
  Updated: false,
  "Pull requests and commits": true,
};

// Linear draws this one icon in the text colour, where its other icon buttons are muted.
const directionSquare = (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden style={{ color: "inherit" }}>
    <path d="M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z" />
  </svg>
);

const OptionRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 32 }}>
    <span style={optionLabel}>{label}</span>
    {children}
  </div>
);

const OptionSelect = ({ value }: { value: string }) => (
  <Select.Root defaultValue={value}>
    <Select.Trigger variant="chip" style={{ width: 100 }}>
      <Select.Value />
    </Select.Trigger>
  </Select.Root>
);

export const PopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button>Display</Button>} />
    <Popover.Popup style={{ width: 301, gap: 0, padding: 0 }}>
      <div style={{ padding: "16px 16px 8px" }}>
        <div style={{ margin: "-2px -8px 14px" }}>
          <ToggleGroupSpecimen />
        </div>
        <OptionRow label="Grouping">
          <OptionSelect value="No grouping" />
        </OptionRow>
        <OptionRow label="Ordering">
          <Button variant="borderless" size="small" iconOnly aria-label="Direction" style={{ margin: "0 4px 0 auto" }}>
            <span style={{ display: "flex", width: 14, height: 14, color: "var(--text-secondary)" }}>{directionSquare}</span>
          </Button>
          <OptionSelect value="Created" />
        </OptionRow>
      </div>
      <div style={optionSection}>
        <OptionRow label="Completed issues">
          <OptionSelect value="All" />
        </OptionRow>
        <OptionRow label="Show sub-issues">
          <Switch size="small" defaultChecked />
        </OptionRow>
      </div>
      <div style={{ ...optionSection, padding: "16px 16px 12px" }}>
        <div style={{ ...optionLabel, marginBottom: 2, color: "var(--surface-text)" }}>List options</div>
        <OptionRow label="Nested sub-issues">
          <OptionSelect value="Hide" />
        </OptionRow>
        <div style={{ ...optionLabel, margin: "8px 0 12px" }}>Display properties</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {Object.entries(properties).map(([name, shown]) => (
            <Toggle key={name} size="small" defaultPressed={shown}>
              {name}
            </Toggle>
          ))}
        </div>
      </div>
    </Popover.Popup>
  </Popover.Root>
);

export const PreviewCardSpecimen = () => (
  <PreviewCard.Root>
    <PreviewCard.Trigger href="#">ENG-123</PreviewCard.Trigger>
    <PreviewCard.Popup style={{ width: 397, gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, lineHeight: "14.5px" }}>
        <span style={{ display: "flex", alignItems: "center", height: 16, color: "var(--text-faint)" }}>ENG-123</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, height: 16 }}>
          <Avatar.Root size="tiny">
            <Avatar.Image src={photo} alt="" />
          </Avatar.Root>
          member
        </span>
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, lineHeight: "18px" }}>Polish the keyboard shortcut hints so every menu shows them in the same place</div>
      <div style={{ display: "flex", gap: 16, marginTop: 4, paddingTop: 10, borderTop: "0.5px solid var(--surface-divider)", fontSize: 12, lineHeight: "14.5px" }}>
        {[14, 16].map((size) => (
          <span key={size} style={{ display: "flex", alignItems: "center", gap: 6, height: 16 }}>
            <span style={{ display: "flex", width: size, height: size }}>{square}</span>
            {size === 14 ? "Done" : "Project"}
          </span>
        ))}
      </div>
    </PreviewCard.Popup>
  </PreviewCard.Root>
);

export const AutocompleteSpecimen = () => (
  <Autocomplete.Root items={["AI filter", "Advanced filter"]}>
    <Autocomplete.Input placeholder="Add Filter…" style={{ width: 192 }} />
    <Autocomplete.Popup style={{ width: 192 }}>
      <Autocomplete.List>
        <Autocomplete.Item value="AI filter">
          {square}
          AI filter
        </Autocomplete.Item>
        <Autocomplete.Separator />
        <Autocomplete.Item value="Advanced filter">
          {square}
          Advanced filter
        </Autocomplete.Item>
      </Autocomplete.List>
    </Autocomplete.Popup>
  </Autocomplete.Root>
);

export const FieldsetSpecimen = () => (
  <Fieldset.Root style={{ width: 608 }}>
    <Fieldset.Legend>Interface and theme</Fieldset.Legend>
    <Field.Root>
      <Field.Label>Name</Field.Label>
      <Field.Control defaultValue="Marketing" />
    </Field.Root>
  </Fieldset.Root>
);

function ToastButton() {
  const toasts = Toast.useToastManager();
  return <Button onClick={() => toasts.add({ title: "Copied to clipboard", icon: square })}>Copy</Button>;
}

export const ToastSpecimen = () => (
  <Toast.Provider>
    <ToastButton />
  </Toast.Provider>
);

// Linear's small dialog: the icon, title and text sit 24px in, and the buttons close it off.
const smallHeader = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6, padding: 20, margin: "0 4px" } as const;
const smallFooter = { display: "flex", justifyContent: "flex-end", gap: 8, padding: 24 } as const;
const largeSquare = <span style={{ display: "flex", width: 32, height: 32, marginLeft: -4, color: "var(--danger)" }}>{square}</span>;

export const AlertDialogSpecimen = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger render={<Button>Delete project</Button>} />
    <AlertDialog.Popup>
      <div style={smallHeader}>
        {largeSquare}
        <AlertDialog.Title style={{ marginBottom: 1.5 }}>Delete this project?</AlertDialog.Title>
        <AlertDialog.Description>Its files and comments go with it.</AlertDialog.Description>
      </div>
      <div style={smallFooter}>
        <AlertDialog.Close render={<Button variant="borderless" size="normal">Cancel</Button>} />
        <AlertDialog.Close render={<Button variant="primary" size="normal">Delete</Button>} />
      </div>
    </AlertDialog.Popup>
  </AlertDialog.Root>
);

export const DialogSmallSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button>Delete project</Button>} />
    <Dialog.Popup size="small">
      <div style={smallHeader}>
        {largeSquare}
        <Dialog.Title style={{ marginBottom: 1.5 }}>Delete this project?</Dialog.Title>
        <Dialog.Description>Its files and comments go with it.</Dialog.Description>
      </div>
      <div style={smallFooter}>
        <Dialog.Close render={<Button variant="borderless" size="normal">Cancel</Button>} />
        <Dialog.Close render={<Button variant="primary" size="normal">Delete</Button>} />
      </div>
    </Dialog.Popup>
  </Dialog.Root>
);

export const FieldSpecimen = () => (
  <div style={onCard}>
    <Field.Root>
      <Field.Label>First day of the week</Field.Label>
      <Field.Control defaultValue="Sunday" />
      <Field.Description>Used for date pickers</Field.Description>
    </Field.Root>
  </div>
);

export const FieldErrorSpecimen = () => (
  <Field.Root invalid>
    <Field.Label>Team</Field.Label>
    <Field.Control defaultValue="Design" />
    <Field.Error match>Used both free teams</Field.Error>
  </Field.Root>
);

const chipText = "light-dark(lch(40% 1 282), lch(64.805% 1.65 272))";
const chipStrong = "light-dark(lch(20% 1 282), lch(91.201% 1.65 272))";
const issueChip = { gap: 4, padding: "0 8px 0 6px", fontWeight: 450 } as const;
const chipIcon = <span style={{ display: "flex", width: 14, height: 14, color: chipText }}>{square}</span>;
const placeholder = { fontFeatureSettings: '"calt"', height: 24, lineHeight: "24px", color: "var(--composer-icon)" } as const;

// Linear's split button: the group carries the fill, and a line that stops short of its edges parts the two.
const inGroup = { "--button-shadow": "none", "--accent-text": "var(--switch-thumb)", borderWidth: 0 } as CSSProperties;
const createIssue = (
  <div style={{ position: "relative", display: "inline-flex", gap: 0.5, borderRadius: "var(--radius-rounded)", background: "var(--accent)" }}>
    <Button variant="primary" size="small" style={{ ...inGroup, borderTopRightRadius: 0, borderBottomRightRadius: 0 }}>
      Create issue
    </Button>
    <Button
      variant="primary"
      size="small"
      iconOnly
      aria-label="More create options"
      style={{ ...inGroup, borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
    >
      <span style={{ position: "absolute", inset: "4px auto 4px -0.5px", boxSizing: "border-box", width: 0.5, borderLeft: "0.5px solid var(--group-divider)" }} />
      <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" style={{ translate: "-2px" }} aria-hidden>
        <path d="M3.5 5.35L7 8.85L10.5 5.35" />
      </svg>
    </Button>
  </div>
);

// Linear's window for a new issue, with its switch between issues and chats left out.
export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button>New issue</Button>} />
    <Dialog.Popup aria-label="New issue">
      <div style={{ height: 224, borderRadius: 21, background: "light-dark(lch(96.5% 0 282), lch(6.307% 0.85 272))" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, height: 44, padding: "10px 12px", boxSizing: "border-box" }}>
          <Button variant="borderless" size="small" iconOnly aria-label="Expand">
            {square}
          </Button>
          <Dialog.Close
            render={
              <Button variant="borderless" size="small" iconOnly aria-label="Close">
                {square}
              </Button>
            }
          />
        </div>
        <div
          style={{
            boxSizing: "border-box",
            width: 737,
            height: 174,
            margin: "0 6px",
            padding: "15px 12px 11.5px",
            border: "0.5px solid var(--dialog-border)",
            borderRadius: 15,
            background: "var(--dialog-bg)",
          }}
        >
          <div style={{ ...placeholder, marginLeft: 6, fontSize: 18, fontWeight: 600, letterSpacing: "-0.12px", fontVariationSettings: '"opsz" 32' }}>Issue title</div>
          <div style={{ ...placeholder, margin: "8px 0 66px 6px", fontSize: 15, fontWeight: 450, letterSpacing: "-0.1px" }}>Add description…</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {["Backlog", "Priority", "Project", "Labels"].map((name) => (
              <Button key={name} variant="secondary" size="small" style={{ ...issueChip, color: name === "Backlog" ? chipStrong : chipText }}>
                {chipIcon}
                {name}
              </Button>
            ))}
            <Button variant="secondary" size="small" iconOnly aria-label="More actions">
              <span style={{ display: "flex", width: 14, height: 14, color: chipStrong }}>{directionSquare}</span>
            </Button>
            <Button variant="borderless" size="small" iconOnly aria-label="Attach" style={{ margin: "0 6px 0 auto", color: chipText }}>
              <span style={{ display: "flex", width: 14, height: 14 }}>{directionSquare}</span>
            </Button>
            {createIssue}
          </div>
        </div>
      </div>
    </Dialog.Popup>
  </Dialog.Root>
);

export const SliderSpecimen = () => (
  <Slider.Root defaultValue={1} min={0} max={4} style={{ width: 210 }}>
    <Slider.Label>Opus</Slider.Label>
    <Slider.Value>{() => "Medium"}</Slider.Value>
    <Slider.Control aria-label="Reasoning effort" />
  </Slider.Root>
);

export const RadioGroupSpecimen = () => (
  <RadioGroup.Root defaultValue="comfortable" aria-label="Density">
    <RadioGroup.Item value="comfortable" aria-label="Comfortable" />
    <RadioGroup.Item value="compact" aria-label="Compact" />
  </RadioGroup.Root>
);

export const ProgressSpecimen = () => (
  <Progress.Root value={60} aria-label="Import" style={{ width: 360 }}>
    <Progress.Track />
  </Progress.Root>
);

export const ProgressIndeterminateSpecimen = () => (
  <Progress.Root value={null} aria-label="Import" style={{ width: 360 }}>
    <Progress.Track />
  </Progress.Root>
);

export const MeterSpecimen = () => (
  <Meter.Root value={72}>
    <Meter.Label>Project completion</Meter.Label>
    <Meter.Value />
    <Meter.Track />
  </Meter.Root>
);

export const NumberFieldSpecimen = () => (
  <NumberField.Root id="seats" defaultValue={5} min={1} max={50}>
    <NumberField.ScrubArea>
      <label htmlFor="seats">Seats</label>
    </NumberField.ScrubArea>
    <NumberField.Group>
      <NumberField.Input />
      <NumberField.Increment />
      <NumberField.Decrement />
    </NumberField.Group>
  </NumberField.Root>
);

const section = (value: string, title: string, body: string) => (
  <Accordion.Item value={value}>
    <Accordion.Header>
      <Accordion.Trigger>{title}</Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Panel>{body}</Accordion.Panel>
  </Accordion.Item>
);
export const AccordionSpecimen = () => (
  <Accordion.Root defaultValue={["plans"]} style={{ width: 372 }}>
    {section("plans", "What is included?", "Every plan includes unlimited projects.")}
    {section("change", "Can I change plans later?", "Yes.")}
  </Accordion.Root>
);

export const FormSpecimen = () => (
  <Form style={{ width: 288 }}>
    <Input size="large" placeholder="Enter your email address…" aria-label="Email address" />
    <Button variant="secondary" size="large">
      Continue with email
    </Button>
  </Form>
);

export const OtpFieldSpecimen = () => (
  <OtpField.Root length={6} defaultValue="428163" aria-label="Code">
    {Array.from({ length: 6 }, (_, index) => (
      <OtpField.Input key={index} />
    ))}
  </OtpField.Root>
);

// Linear puts each control to the right of its label.
export const CheckboxGroupSpecimen = () => (
  <CheckboxGroup defaultValue={["shared", "mentioned"]} style={{ width: 300 }}>
    {[
      ["shared", "Files shared with me"],
      ["mentioned", "Mentions in comments"],
      ["digest", "Weekly summary"],
    ].map(([value, label]) => (
      <label
        key={value}
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 292, height: 24, color: "var(--text-tertiary)" }}
      >
        <div style={{ fontSize: 16, lineHeight: "24px" }}>
          <span style={{ fontSize: "var(--font-size-mini)", fontWeight: "var(--font-weight-normal)", lineHeight: "normal" }}>{label}</span>
        </div>
        <Checkbox value={value} />
      </label>
    ))}
  </CheckboxGroup>
);

export const DrawerSpecimen = () => (
  <Drawer.Root side="left">
    <Drawer.Trigger render={<Button>Menu</Button>} />
    <Drawer.Popup aria-label="Menu">
      <Drawer.Content />
    </Drawer.Popup>
  </Drawer.Root>
);

export const NavigationMenuSpecimen = () => (
  <NavigationMenu.Root>
    <NavigationMenu.List>
      <NavigationMenu.Item>
        <NavigationMenu.Trigger>Product</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link href="#" description="Understand user feedback">
            Signals
          </NavigationMenu.Link>
          <NavigationMenu.Link href="#" description="Company knowledge">
            Documents
          </NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Trigger>Resources</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link href="#">Changelog</NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
    </NavigationMenu.List>
    <NavigationMenu.Popup />
  </NavigationMenu.Root>
);
