import {
  Accordion,
  AlertDialog,
  Attachment,
  Autocomplete,
  Avatar,
  Badge,
  Banner,
  BarList,
  Breadcrumbs,
  Button,
  ButtonGroup,
  ChainOfThought,
  Chart,
  Chat,
  Checkbox,
  CheckboxGroup,
  Checkpoint,
  CodeBlock,
  Collapsible,
  Combobox,
  CommandPalette,
  Confirmation,
  Connector,
  Context,
  ContextMenu,
  DataTable,
  Dialog,
  Drawer,
  Empty,
  Field,
  Fieldset,
  FilesChanged,
  FileTree,
  Form,
  InlineCitation,
  Input,
  InputGroup,
  Kbd,
  Link,
  LinkPreview,
  Menu,
  Message,
  Meter,
  ModelSelector,
  NavigationMenu,
  NumberField,
  OtpField,
  Pagination,
  Plan,
  Popover,
  PreviewCard,
  Progress,
  PromptInput,
  Question,
  Queue,
  RadioGroup,
  Reasoning,
  Select,
  Settings,
  SettingsLayout,
  Shimmer,
  Skeleton,
  Slider,
  Sources,
  Spinner,
  StackTrace,
  Subagent,
  Suggestion,
  Switch,
  Table,
  Tabs,
  TagInput,
  Task,
  Terminal,
  TestResults,
  Toast,
  Toggle,
  ToggleGroup,
  Tool,
  Toolbar,
  Tooltip,
  VoiceMessage,
} from "@replicas/ui";
import type { ReactNode } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

// What each saved Linear page shows, rebuilt from the replicas' own parts.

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
      <Kbd>S</Kbd>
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

const commands: [string, [string, ReactNode?][]][] = [
  ["Issues", [["Create new issue…", "C"], ["Create issue in fullscreen…", "V"], ["Create new label…"]]],
  ["Projects", [["Create new project…", ["N", "P"]]]],
  ["Documents", [["Create new document in…", ["N", "D"]], ["View recently deleted documents"]]],
  ["Views", [["Create view…"]]],
];

const pressed = (keys: ReactNode) =>
  Array.isArray(keys) ? (
    <>
      <kbd>{keys[0]}</kbd>
      then
      <kbd>{keys[1]}</kbd>
    </>
  ) : (
    keys
  );

