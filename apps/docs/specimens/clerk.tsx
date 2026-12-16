import {
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Autocomplete,
  Card,
  CodeBlock,
  Combobox,
  CommandPalette,
  ContextMenu,
  Dialog,
  Field,
  Form,
  Input,
  Kbd,
  Link,
  Menu,
  Popover,
  PromptInput,
  Select,
  Separator,
  Settings,
  SettingsLayout,
  Spinner,
  Table,
  Tabs,
} from "@replicas/ui";
import type { CSSProperties, ReactNode } from "react";

// What each of Clerk's live previews holds, rebuilt from the replicas' own parts.

const icon = (d: string, style?: CSSProperties) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, width: 16, height: 16, ...style }} aria-hidden>
    <path d={d} />
  </svg>
);

const arrow = (
  <svg viewBox="0 0 16 16" fill="currentColor" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.62 }} aria-hidden>
    <path d="M9.5 8.25 6 6v4.5l3.5-2.25Z" />
  </svg>
);

const github = (
  <svg viewBox="0 0 20 20" fill="var(--clerk-foreground)" aria-hidden>
    <path d="M10 0.246674C4.475 0.246674 0 4.72168 0 10.2467C0 14.6717 2.8625 18.4092 6.8375 19.7342C7.3375 19.8217 7.525 19.5217 7.525 19.2592C7.525 19.0217 7.5125 18.2342 7.5125 17.3967C5 17.8592 4.35 16.7842 4.15 16.2217C4.0375 15.9342 3.55 15.0467 3.125 14.8092C2.775 14.6217 2.275 14.1592 3.1125 14.1467C3.9 14.1342 4.4625 14.8717 4.65 15.1717C5.55 16.6842 6.9875 16.2592 7.5625 15.9967C7.65 15.3467 7.9125 14.9092 8.2 14.6592C5.975 14.4092 3.65 13.5467 3.65 9.72168C3.65 8.63418 4.0375 7.73418 4.675 7.03418C4.575 6.78418 4.225 5.75918 4.775 4.38418C4.775 4.38418 5.6125 4.12168 7.525 5.40918C8.325 5.18418 9.175 5.07168 10.025 5.07168C10.875 5.07168 11.725 5.18418 12.525 5.40918C14.4375 4.10918 15.275 4.38418 15.275 4.38418C15.825 5.75918 15.475 6.78418 15.375 7.03418C16.0125 7.73418 16.4 8.62168 16.4 9.72168C16.4 13.5592 14.0625 14.4092 11.8375 14.6592C12.2 14.9717 12.5125 15.5717 12.5125 16.5092C12.5125 17.8467 12.5 18.9217 12.5 19.2592C12.5 19.5217 12.6875 19.8342 13.1875 19.7342C17.1375 18.4092 20 14.6592 20 10.2467C20 4.72168 15.525 0.246674 10 0.246674Z" />
  </svg>
);

const continueButton = (
  <Button variant="solid" size="sm" style={{ width: 322 }}>
    Continue
    {arrow}
  </Button>
);

const githubButton = (
  <Button variant="outline" size="sm" style={{ gap: 12, width: 157 }}>
    {github}
    GitHub
  </Button>
);

export const SolidSpecimen = () => continueButton;
export const OutlineSpecimen = () => githubButton;

const emailField = (action?: string) => (
  <Field.Root>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Field.Label>Email address</Field.Label>
      {action ? (
        <Link href="#" style={{ fontSize: 12, lineHeight: "16px" }}>
          {action}
        </Link>
      ) : null}
    </div>
    <Input placeholder="Enter your email address" />
  </Field.Root>
);

export const FieldSpecimen = () => <div style={{ width: 322 }}>{emailField("Use phone instead")}</div>;

export const FormSpecimen = () => (
  <Form style={{ width: 322 }}>
    {emailField("Use phone instead")}
    {continueButton}
  </Form>
);

const or = (
  <div style={{ display: "flex", alignItems: "center" }}>
    <Separator style={{ flex: 1 }} />
    <span style={{ margin: "0 16px", color: "var(--clerk-muted-foreground)" }}>or</span>
    <Separator style={{ flex: 1 }} />
  </div>
);