export const CommandPaletteSpecimen = () => (
  <CommandPalette.Root>
    <CommandPalette.Trigger render={<Button>Open</Button>} />
    <CommandPalette.Popup label="Command menu">
      <CommandPalette.Input placeholder="Type a command or search…" />
      <CommandPalette.List>
        {commands.map(([group, items]) => (
          <CommandPalette.Group key={group}>
            <CommandPalette.GroupLabel>{group}</CommandPalette.GroupLabel>
            {items.map(([label, keys]) => (
              <CommandPalette.Item key={label} value={label} icon={square} shortcut={pressed(keys)}>
                {label}
              </CommandPalette.Item>
            ))}
          </CommandPalette.Group>
        ))}
      </CommandPalette.List>
    </CommandPalette.Popup>
  </CommandPalette.Root>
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
export const ButtonBorderlessSpecimen = () => (
  <Settings.Group>
    <Settings.Row>
      <Settings.Control>
        <Button variant="borderless" size="normal">
          Customize
        </Button>
      </Settings.Control>
    </Settings.Row>
  </Settings.Group>
);

// In a line of text, as on the login page.
export const LinkSpecimen = () => (
  <div>
    <Link href="#">Sign up</Link>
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

export const ButtonGroupSpecimen = () => (
  <ButtonGroup>
    <Button variant="borderless" size="medium" iconOnly aria-label="Down">
      {square}
    </Button>
    <Button variant="borderless" size="medium" iconOnly aria-label="Up">
      {square}
    </Button>
  </ButtonGroup>
);

export const ButtonGroupPrimarySpecimen = () => (
  <ButtonGroup>
    <Button variant="primary" size="small">
      Create issue
    </Button>
    <Button variant="primary" size="small" iconOnly aria-label="More create options">
      <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3.5 5.35L7 8.85L10.5 5.35" />
      </svg>
    </Button>
  </ButtonGroup>
);

export const InputGroupSpecimen = () => (
  <div style={{ width: 207.5 }}>
    <InputGroup.Root>
      <InputGroup.Addon>{square}</InputGroup.Addon>
      <InputGroup.Input placeholder="Search…" />
    </InputGroup.Root>
  </div>
);

export const PromptInputSpecimen = () => (
  <PromptInput.Root style={{ width: 549 }}>
    <Avatar.Root size="small">
      <Avatar.Image src={photo} alt="" />
    </Avatar.Root>
    <PromptInput.Textarea placeholder="Leave a comment…" />
    <PromptInput.Footer>
      <PromptInput.Tools>
        <PromptInput.Button iconOnly aria-label="Attach images, files, or videos">
          {square}
        </PromptInput.Button>
      </PromptInput.Tools>
      <PromptInput.Actions>
        <PromptInput.Submit empty>{square}</PromptInput.Submit>
      </PromptInput.Actions>
    </PromptInput.Footer>
  </PromptInput.Root>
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

export const BreadcrumbsSpecimen = () => (
  <Breadcrumbs.Root>
    <Breadcrumbs.Item>
      <Breadcrumbs.Link href="#">Issues</Breadcrumbs.Link>
    </Breadcrumbs.Item>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Item>
      <Breadcrumbs.Page>ENG-123</Breadcrumbs.Page>
    </Breadcrumbs.Item>
  </Breadcrumbs.Root>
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

export const TableSpecimen = () => (
  <div style={{ width: 968 }}>
    <Table.Root style={{ tableLayout: "fixed" }}>
      <colgroup>
        {[537, 99, 94, 132, 106].map((width, index) => (
          <col key={index} style={{ width }} />
        ))}
      </colgroup>
      <Table.Header>
        <Table.Row>
          {["Name", "Role", "Joined", "Teams", "Last seen"].map((name, index) => (
            <Table.Head key={name}>
              {name}
              {index === 0 ? square : null}
            </Table.Head>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Linear</Table.Cell>
          <Table.Cell>Application</Table.Cell>
          <Table.Cell>Mar 2026</Table.Cell>
          <Table.Cell />
          <Table.Cell>Mar 2026</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  </div>
);

export const EmptySpecimen = () => (
  <Empty.Root style={{ width: 360 }}>
    <Empty.Icon>
      <svg width="121.84" height="120" aria-hidden />
    </Empty.Icon>
    <Empty.Title>No active drafts</Empty.Title>
  </Empty.Root>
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

export const SettingsSpecimen = () => (
  <Settings.Root style={{ width: 640 }}>
    <Settings.Group>
      <Settings.Row>
        <Settings.Text>
          <Settings.Label>First day of the week</Settings.Label>
          <Settings.Hint>Used for date pickers</Settings.Hint>
        </Settings.Text>
        <Settings.Control>
          <Select.Root defaultValue="Sunday">
            <Select.Trigger variant="secondary">
              <Select.Value />
            </Select.Trigger>
          </Select.Root>
        </Settings.Control>
      </Settings.Row>
      <Settings.Row>
        <Settings.Text>
          <Settings.Label>Convert text emoticons into emojis</Settings.Label>
          <Settings.Hint>Strings will be converted</Settings.Hint>
        </Settings.Text>
        <Settings.Control>
          <Switch defaultChecked />
        </Settings.Control>
      </Settings.Row>
    </Settings.Group>
  </Settings.Root>
);

export const SettingsLayoutSpecimen = () => (
  <SettingsLayout.Root style={{ height: 300, width: 900 }}>
    <SettingsLayout.Nav>
      <SettingsLayout.NavGroup>
        <SettingsLayout.NavLabel>Preferences</SettingsLayout.NavLabel>
        {["General", "Appearance", "Notifications"].map((name, index) => (
          <SettingsLayout.NavItem key={name} href="#" active={index === 0} icon={square}>
            {name}
          </SettingsLayout.NavItem>
        ))}
        <SettingsLayout.NavItem href="#" icon={square}>
          Workbench
          <Badge>Beta</Badge>
        </SettingsLayout.NavItem>
      </SettingsLayout.NavGroup>
    </SettingsLayout.Nav>
  </SettingsLayout.Root>
);

export const SettingsLayoutTitleSpecimen = () => (
  <SettingsLayout.Root style={{ height: 200, width: 900 }}>
    <SettingsLayout.Content>
      <SettingsLayout.Header>
        <SettingsLayout.Title>Appearance</SettingsLayout.Title>
      </SettingsLayout.Header>
    </SettingsLayout.Content>
  </SettingsLayout.Root>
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

export const SpinnerSpecimen = () => <Spinner />;

export const BannerSpecimen = () => (
  <Banner.Root style={{ width: 640 }}>
    <Banner.Icon>{square}</Banner.Icon>
    <Banner.Content>
      <Banner.Title>Create more teams</Banner.Title>
      <Banner.Description>You’ve reached the limit of teams on this plan, upgrade to create more.</Banner.Description>
    </Banner.Content>
    <Banner.Actions>
      <Button variant="secondary" size="normal">Start free trial</Button>
    </Banner.Actions>
  </Banner.Root>
);

export const BarListSpecimen = () => (
  <BarList.Root style={{ width: 310 }}>
    <BarList.Items>
      <BarList.Item label="Design" value={61} max={61} icon={<span style={{ width: 9, height: 9, borderRadius: "50%", background: "#888" }} />} />
    </BarList.Items>
  </BarList.Root>
);

export const DataTableSpecimen = () => (
  <DataTable
    columns={[
      { id: "name", header: "Name", value: ({ name }) => name, sortable: true },
      { id: "members", header: "Members", value: ({ members }) => members, sortable: true },
    ]}
    data={[{ name: "Design", members: 4 }]}
    getRowId={({ name }) => name}
  />
);

export const FieldSpecimen = () => (
  <Settings.Group>
    <Field.Root>
      <Field.Label>First day of the week</Field.Label>
      <Field.Control defaultValue="Sunday" />
      <Field.Description>Used for date pickers</Field.Description>
    </Field.Root>
  </Settings.Group>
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
            <ButtonGroupPrimarySpecimen />
          </div>
        </div>
      </div>
    </Dialog.Popup>
  </Dialog.Root>
);

const snippet = `// How often to try
const retries = 5;
return load("settings", retries);`;

export const CodeBlockSpecimen = () => (
  <CodeBlock.Root style={{ width: 533 }}>
    <CodeBlock.Header>
      <CodeBlock.Title>PHP</CodeBlock.Title>
      <CodeBlock.Actions>
        <button type="button" className="ui-code-block-copy" aria-label="Copy code">
          {square}
        </button>
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content lineNumbers highlight>
      {snippet}
    </CodeBlock.Content>
  </CodeBlock.Root>
);

// The agent's chat in Linear's workbench.
export const MessageUserSpecimen = () => (
  <div style={{ width: 801 }}>
    <Message.Root from="user">
      <Message.Content>Show me one</Message.Content>
      <Message.Actions>
        <Message.Action label="Copy message">{square}</Message.Action>
      </Message.Actions>
    </Message.Root>
  </div>
);

export const MessageSpecimen = () => (
  <div style={{ width: 801 }}>
    <Message.Root>
      <Message.Content>
        <p>Both steps worked. The page is ready to open.</p>
        <p>Should I keep the server running?</p>
      </Message.Content>
      <Message.Actions>
        <Message.Action label="Copy message">{square}</Message.Action>
        <Message.Action label="Reply">{square}</Message.Action>
      </Message.Actions>
    </Message.Root>
  </div>
);

export const ReasoningSpecimen = () => (
  <Reasoning.Root defaultOpen style={{ width: 801 }}>
    <Reasoning.Trigger>Worked for 37 seconds</Reasoning.Trigger>
    <Reasoning.Content>First I checked what the page accepts.</Reasoning.Content>
  </Reasoning.Root>
);

export const ToolSpecimen = () => (
  <Tool.Root defaultOpen style={{ width: 801 }}>
    <Tool.Trigger>Used 5 tools</Tool.Trigger>
    <Tool.Content>
      <Tool.Input label="Bash">node --version</Tool.Input>
    </Tool.Content>
  </Tool.Root>
);

export const ChatSpecimen = () => (
  <Chat.Root style={{ width: 388, height: 607.5 }}>
    <Chat.Header>
      <Chat.Title>New chat</Chat.Title>
    </Chat.Header>
    <Chat.Viewport />
  </Chat.Root>
);

export const ChatLatestSpecimen = () => (
  <Chat.Root style={{ width: 388, height: 300 }}>
    <Chat.Viewport>
      <div style={{ height: 900, flexShrink: 0 }} />
    </Chat.Viewport>
    <Chat.ScrollButton>
      {square}
      <span>Latest</span>
    </Chat.ScrollButton>
  </Chat.Root>
);

const models = ["Opus", "Fable", "Sonnet", "Haiku"];

export const ModelSelectorSpecimen = () => (
  <div style={{ paddingTop: 200 }}>
    <ModelSelector.Root>
      <ModelSelector.Trigger detail="Medium">Opus</ModelSelector.Trigger>
      <ModelSelector.Popup side="top" style={{ width: 239 }}>
        <ModelSelector.RadioGroup value={models[0]}>
          {models.map((model, index) => (
            <ModelSelector.Item key={model} value={model} badge={index ? undefined : "Default"}>
              {model}
            </ModelSelector.Item>
          ))}
        </ModelSelector.RadioGroup>
      </ModelSelector.Popup>
    </ModelSelector.Root>
  </div>
);

export const SliderSpecimen = () => (
  <Slider.Root defaultValue={1} min={0} max={4} style={{ width: 210 }}>
    <Slider.Label>Opus</Slider.Label>
    <Slider.Value>{() => "Medium"}</Slider.Value>
    <Slider.Control aria-label="Reasoning effort" />
  </Slider.Root>
);

// The files of a review.
export const FilesChangedSpecimen = () => (
  <FilesChanged.Root style={{ width: 280 }}>
    <FilesChanged.List>
      <FilesChanged.File path="src/lib/release.yml" additions={12} deletions={12} icon={square} />
      <FilesChanged.File path="src/lib/labeler.yml" change="deleted" deletions={13} icon={square} />
    </FilesChanged.List>
  </FilesChanged.Root>
);

export const FileTreeSpecimen = () => (
  <FileTree.Root style={{ width: 262 }}>
    <FileTree.File
      name="release.yml"
      icon={square}
      stats={
        <>
          <FileTree.Additions>+12</FileTree.Additions>
          <FileTree.Deletions>−12</FileTree.Deletions>
        </>
      }
    />
    <FileTree.File name="labeler.yml" change="deleted" icon={square} stats={<FileTree.Deletions>−13</FileTree.Deletions>} />
    <FileTree.File name="index.ts" selected icon={square} />
  </FileTree.Root>
);

export const QueueSpecimen = () => (
  <Queue.Root style={{ width: 552 }}>
    <Queue.Section defaultOpen>
      <Queue.SectionTrigger count={12}>Todo</Queue.SectionTrigger>
      <Queue.SectionContent>
        <Queue.List>
          <Queue.Item description="Move a session">Update the tests</Queue.Item>
        </Queue.List>
      </Queue.SectionContent>
    </Queue.Section>
  </Queue.Root>
);

export const PlanSpecimen = () => (
  <Plan.Root defaultOpen style={{ width: 539 }}>
    <Plan.Trigger>Sub-issues</Plan.Trigger>
    <Plan.Content>
      <Plan.Steps>
        <Plan.Step>Update the tests</Plan.Step>
      </Plan.Steps>
    </Plan.Content>
  </Plan.Root>
);

export const ChainOfThoughtSpecimen = () => (
  <ChainOfThought.Root defaultOpen style={{ width: 512 }}>
    <ChainOfThought.Trigger>Worked for 37 seconds</ChainOfThought.Trigger>
    <ChainOfThought.Content>
      <ChainOfThought.Step icon={square} label="Read the log" />
      <ChainOfThought.Step icon={square} label="Moved to Done" />
    </ChainOfThought.Content>
  </ChainOfThought.Root>
);

export const ConnectorSpecimen = () => (
  <Connector.Root style={{ width: 202 }}>
    <Connector.Icon style={{ visibility: "hidden" }} />
    <Connector.Content>
      <Connector.Title>GitHub</Connector.Title>
      <Connector.Description>Enabled</Connector.Description>
    </Connector.Content>
  </Connector.Root>
);

export const ShimmerSpecimen = () => (
  <p style={{ margin: 0 }}>
    <Shimmer>Thinking…</Shimmer>
  </p>
);

export const SuggestionSpecimen = () => (
  <Suggestion.List style={{ width: 220 }}>
    <Suggestion.Item icon={square}>Update the tests</Suggestion.Item>
  </Suggestion.List>
);

export const AttachmentSpecimen = () => (
  <Attachment.Root>
    <Attachment.Preview>{square}</Attachment.Preview>
    <Attachment.Name>Fix the login page</Attachment.Name>
    <Attachment.Remove />
  </Attachment.Root>
);

const linkPreview = (description?: string) => (
  <LinkPreview.Root href="#" style={{ width: 521 }}>
    <LinkPreview.Content>
      <LinkPreview.Site icon={square}>example.com</LinkPreview.Site>
      <LinkPreview.Title>Streaming responses from the edge</LinkPreview.Title>
      {description ? <LinkPreview.Description>{description}</LinkPreview.Description> : null}
    </LinkPreview.Content>
  </LinkPreview.Root>
);
export const LinkPreviewSpecimen = () => linkPreview("Merged 3w ago");
export const LinkPreviewShortSpecimen = () => linkPreview();

export const InlineCitationSpecimen = () => (
  <p style={{ margin: 0, fontSize: 15, fontFeatureSettings: '"calt"', letterSpacing: "-0.1px", lineHeight: "24px" }}>
    <InlineCitation.Root>
      <InlineCitation.Trigger href="#" icon={square}>
        example.com
      </InlineCitation.Trigger>
      <InlineCitation.Popup>
        <InlineCitation.Source url="https://example.com" title="Polish the keyboard shortcut hints so every menu shows them in the same place" description="Done" />
      </InlineCitation.Popup>
    </InlineCitation.Root>
  </p>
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

export const SkeletonSpecimen = () => (
  <div style={{ lineHeight: "12px" }}>
    <Skeleton variant="text" width={200} />
  </div>
);

export const CheckpointSpecimen = () => (
  <Checkpoint.Root style={{ width: 420 }}>
    <Checkpoint.Label>Checkpoint</Checkpoint.Label>
  </Checkpoint.Root>
);

export const TaskSpecimen = () => (
  <Task.Root defaultOpen style={{ width: 400 }}>
    <Task.Trigger description="3 steps">Found the project files</Task.Trigger>
    <Task.Content>
      <Task.Item>Searched for page components</Task.Item>
      <Task.Item>
        Read <Task.File>app/page.tsx</Task.File>
      </Task.Item>
    </Task.Content>
  </Task.Root>
);

export const SubagentSpecimen = () => (
  <Subagent.Root defaultOpen status="running" style={{ width: 400 }}>
    <Subagent.Trigger description="18s">Running the research agent</Subagent.Trigger>
    <Subagent.Content>
      <Subagent.Steps>
        <Subagent.Step>Searched for cacheKey</Subagent.Step>
        <Subagent.Step status="running">Reading next.config.ts</Subagent.Step>
      </Subagent.Steps>
    </Subagent.Content>
  </Subagent.Root>
);

export const QuestionSpecimen = () => (
  <Question.Root aria-label="Which database should the new service use?" style={{ width: 420 }}>
    <Question.Header>
      <Question.Title>Which database should the new service use?</Question.Title>
    </Question.Header>
    <Question.Options>
      <Question.Option value="postgres">Postgres</Question.Option>
      <Question.Option value="sqlite">SQLite</Question.Option>
      <Question.Option value="dynamo">DynamoDB</Question.Option>
    </Question.Options>
  </Question.Root>
);

export const ConfirmationSpecimen = () => (
  <Confirmation.Root style={{ width: 420 }}>
    <Confirmation.Content>
      <Confirmation.Title>Run this command?</Confirmation.Title>
    </Confirmation.Content>
    <Confirmation.Actions>
      <Button>Approve</Button>
      <Button>Reject</Button>
    </Confirmation.Actions>
  </Confirmation.Root>
);

export const VoiceMessageSpecimen = () => (
  <VoiceMessage.Root>
    <VoiceMessage.Play />
    <VoiceMessage.Waveform bars={Array.from({ length: 10 }, () => 1)} progress={0.3} />
    <VoiceMessage.Duration>0:14</VoiceMessage.Duration>
  </VoiceMessage.Root>
);

export const VoiceSpeedSpecimen = () => (
  <div style={{ display: "grid", width: 60 }}>
    <VoiceMessage.Speed>1×</VoiceMessage.Speed>
  </div>
);

export const ContextSpecimen = () => (
  <Context.Root>
    <Context.Trigger value={42} max={100}>
      {null}
    </Context.Trigger>
    <Context.Popup>
      <Context.Header title="Total" value="$0.42" />
      <Context.Rows>
        <Context.Row label="Input" value="61.2K" />
        <Context.Row label="Output" value="9.8K" />
      </Context.Rows>
    </Context.Popup>
  </Context.Root>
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

export const TerminalSpecimen = () => (
  <Terminal.Root style={{ width: 420 }}>
    <Terminal.Header>
      <Terminal.Command>pnpm lint</Terminal.Command>
    </Terminal.Header>
    <Terminal.Output>{"error  Unused variable\nwarning  Missing key\ndone in 1.2s"}</Terminal.Output>
  </Terminal.Root>
);

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => ({
  day,
  started: [12, 18, 9, 22, 16, 7, 11][index],
  completed: [8, 11, 14, 9, 13, 5, 10][index],
}));
const chartConfig = { started: { label: "Started" }, completed: { label: "Completed" } };
const chartFrame = { margin: { top: 10, right: 0, bottom: 34, left: 0 }, data: week };
const chartBox = { width: 480, height: 240 };
const ticks = (top: number) => Array.from({ length: top / 5 + 1 }, (_, index) => index * 5);
const weekdays = <XAxis dataKey="day" height={27.5} tickLine={false} tickSize={0} tickMargin={10} interval={0} />;
const amounts = (top: number) => <YAxis orientation="right" width={31} domain={[0, top]} ticks={ticks(top)} tickLine={false} axisLine={false} tickSize={0} tickMargin={4.5} interval={0} />;

export const ChartBarSpecimen = () => (
  <Chart.Root config={{ started: { label: "Started", color: "rgb(0 184 204)" } }} type="bar" style={chartBox}>
    <BarChart {...chartFrame}>
      <CartesianGrid vertical={false} />
      {weekdays}
      {amounts(25)}
      <Bar dataKey="started" fill={Chart.color("started")} shape={Chart.BarShape} barSize={10} isAnimationActive={false} />
    </BarChart>
  </Chart.Root>
);

export const ChartStackSpecimen = () => (
  <Chart.Root config={chartConfig} type="bar" style={chartBox}>
    <BarChart {...chartFrame}>
      <CartesianGrid vertical={false} />
      {weekdays}
      {amounts(40)}
      <Chart.Tooltip />
      <Bar dataKey="started" stackId="all" fill={Chart.color("started")} shape={<Chart.BarShape stacked />} barSize={10} isAnimationActive={false} />
      <Bar dataKey="completed" stackId="all" fill={Chart.color("completed")} shape={<Chart.BarShape stacked />} barSize={10} isAnimationActive={false} />
    </BarChart>
  </Chart.Root>
);

export const ChartLineSpecimen = () => (
  <Chart.Root config={chartConfig} type="line" style={chartBox}>
    <LineChart {...chartFrame}>
      <CartesianGrid horizontal={false} />
      {weekdays}
      {amounts(25)}
      <Chart.Tooltip defaultIndex={3} />
      <Line dataKey="started" type="monotone" stroke={Chart.color("started")} dot={false} isAnimationActive={false} />
      <Line dataKey="completed" type="monotone" stroke={Chart.color("completed")} dot={false} isAnimationActive={false} />
    </LineChart>
  </Chart.Root>
);

export const ChartAreaSpecimen = () => (
  <Chart.Root config={chartConfig} type="area" style={chartBox}>
    <AreaChart {...chartFrame}>
      <defs>
        <Chart.Gradient id="started" color={Chart.color("started")} />
        <Chart.Gradient id="completed" color={Chart.color("completed")} />
      </defs>
      <CartesianGrid horizontal={false} zIndex={150} />
      {weekdays}
      {amounts(40)}
      <Area dataKey="started" type="monotone" stackId="all" stroke={Chart.color("started")} fill="url(#started)" fillOpacity={1} isAnimationActive={false} />
      <Area dataKey="completed" type="monotone" stackId="all" stroke={Chart.color("completed")} fill="url(#completed)" fillOpacity={1} isAnimationActive={false} />
    </AreaChart>
  </Chart.Root>
);

const source = (site: string, title: string) => <Sources.Source href={`https://${site}`} icon={square} title={title} description={site} />;

export const SourcesSpecimen = () => (
  <Sources.Root defaultOpen style={{ width: 481 }}>
    <Sources.Trigger icon={square}>Sources</Sources.Trigger>
    <Sources.Content>
      {source("pnpm.io", "pnpm install")}
      {source("docs.github.com", "GitHub Actions documentation")}
      {source("nextjs.org", "Caching in Next.js")}
    </Sources.Content>
  </Sources.Root>
);

export const TestResultsSpecimen = () => (
  <TestResults.Root style={{ width: 450 }}>
    <TestResults.Count status="failed">Failed</TestResults.Count>
    <TestResults.Progress passed={4} failed={1} skipped={1} />
    <TestResults.Suites>
      <TestResults.Suite status="passed">
        <TestResults.SuiteTrigger stats="51ms">auth.test.ts</TestResults.SuiteTrigger>
      </TestResults.Suite>
      <TestResults.Suite status="failed" defaultOpen>
        <TestResults.SuiteTrigger stats="126ms">user-api.test.ts</TestResults.SuiteTrigger>
        <TestResults.SuiteContent>
          <TestResults.Test status="passed" duration="51ms">auth.test.ts</TestResults.Test>
          <TestResults.Test status="failed" duration="126ms">user-api.test.ts</TestResults.Test>
          <TestResults.Error>Expected status 200, received 500</TestResults.Error>
        </TestResults.SuiteContent>
      </TestResults.Suite>
    </TestResults.Suites>
  </TestResults.Root>
);

export const StackTraceSpecimen = () => (
  <StackTrace.Root defaultOpen style={{ width: 480 }}>
    <StackTrace.Trigger>user-api.test.ts</StackTrace.Trigger>
    <StackTrace.Content>
      <StackTrace.Error>Expected status 200, received 500</StackTrace.Error>
      <StackTrace.Frames>
        <StackTrace.Frame location="deletes a user" />
      </StackTrace.Frames>
    </StackTrace.Content>
  </StackTrace.Root>
);

export const TagInputSpecimen = () => (
  <div style={{ width: 320 }}>
    <TagInput items={["Design", "Research"]} defaultValue={["Design", "Research"]} aria-label="Tags" />
  </div>
);

export const TagInputEmptySpecimen = () => (
  <div style={{ width: 320 }}>
    <TagInput items={["Design"]} placeholder="Add tags…" aria-label="Tags" />
  </div>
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

export const PaginationSpecimen = () => <Pagination page={1} pageCount={3} onPageChange={() => {}} />;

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