const signUp = (
  <>
    <span>Don’t have an account?</span>
    <Link href="#">Sign up</Link>
  </>
);

export const CardSpecimen = () => (
  <Card.Root style={{ width: 400 }}>
    <Card.Content style={{ gap: 32 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, textAlign: "center" }}>
        <Card.Title>Sign in to Acme Co</Card.Title>
        <Card.Description>Welcome back! Please sign in to continue</Card.Description>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {githubButton}
        {or}
        <Form>
          {emailField("Use phone")}
          {continueButton}
        </Form>
      </div>
    </Card.Content>
    <Card.Footer style={{ gap: 4 }}>{signUp}</Card.Footer>
  </Card.Root>
);

// Clerk's dialogs and popovers hold a white sheet that covers their edge, over a tinted footer.
const sheet: CSSProperties = {
  position: "relative",
  display: "flex",
  flexDirection: "column",
  boxSizing: "border-box",
  margin: "-1px -1px 0",
  overflow: "hidden",
  borderRadius: 8,
  backgroundColor: "var(--clerk-background)",
  boxShadow: "var(--clerk-shadow-card-content), 0 0 0 1px var(--clerk-neutral-50)",
};

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button />}>Sign In</Dialog.Trigger>
    <Dialog.Popup style={{ background: "none" }}>
      <div data-sheet style={{ ...sheet, gap: 32, padding: "32px 40px", transition: "inherit" }}>
        <Dialog.Close
          aria-label="Close"
          style={{ position: "absolute", top: 16, right: 16, display: "flex", padding: 4, border: 0, background: "none", color: "var(--clerk-muted-foreground)" }}
        >
          {icon("M4.75 4.75l6.5 6.5m0-6.5l-6.5 6.5")}
        </Dialog.Close>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, textAlign: "center" }}>
          <Dialog.Title>Sign in to clerk-js Sandbox</Dialog.Title>
          <p style={{ margin: 0 }}>Welcome back! Please sign in to continue</p>
        </div>
        <Form>
          {emailField()}
          {continueButton}
        </Form>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 4, marginTop: -8, padding: "24px 32px 16px", background: "var(--clerk-muted)", color: "var(--clerk-muted-foreground)" }}>{signUp}</div>
    </Dialog.Popup>
  </Dialog.Root>
);

const portrait = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' fill='%23a3a3a3'/%3E%3C/svg%3E";

const avatar = (size: string) => (
  <Avatar.Root size={size}>
    <Avatar.Image src={portrait} alt="" />
  </Avatar.Root>
);

export const MediumAvatarSpecimen = () => avatar("medium");
export const LargeAvatarSpecimen = () => avatar("lg");

export const PopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button />}>Account</Popover.Trigger>
    <Popover.Popup style={{ gap: 0, width: 376, padding: 0, background: "none" }}>
      <div data-sheet style={sheet}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px" }}>
          {avatar("md")}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <Popover.Title>Cameron Walker</Popover.Title>
            <Popover.Description>cameron.walker</Popover.Description>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginLeft: 52, padding: "0 20px 16px" }}>
          <Button variant="outline" size="xs" style={{ flex: 1, gap: 2, padding: "4px 6px" }}>
            {icon(
              "M8 7.99V8M3.46 4.843l-.644 1.041c-.135.22-.051.5.144.672.868.768.868 2.12 0 2.888-.195.172-.28.453-.144.672l.644 1.041c.13.21.408.277.65.205 1.16-.346 2.439.316 2.712 1.44.06.242.263.448.522.448h1.312c.259 0 .462-.206.522-.449.273-1.123 1.553-1.785 2.712-1.44.242.073.52.006.65-.204l.644-1.041c.135-.22.05-.5-.144-.672a1.926 1.926 0 0 1 0-2.888c.195-.172.28-.453.144-.672l-.644-1.041c-.13-.21-.408-.277-.65-.205-1.16.346-2.439-.316-2.712-1.44-.06-.242-.263-.448-.522-.448H7.344c-.259 0-.462.206-.522.449C6.55 4.322 5.27 4.984 4.11 4.639c-.242-.073-.52-.006-.65.204Z",
            )}
            Manage account
          </Button>
          <Button variant="outline" size="xs" style={{ flex: 1, gap: 2, padding: "4px 6px" }}>
            {icon("M10.716 5.647 13.25 8l-2.534 2.353M13.069 8H7.095m3.258-5.25H4.198c-.8 0-1.448.648-1.448 1.448v7.604c0 .8.648 1.448 1.448 1.448h6.155")}
            Sign out
          </Button>
        </div>
        <div style={{ borderTop: "1px solid var(--clerk-neutral-100)" }}>
          <Button variant="ghost-neutral" size="sm" style={{ justifyContent: "flex-start", gap: 16, width: "100%", height: 56, padding: "10px 20px", borderRadius: 0 }}>
            <svg viewBox="0 0 36 24" fill="currentColor" style={{ width: 36, height: 24 }} aria-hidden>
              <circle cx="18" cy="12" r="11.5" fillOpacity={0.1} stroke="currentColor" strokeOpacity={0.4} strokeDasharray="2 2" />
              <path d="M18.75 7.75a.75.75 0 1 0-1.5 0v3.5h-3.5a.75.75 0 1 0 0 1.5h3.5v3.5a.75.75 0 1 0 1.5 0v-3.5h3.5a.75.75 0 1 0 0-1.5h-3.5v-3.5Z" />
            </svg>
            Add account
          </Button>
        </div>
      </div>
      <div style={{ height: 8, marginTop: -8, background: "var(--clerk-muted)" }} />
    </Popover.Popup>
  </Popover.Root>
);

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button />}>Account</Menu.Trigger>
    <Menu.Popup>
      <Menu.Item data-variant="danger">Remove email</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

export const ContextMenuSpecimen = () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger>example@personal.com</ContextMenu.Trigger>
    <ContextMenu.Popup>
      <ContextMenu.Item data-variant="danger">Remove email</ContextMenu.Item>
    </ContextMenu.Popup>
  </ContextMenu.Root>
);

export const SelectSpecimen = () => (
  <Select.Root items={[{ value: "admin", label: "Admin" }]}>
    <Select.Trigger aria-label="Role" style={{ width: 160 }}>
      <Select.Value placeholder="Select role" />
    </Select.Trigger>
    <Select.Popup>
      <Select.Item value="admin">Admin</Select.Item>
    </Select.Popup>
  </Select.Root>
);

export const TabsSpecimen = () => (
  <Tabs.Root defaultValue="members">
    <Tabs.List>
      <Tabs.Tab value="members">Members</Tabs.Tab>
      <Tabs.Tab value="invitations">
        Invitations
        <span
          style={{
            boxSizing: "border-box",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: 6,
            width: 20,
            height: 16,
            border: "1px solid var(--clerk-neutral-150)",
            borderRadius: 8,
            color: "var(--clerk-neutral-600)",
            fontSize: 11,
            lineHeight: 0,
          }}
        >
          0
        </span>
      </Tabs.Tab>
    </Tabs.List>
  </Tabs.Root>
);

export const TableSpecimen = () => (
  <div style={{ width: 589 }}>
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head style={{ width: 151.94 }}>User</Table.Head>
          <Table.Head style={{ width: 149.95 }}>Joined</Table.Head>
          <Table.Head style={{ width: 118.16 }}>Role</Table.Head>
          <Table.Head style={{ textAlign: "end" }}>Actions</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell colSpan={4} style={{ padding: "8px 16px" }}>
            <Spinner style={{ display: "block", margin: "0 auto" }} />
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  </div>
);

const action = (label: string, plus = true) => (
  <Button variant="ghost" size="sm" style={{ justifyContent: "flex-start", width: plus ? "100%" : undefined, height: plus ? 32 : 30, padding: "6px 12px 6px 10px", ...(plus ? { fontSize: 12, lineHeight: "16px" } : {}) }}>
    {plus ? icon("M8 3.75V8m0 0v4.25M8 8h4.25M8 8H3.75") : null}
    {label}
  </Button>
);

const more = (
  <Button variant="ghost-neutral" aria-label="More" style={{ width: 24, minWidth: 24, height: 24, padding: 2, opacity: 0.62 }}>
    {icon("M4 8.01v.01M8 8v.01M12 8v.01", { strokeWidth: 2.5, width: 20, height: 20 })}
  </Button>
);

const item = (content: ReactNode, trailing: ReactNode) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", boxSizing: "border-box", minHeight: 32, padding: "4px 4px 4px 10px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>{content}</div>
    {trailing}
  </div>
);

// Clerk writes each row's content before its label and flips them back on screen.
const row = (label: string, control: ReactNode, top = 6, gap = 2) => (
  <Settings.Row style={{ flexDirection: "row-reverse", alignItems: "flex-start" }}>
    <Settings.Control style={{ flexDirection: "column", alignItems: "stretch", gap, width: 391 }}>{control}</Settings.Control>
    <Settings.Text style={{ paddingTop: top }}>
      <Settings.Label>{label}</Settings.Label>
    </Settings.Text>
  </Settings.Row>
);

const profile = (
  <Settings.Section>
    <Settings.Header>
      <Settings.Title>Profile details</Settings.Title>
    </Settings.Header>
    <Settings.Group>
      {row(
        "Profile",
        item(
          <>
            {avatar("lg")}
            <span style={{ marginLeft: 12, fontWeight: 500 }}>Cameron Walker</span>
          </>,
          action("Update profile", false),
        ),
        19,
      )}
      {row(
        "Email addresses",
        <>
          {item(
            <>
              example@personal.com
              <Badge variant="primary">Primary</Badge>
            </>,
            more,
          )}
          {action("Add email address")}
        </>,
      )}
      {row(
        "Phone numbers",
        <>
          {item(
            <>
              +1 (555) 123-4567
              <Badge variant="primary" style={{ marginLeft: 5 }}>
                Primary
              </Badge>
            </>,
            more,
          )}
          {action("Add phone number")}
        </>,
      )}
      {row(
        "Connected accounts",
        <>
          {item(
            <>
              Google
              <Settings.Hint>• example@gmail.com</Settings.Hint>
            </>,
            more,
          )}
          {action("Connect account")}
        </>,
        6,
        0,
      )}
    </Settings.Group>
  </Settings.Section>
);

export const SettingsSpecimen = () => <div style={{ width: 590 }}>{profile}</div>;

export const SettingsLayoutSpecimen = () => (
  <SettingsLayout.Root style={{ flexShrink: 0, width: 880, height: 704 }}>
    <SettingsLayout.Nav>
      <SettingsLayout.Header style={{ paddingInline: 12 }}>
        <SettingsLayout.Title>Account</SettingsLayout.Title>
        <SettingsLayout.Description>Manage your account info.</SettingsLayout.Description>
      </SettingsLayout.Header>
      <SettingsLayout.NavGroup>
        <SettingsLayout.NavItem
          href="#"
          active
          icon={icon(
            "M11.179 12.179A4.24 4.24 0 0 0 8 10.75a4.24 4.24 0 0 0-3.179 1.429m6.358 0a5.25 5.25 0 1 0-6.357 0m6.357 0A5.227 5.227 0 0 1 8 13.25c-1.195 0-2.296-.4-3.179-1.071M9.25 7a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z",
          )}
        >
          Profile
        </SettingsLayout.NavItem>
        <SettingsLayout.NavItem href="#" icon={icon("M13.25 5.9 8 2.75 2.75 5.9S3 12 7.25 13.25m2.5-2.4 1.4 1.4 2.1-3.5")}>
          Security
        </SettingsLayout.NavItem>
        <SettingsLayout.NavItem
          href="#"
          icon={icon("M2.75 6.75v3.5a2 2 0 0 0 2 2h6.5a2 2 0 0 0 2-2v-3.5m-10.5 0v-1a2 2 0 0 1 2-2h6.5a2 2 0 0 1 2 2v1m-10.5 0h10.5m-7.5 2.5h.5")}
        >
          Billing
        </SettingsLayout.NavItem>
      </SettingsLayout.NavGroup>
    </SettingsLayout.Nav>
    <SettingsLayout.Content>
      <div style={{ width: 590 }}>{profile}</div>
    </SettingsLayout.Content>
  </SettingsLayout.Root>
);

export const BreadcrumbsSpecimen = () => (
  <Breadcrumbs.Root style={{ width: 940 }}>
    <Breadcrumbs.Item>
      <Breadcrumbs.Link href="#">Guides</Breadcrumbs.Link>
    </Breadcrumbs.Item>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Item>
      <Breadcrumbs.Link href="#">Getting started</Breadcrumbs.Link>
    </Breadcrumbs.Item>
  </Breadcrumbs.Root>
);

export const KbdSpecimen = () => (
  <Kbd>
    <kbd style={{ font: "inherit" }}>⌘</kbd>
    <kbd style={{ font: "inherit" }}>K</kbd>
  </Kbd>
);

export const PromptInputSpecimen = () => (
  <PromptInput.Root style={{ width: 672 }}>
    <PromptInput.Textarea placeholder="How do I add Clerk to Next.js?" />
    <PromptInput.Footer>
      <PromptInput.Submit style={{ width: 51.69 }} />
    </PromptInput.Footer>
  </PromptInput.Root>
);

export const CommandPaletteSpecimen = () => (
  <CommandPalette.Root>
    <CommandPalette.Trigger render={<Button />}>Open command menu</CommandPalette.Trigger>
    <CommandPalette.Popup>
      <CommandPalette.Input placeholder="Search documentation" />
      <CommandPalette.Close aria-label="Close" style={{ position: "absolute", top: 12, right: 12, display: "flex", padding: 0, border: 0, background: "none", color: "var(--clerk-docs-crumb-hover)" }}>
        <svg viewBox="0 0 20 20" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m6 6 8 8M14 6l-8 8" />
        </svg>
      </CommandPalette.Close>
    </CommandPalette.Popup>
  </CommandPalette.Root>
);

// The docs list their SDKs, each beside its logo. The logos are left out on both sides.
const sdks = ["Next.js", "React", "Expo", "Express", "Astro", "Chrome Extension", "Fastify", "Go", "Nuxt", "React Router", "Remix", "Ruby", "TanStack", "Vue"];
const logo = <span style={{ flexShrink: 0, width: 16, marginInline: 2 }} />;

export const ComboboxSpecimen = () => (
  <Combobox.Root items={sdks} defaultValue="Next.js">
    <Combobox.Trigger style={{ width: 250.2 }}>
      <Combobox.Value />
    </Combobox.Trigger>
    <Combobox.Popup>
      <Combobox.Input placeholder="SDK" />
      <Combobox.List>
        {(sdk: string) => (
          <Combobox.Item key={sdk} value={sdk}>
            {logo}
            {sdk}
          </Combobox.Item>
        )}
      </Combobox.List>
    </Combobox.Popup>
  </Combobox.Root>
);

export const AutocompleteSpecimen = () => (
  <Autocomplete.Root items={sdks}>
    <Autocomplete.Input placeholder="SDK" style={{ width: 250.2 }} />
    <Autocomplete.Popup>
      <Autocomplete.List>
        {(sdk: string) => (
          <Autocomplete.Item key={sdk} value={sdk}>
            {logo}
            {sdk}
          </Autocomplete.Item>
        )}
      </Autocomplete.List>
    </Autocomplete.Popup>
  </Autocomplete.Root>
);

const install = "npm create next-app@latest clerk-nextjs -- --yes\ncd clerk-nextjs";

// The shared highlighter reads TypeScript, so these shell words are marked by hand.
export const CodeBlockSpecimen = () => (
  <CodeBlock.Root style={{ width: 622 }}>
    <pre className="ui-code-block-content" data-line-numbers>
      <code>
        {install.split("\n").map((line) => (
          <span key={line} className="ui-code-block-line">
            {line.split(/( )/).map((word, index) => (
              <span key={index} className="ui-code-block-token" data-token={index === 0 ? "keyword" : word === " " ? undefined : "string"}>
                {word}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
    <CodeBlock.Actions>
      <CodeBlock.Copy value={install} />
    </CodeBlock.Actions>
  </CodeBlock.Root>
);
