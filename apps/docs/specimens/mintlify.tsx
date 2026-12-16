"use client";

import {
  Accordion,
  AlertDialog,
  Avatar,
  Badge,
  Banner,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  CodeBlock,
  Collapsible,
  Combobox,
  CommandPalette,
  DataTable,
  Dialog,
  Drawer,
  Field,
  FileTree,
  Form,
  Input,
  InputGroup,
  Kbd,
  Link,
  Menu,
  NumberField,
  OtpField,
  Pagination,
  Popover,
  RadioGroup,
  ScrollArea,
  Select,
  Separator,
  Skeleton,
  Switch,
  Table,
  Tabs,
  Text,
  Textarea,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
} from "@replicas/ui";
import { type CSSProperties, Fragment, type ReactNode, useState } from "react";

// What each mintlify.design example holds, rebuilt from the replicas' own parts.

const stroke = (d: string) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const square =
  "M4.436 2.5c-.214 0-.411 0-.576.013a1.48 1.48 0 0 0-.564.146 1.46 1.46 0 0 0-.637.637 1.48 1.48 0 0 0-.146.564c-.013.165-.013.362-.013.576v11.128c0 .214 0 .411.013.576.015.178.048.372.146.564.14.274.363.497.637.637.192.098.386.131.564.146.165.013.362.013.576.013h11.128c.214 0 .411 0 .576-.013.178-.015.372-.048.564-.146.274-.14.497-.363.637-.637.098-.192.131-.386.146-.564.013-.165.013-.362.013-.576V4.436c0-.214 0-.411-.013-.576a1.48 1.48 0 0 0-.146-.564 1.46 1.46 0 0 0-.637-.637 1.48 1.48 0 0 0-.564-.146c-.165-.013-.362-.013-.576-.013z";
const solid = (d: string) => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path fillRule="evenodd" clipRule="evenodd" d={d} />
  </svg>
);

const status = {
  neutral: solid(
    `${square}M7.298 9.375a.625.625 0 0 0 0 1.25h5.41a.625.625 0 0 0 0-1.25z`,
  ),
  info: solid(
    `${square}M8.333 9.167c0-.345.28-.625.625-.625H10c.345 0 .625.28.625.625v4.375a.625.625 0 0 1-1.25 0v-3.75h-.417a.625.625 0 0 1-.625-.625zM10 6.042a.625.625 0 1 0 0 1.25.625.625 0 0 0 0-1.25z`,
  ),
  success: solid(
    `${square}M13.356 8.704a.625.625 0 0 0-.884-.884l-3.308 3.308-1.225-1.225a.625.625 0 0 0-.884.884l1.667 1.667c.244.244.64.244.884 0z`,
  ),
  destructive: solid(
    `${square}M7.942 7.058a.625.625 0 0 0-.884.884L9.116 10l-2.058 2.058a.625.625 0 0 0 .884.884L10 10.884l2.058 2.058a.625.625 0 0 0 .884-.884L10.884 10l2.058-2.058a.625.625 0 0 0-.884-.884L10 9.116z`,
  ),
  tray: solid(
    "M14.375 16.25a.625.625 0 0 1 0 1.25h-8.75a.625.625 0 0 1 0-1.25zM3.125 5c.345 0 .625.28.625.625v8.75a.625.625 0 0 1-1.25 0v-8.75c0-.345.28-.625.625-.625zM16.875 5c.345 0 .625.28.625.625v8.75a.625.625 0 0 1-1.25 0v-8.75c0-.345.28-.625.625-.625zM12.708 5.833c.806 0 1.459.653 1.459 1.459v5.416c0 .806-.653 1.459-1.459 1.459H7.292a1.458 1.458 0 0 1-1.459-1.459V7.292c0-.806.653-1.459 1.459-1.459zM14.375 2.5a.625.625 0 0 1 0 1.25h-8.75a.625.625 0 0 1 0-1.25z",
  ),
};

const icons = {
  bin: stroke("M2.75 4.5h10.5M6.25 4.5V3h3.5v1.5M12 4.5l-.6 8.75H4.6L4 4.5"),
  copy: stroke("M8 6h3.5a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM10 6V4.5a2 2 0 0 0-2-2H4.5a2 2 0 0 0-2 2V8a2 2 0 0 0 2 2H6"),
  dots: stroke(
    "M8 8.67a.67.67 0 1 0 0-1.34.67.67 0 0 0 0 1.34zM13.5 8.67a.67.67 0 1 0 0-1.34.67.67 0 0 0 0 1.34zM2.5 8.67a.67.67 0 1 0 0-1.34.67.67 0 0 0 0 1.34z",
  ),
  file: stroke(
    "M3.17 13.5v-11c0-.37.3-.67.67-.67h8.33c.37 0 .67.3.67.67v7.9c0 1.71-2.41 1.71-3.44 1.03l-.74.73A6.4 6.4 0 0 1 4 14.17M12.83 10.4v.24c0 .51-.16 1-.47 1.41a5.3 5.3 0 0 1-4.24 2.12H3.83a.67.67 0 0 1-.66-.67",
  ),
  globe: stroke(
    "M14.33 8A6.33 6.33 0 1 1 1.67 8a6.33 6.33 0 0 1 12.66 0zM8 14.33c-1.47 0-2.67-2.83-2.67-6.33S6.53 1.67 8 1.67 10.67 4.5 10.67 8 9.47 14.33 8 14.33zM14 8H2",
  ),
  link: stroke(
    "M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2-2a2.75 2.75 0 0 0-3.9-3.9l-.75.75M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2 2a2.75 2.75 0 0 0 3.9 3.9l.75-.75",
  ),
  open: stroke("M5 11 11 5M6 5h5v5"),
  pencil: stroke("M2.75 13.25l.6-2.9 7.4-7.4a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2l-7.4 7.4zM9.5 4.25l2.25 2.25"),
  play: stroke("M4.5 3.25v9.5L12 8z"),
  plus: stroke("M8 4.5V8M8 8v3.5M8 8H4.5M8 8h3.5"),
  updown: stroke("M5.33 6 8 3.33 10.67 6M5.33 10 8 12.67 10.67 10"),
};

// Mentha draws its key symbols, so they share one weight with the letters.
const glyph = (viewBox: string, width: number, height: number, d: string) => (
  <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: `${width / 13}em`, height: `${height / 13}em` }} aria-hidden>
    <path d={d} />
  </svg>
);
const keys = {
  command: glyph(
    "3 3 18 18",
    9,
    9,
    "M9 9V6.5A2.5 2.5 0 1 0 6.5 9H9zM9 9h6M9 9v6M15 9V6.5A2.5 2.5 0 1 1 17.5 9H15zM15 9v6M15 15H9M15 15v2.5a2.5 2.5 0 1 0 2.5-2.5H15zM9 15v2.5A2.5 2.5 0 1 1 6.5 15H9z",
  ),
  down: glyph("5 3 14 18", 7, 9, "M12 4v16M6 14l6 6 6-6"),
  enter: glyph("3 4 18 16", 9, 8, "M20 5v8a2 2 0 0 1-2 2H5M8 11l-4 4 4 4"),
  option: glyph("3 4 18 16", 9, 8, "M4 5h2.84a2 2 0 0 1 1.74 1.01l6.84 11.98A2 2 0 0 0 17.16 19H20M20 5h-4"),
  shift: glyph(
    "1.076 1.854 21.847 19.146",
    10.923,
    9.573,
    "M2.4 11.26l8.93-8.14a1 1 0 0 1 1.34 0l8.93 8.14c.67.62.23 1.74-.68 1.74H17v5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-5H3.08c-.91 0-1.35-1.12-.68-1.74z",
  ),
  up: glyph("5 3 14 18", 7, 9, "M12 20V4M6 10l6-6 6 6"),
};

const row: CSSProperties = { display: "flex", alignItems: "center", gap: 8 };
const stack: CSSProperties = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12, width: "fit-content" };
const Example = ({ style, children }: { style?: CSSProperties; children: ReactNode }) => (
  <div data-specimen="" style={style}>
    {children}
  </div>
);

export const ButtonVariantsSpecimen = () => (
  <Example style={row}>
    <Button variant="primary">Publish</Button>
    <Button variant="brand">Upgrade</Button>
    <Button variant="secondary">Preview</Button>
    <Button variant="tertiary">Share</Button>
    <Button variant="ghost">Cancel</Button>
    <Button variant="destructive">Delete page</Button>
  </Example>
);

export const ButtonSizesSpecimen = () => (
  <Example style={stack}>
    {[undefined, "small"].map((size) => (
      <div key={size ?? "base"} style={row}>
        <Button variant="secondary" size={size}>
          {icons.plus}
          New page
        </Button>
        <Button variant="secondary" size={size}>
          Open site
          {icons.open}
        </Button>
        <Button variant="secondary" size={size} iconOnly aria-label="More">
          {icons.dots}
        </Button>
      </div>
    ))}
  </Example>
);

export const ButtonShortcutSpecimen = () => (
  <Example style={{ ...row, width: "fit-content" }}>
    <Button variant="primary">
      Save
      <Kbd>
        {keys.command}
        <span>S</span>
      </Kbd>
    </Button>
    <Button variant="secondary">
      Search
      <Kbd>
        {keys.command}
        <span>K</span>
      </Kbd>
    </Button>
    <Button variant="ghost">
      Close
      <Kbd>Esc</Kbd>
    </Button>
  </Example>
);

export const ButtonGroupSpecimen = () => (
  <ButtonGroup>
    <Button variant="secondary">Previous</Button>
    <Button variant="secondary">Next</Button>
  </ButtonGroup>
);

export const ButtonGroupSplitSpecimen = () => (
  <ButtonGroup>
    <Button variant="primary">Publish</Button>
    <Button variant="primary" iconOnly aria-label="More ways to publish">
      {icons.updown}
    </Button>
  </ButtonGroup>
);

const alerts = [
  ["info", status.info, "Queued"],
  ["success", status.success, "Passed"],
  ["warning", status.neutral, "Needs review"],
  ["destructive", status.destructive, "Failed"],
] as const;

export const BadgeAlertSpecimen = () => (
  <Example style={stack}>
    <div style={row}>
      {alerts.map(([variant, icon, label]) => (
        <Badge key={variant} variant={variant}>
          {icon}
          {label}
        </Badge>
      ))}
    </div>
    <div style={row}>
      {alerts.map(([variant, icon, label]) => (
        <Badge key={variant} variant={variant} data-type="neutral">
          {icon}
          {label}
        </Badge>
      ))}
    </div>
  </Example>
);

export const BadgePaletteSpecimen = () => (
  <Example style={{ ...row, width: "fit-content" }}>
    <Badge variant="violet">Guides</Badge>
    <Badge variant="sky">API</Badge>
    <Badge variant="teal">SDK</Badge>
    <Badge variant="plum">Blog</Badge>
    <Badge variant="crimson">Legacy</Badge>
  </Example>
);

export const AvatarSizesSpecimen = () => (
  <Example style={{ ...row, gap: 12, width: "fit-content" }}>
    {["16", "18", "20", "24", "28", "32", "40", "48"].map((size) => (
      <Avatar.Root key={size} size={size}>
        <Avatar.Fallback>A</Avatar.Fallback>
      </Avatar.Root>
    ))}
  </Example>
);

export const KbdSpecimen = () => (
  <Example style={{ ...row, gap: 12, width: "fit-content" }}>
    <Kbd>
      {keys.command}
      {keys.shift}
      <span>P</span>
    </Kbd>
    <Kbd>
      {keys.option}
      <span>F</span>
    </Kbd>
    <Kbd>{keys.enter}</Kbd>
    <Kbd>Esc</Kbd>
  </Example>
);

export const LinkSpecimen = () => (
  <div style={{ width: 160 }}>
    <Link href="#domain">Custom domain setup guide</Link>
  </div>
);

export const SeparatorSpecimen = () => (
  <div style={{ width: 320 }}>
    <Separator />
  </div>
);

export const SpinnerSpecimen = () => {
  const [loading, setLoading] = useState(false);
  return (
    <Button variant="primary" loading={loading} onClick={() => setLoading(true)}>
      Save
    </Button>
  );
};

export const SkeletonSpecimen = () => (
  <Example style={{ ...row, gap: 10, width: "fit-content" }}>
    <Skeleton variant="circle" width={32} height={32} />
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <Skeleton width={128} height={16} />
      <Skeleton width={80} height={12} />
    </div>
  </Example>
);

export const SwitchSpecimen = () => (
  <Field.Root style={{ width: 320 }}>
    <Field.Item>
      <Switch defaultChecked />
      <div>
        <Field.Label>Page feedback</Field.Label>
        <Field.Description>Readers can rate each page and leave a comment.</Field.Description>
      </div>
    </Field.Item>
  </Field.Root>
);

const settings = [
  ["Show navigation", true],
  ["Page feedback", true, "Readers can rate each page."],
  ["Audio narration", false],
] as const;

export const SwitchListSpecimen = () => (
  <Example style={{ width: 360, borderRadius: 6, backgroundColor: "var(--mint-surface-0)", boxShadow: "var(--mint-shadow-weak)" }}>
    {settings.map(([label, on, description], index) => (
      <Field.Root key={label} style={{ padding: "12px 16px", borderBottom: index < settings.length - 1 ? "1px solid var(--mint-stroke-base)" : undefined }}>
        <Field.Item style={{ flexDirection: "row-reverse", alignItems: "center", gap: 14 }}>
          <Switch defaultChecked={on} style={{ margin: 0 }} />
          <div style={{ flex: 1, gap: 2 }}>
            <Field.Label style={{ fontSize: 15, fontWeight: 400, lineHeight: "24px" }}>{label}</Field.Label>
            {description ? <Field.Description style={{ fontSize: 14 }}>{description}</Field.Description> : null}
          </div>
        </Field.Item>
      </Field.Root>
    ))}
  </Example>
);

export const CheckboxSpecimen = () => (
  <Field.Root style={{ width: "fit-content" }}>
    <Field.Item>
      <Checkbox defaultChecked />
      <div>
        <Field.Label>Production</Field.Label>
        <Field.Description>Updates will affect your live site.</Field.Description>
      </div>
    </Field.Item>
  </Field.Root>
);

const Check = ({ label, checked }: { label: string; checked: boolean | "indeterminate" }) => (
  <Field.Root>
    <Field.Item>
      <Checkbox checked={checked} />
      <Field.Label>{label}</Field.Label>
    </Field.Item>
  </Field.Root>
);

export const CheckboxGroupSpecimen = () => (
  <Example style={{ display: "flex", flexDirection: "column", gap: 12, width: "fit-content" }}>
    <Check label="All pages" checked="indeterminate" />
    <div className="ui-checkbox-group-group" style={{ paddingLeft: 24 }}>
      <Check label="Introduction" checked />
      <Check label="Quickstart" checked={false} />
      <Check label="API reference" checked={false} />
    </div>
  </Example>
);

export const RadioGroupSpecimen = () => (
  <Example style={{ width: "fit-content" }}>
    <RadioGroup.Root defaultValue="automatic" aria-labelledby="deploys">
      <div id="deploys" className="ui-field-label">
        Deploys
      </div>
      {[
        ["automatic", "Automatic", "Every merge to main goes live."],
        ["manual", "Manual", "Publish from the dashboard."],
      ].map(([value, label, description]) => (
        <Field.Root key={value}>
          <Field.Item>
            <RadioGroup.Item value={value} />
            <div>
              <Field.Label>{label}</Field.Label>
              <Field.Description>{description}</Field.Description>
            </div>
          </Field.Item>
        </Field.Root>
      ))}
    </RadioGroup.Root>
  </Example>
);

export const FieldSpecimen = () => (
  <Field.Root style={{ width: 240 }}>
    <Field.Label>Subdomain</Field.Label>
    <Input placeholder="acme" />
    <Field.Description>
      {status.info}
      Letters, numbers, and dashes.
    </Field.Description>
  </Field.Root>
);

export const FieldInvalidSpecimen = () => (
  <Field.Root style={{ width: 240 }}>
    <Field.Label>Work email</Field.Label>
    <Input type="email" placeholder="ana@example.com" />
    <Field.Description>
      {status.info}
      We send the invite to this address.
    </Field.Description>
  </Field.Root>
);

export const InputGroupSpecimen = () => (
  <InputGroup.Root style={{ width: 240 }}>
    <InputGroup.Input aria-label="Search" placeholder="Search pages" />
    <InputGroup.Addon>
      <Kbd>
        {keys.command}
        <span>K</span>
      </Kbd>
    </InputGroup.Addon>
  </InputGroup.Root>
);

export const TextareaSpecimen = () => (
  <div style={{ width: 240 }}>
    <Textarea aria-label="Description" rows={3} placeholder="What is this page about?" />
  </div>
);

export const NumberFieldSpecimen = () => (
  <NumberField.Root defaultValue={5}>
    <NumberField.Group>
      <NumberField.Decrement />
      <NumberField.Input aria-label="Seats" />
      <NumberField.Increment />
    </NumberField.Group>
  </NumberField.Root>
);

export const OtpFieldSpecimen = () => (
  <OtpField.Root length={6}>
    {[0, 1, 2, 3, 4, 5].map((index) => (
      <Fragment key={index}>
        {index === 3 ? <OtpField.Separator /> : null}
        <OtpField.Input index={index} />
      </Fragment>
    ))}
  </OtpField.Root>
);

const regions = ["Frankfurt", "Virginia", "Tokyo"].map((label) => ({ value: label.toLowerCase(), label }));

export const SelectSpecimen = () => (
  <div style={{ width: 240 }}>
    <Select.Root items={regions}>
      <Select.Trigger aria-label="Region">
        <Select.Value placeholder="Select a region" />
      </Select.Trigger>
      <Select.Popup alignItemWithTrigger>
        {regions.map(({ value, label }) => (
          <Select.Item key={value} value={value}>
            {label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  </div>
);

export function ComboboxSpecimen() {
  const [field, setField] = useState<HTMLDivElement | null>(null);
  return (
  <div style={{ width: 240 }}>
    <Combobox.Root items={regions}>
      <InputGroup.Root ref={setField}>
        <Combobox.Input aria-label="Region" placeholder="Search regions" />
        <Combobox.Trigger aria-label="Show regions">{icons.updown}</Combobox.Trigger>
      </InputGroup.Root>
      <Combobox.Popup anchor={field}>
        <Combobox.Empty>No regions found.</Combobox.Empty>
        <Combobox.List>
          {(region: (typeof regions)[number]) => (
            <Combobox.Item key={region.value} value={region}>
              {region.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Popup>
    </Combobox.Root>
  </div>
  );
}

const TabsExample = ({ tabs, variant }: { tabs: string[]; variant?: string }) => (
  <div style={{ width: "fit-content" }}>
    <Tabs.Root defaultValue={tabs[0]}>
      <Tabs.List variant={variant}>
        {tabs.map((tab) => (
          <Tabs.Tab key={tab} value={tab}>
            {tab}
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs.Root>
  </div>
);
export const TabsSpecimen = () => <TabsExample tabs={["Overview", "Projects", "Settings"]} />;
export const TabsPillSpecimen = () => <TabsExample tabs={["npm", "pnpm", "yarn"]} variant="pill" />;

export const ToggleGroupSpecimen = () => (
  <ToggleGroup defaultValue={["list"]}>
    <Toggle value="list">List</Toggle>
    <Toggle value="grid">Grid</Toggle>
  </ToggleGroup>
);

export const AccordionSpecimen = () => (
  <Accordion.Root defaultValue={["git"]} style={{ width: 480 }}>
    {[
      ["git", "Can I skip connecting a Git provider?", "Yes. Mintlify creates a private repository for you, and you can move it later."],
      ["previews", "Do previews update on every push?", "Yes. Each push builds its own preview."],
      ["domain", "Can I use my own domain?", "Yes. Add it in your dashboard."],
    ].map(([value, title, answer]) => (
      <Accordion.Item key={value} value={value}>
        <Accordion.Header>
          <Accordion.Trigger>{title}</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>{answer}</Accordion.Panel>
      </Accordion.Item>
    ))}
  </Accordion.Root>
);

export const CollapsibleSpecimen = () => (
  <Collapsible.Root className="ui-collapsible" style={{ width: 240, display: "flex" }}>
    <Collapsible.Trigger>Advanced options</Collapsible.Trigger>
    <Collapsible.Panel>Redirects and headers.</Collapsible.Panel>
  </Collapsible.Root>
);

export const CardSpecimen = () => (
  <Card.Root style={{ width: 320 }}>
    {icons.play}
    <Card.Header>
      <Card.Title>
        <a href="#quickstart">Quickstart</a>
      </Card.Title>
      <Card.Description>Get your docs site live in minutes.</Card.Description>
    </Card.Header>
  </Card.Root>
);

export const BannerSpecimen = () => (
  <Banner.Root variant="warning" style={{ width: 648 }}>
    <Banner.Icon>{status.neutral}</Banner.Icon>
    <Banner.Content>
      <Banner.Title>Unpublished changes</Banner.Title>
      <Banner.Description>Visitors see your edits after you publish.</Banner.Description>
    </Banner.Content>
    <Banner.Actions>
      <Button size="small" variant="ghost">
        Dismiss
      </Button>
      <Button size="small" variant="secondary">
        Publish
      </Button>
    </Banner.Actions>
  </Banner.Root>
);

export const BannerVariantsSpecimen = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 648 }}>
    {(
      [
        ["default", status.tray, "Trial ends soon"],
        ["info", status.info, "New CLI version"],
        ["success", status.success, "Domain verified"],
        ["warning", status.neutral, "Unpublished changes"],
        ["destructive", status.destructive, "Deploy failed"],
      ] as const
    ).map(([variant, icon, title]) => (
      <Banner.Root key={variant} variant={variant}>
        <Banner.Icon>{icon}</Banner.Icon>
        <Banner.Content>
          <Banner.Title>{title}</Banner.Title>
        </Banner.Content>
      </Banner.Root>
    ))}
  </div>
);

const header: CSSProperties = { display: "flex", flexDirection: "column", gap: 4, padding: "16px 16px 0" };
const footer: CSSProperties = { display: "flex", justifyContent: "flex-end", gap: 6, padding: 16 };
const corner: CSSProperties = { position: "absolute", top: 2, right: 2 };
const cross = stroke("M4.17 4.17l7.66 7.66M11.83 4.17l-7.66 7.66");

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button variant="primary">Publish</Button>} />
    <Dialog.Popup>
      <div style={{ ...header, paddingRight: 32 }}>
        <Dialog.Title>Publish changes</Dialog.Title>
        <Dialog.Description>Your edits go live for every reader.</Dialog.Description>
      </div>
      <div style={footer}>
        <Dialog.Close render={<Button variant="secondary">Cancel</Button>} />
        <Dialog.Close render={<Button variant="primary">Publish</Button>} />
      </div>
      <Dialog.Close
        render={
          <Button variant="ghost" size="small" iconOnly aria-label="Close" style={corner}>
            {cross}
          </Button>
        }
      />
    </Dialog.Popup>
  </Dialog.Root>
);

export const AlertDialogSpecimen = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger render={<Button variant="destructive">Discard draft</Button>} />
    <AlertDialog.Popup>
      <div style={header}>
        <AlertDialog.Title>Discard draft?</AlertDialog.Title>
        <AlertDialog.Description>You can’t undo this action.</AlertDialog.Description>
      </div>
      <div style={footer}>
        <AlertDialog.Close render={<Button variant="secondary">Cancel</Button>} />
        <AlertDialog.Close render={<Button variant="destructive">Discard</Button>} />
      </div>
    </AlertDialog.Popup>
  </AlertDialog.Root>
);

export const DrawerSpecimen = () => (
  <Drawer.Root>
    <Drawer.Trigger render={<Button variant="secondary">View invoice</Button>} />
    <Drawer.Popup>
      <Drawer.Content style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "20px 20px 0" }}>
          <Drawer.Title>Invoice #1042</Drawer.Title>
          <Drawer.Description>Paid on November 1.</Drawer.Description>
        </div>
        <p style={{ flex: 1, margin: "8px 0 0", padding: "4px 20px 2px" }}>Pro plan, one month: $300.</p>
        <div style={{ ...footer, padding: 20 }}>
          <Drawer.Close render={<Button variant="secondary">Close</Button>} />
        </div>
        <Drawer.Close
          render={
            <Button variant="ghost" size="small" iconOnly aria-label="Close" style={{ ...corner, borderRadius: 8 }}>
              {cross}
            </Button>
          }
        />
      </Drawer.Content>
    </Drawer.Popup>
  </Drawer.Root>
);

export const PopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button variant="secondary">Notifications</Button>} />
    <Popover.Popup>
      <Popover.Title>Notifications</Popover.Title>
      <Popover.Description>You are all caught up.</Popover.Description>
    </Popover.Popup>
  </Popover.Root>
);

export const TooltipSpecimen = () => (
  <div style={{ paddingTop: 120, paddingLeft: 120 }}>
    <Tooltip content="100 requests per minute. Extra requests get a 429." side="top">
      <Button variant="secondary">Rate limit</Button>
    </Tooltip>
  </div>
);

const shortcut = (key: string) => (
  <Kbd>
    {keys.command}
    <span>{key}</span>
  </Kbd>
);

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button variant="secondary">Page actions</Button>} />
    <Menu.Popup>
      <Menu.Item shortcut={shortcut("E")}>
        {icons.pencil}
        Edit page
      </Menu.Item>
      <Menu.Item shortcut={shortcut("D")}>
        {icons.copy}
        Duplicate
      </Menu.Item>
      <Menu.Item>
        {icons.link}
        Copy link
      </Menu.Item>
      <Menu.Separator />
      <Menu.Item data-variant="destructive">
        {icons.bin}
        Delete page
      </Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

export const MenuCheckboxSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button variant="secondary">View options</Button>} />
    <Menu.Popup>
      {[
        ["Line numbers", true],
        ["Word wrap", false],
      ].map(([label, on]) => (
        <Menu.Item key={String(label)} shortcut={<Switch checked={Boolean(on)} tabIndex={-1} aria-hidden />}>
          {label}
        </Menu.Item>
      ))}
      <Menu.Separator />
      {[
        ["Navigation", true],
        ["Page history", false],
      ].map(([label, on]) => (
        <Menu.Item key={String(label)} shortcut={<Checkbox checked={Boolean(on)} tabIndex={-1} aria-hidden />}>
          {label}
        </Menu.Item>
      ))}
    </Menu.Popup>
  </Menu.Root>
);

function MovePage() {
  const manager = Toast.useToastManager();
  return (
    <Button variant="secondary" onClick={() => manager.add({ title: "Page moved to trash.", actionProps: { children: "Undo" } })}>
      Delete page
    </Button>
  );
}

export const ToastSpecimen = () => (
  <Toast.Provider>
    <MovePage />
  </Toast.Provider>
);

type Entry = { value: string; label: string; icon: ReactNode };
type Group = { value: string; items: Entry[] };
const groups: Group[] = [
  {
    value: "Pages",
    items: [
      { value: "quickstart", label: "Quickstart", icon: icons.file },
      { value: "domains", label: "Custom domains", icon: icons.file },
      { value: "api", label: "API reference", icon: icons.file },
    ],
  },
  {
    value: "Actions",
    items: [
      { value: "new", label: "New page", icon: icons.plus },
      { value: "site", label: "Open live site", icon: icons.globe },
    ],
  },
];

export const CommandPaletteSpecimen = () => (
  <CommandPalette.Root>
    <CommandPalette.Trigger render={<Button variant="secondary">Search</Button>} />
    <CommandPalette.Popup items={groups} label="Search">
      <CommandPalette.Input placeholder="Search pages and actions" />
      <CommandPalette.List>
        {(group: Group) => (
          <CommandPalette.Group key={group.value} items={group.items}>
            <CommandPalette.GroupLabel>{group.value}</CommandPalette.GroupLabel>
            <CommandPalette.Collection>
              {(entry: Entry) => (
                <CommandPalette.Item key={entry.value} value={entry} icon={entry.icon}>
                  {entry.label}
                </CommandPalette.Item>
              )}
            </CommandPalette.Collection>
          </CommandPalette.Group>
        )}
      </CommandPalette.List>
      <CommandPalette.Footer>
        <span>
          <Kbd>Esc</Kbd>
          Close
        </span>
        <span>
          <Kbd>{keys.down}</Kbd>
          <Kbd>{keys.up}</Kbd>
          Navigate
        </span>
        <span>
          <Kbd>{keys.enter}</Kbd>
          Select
        </span>
      </CommandPalette.Footer>
    </CommandPalette.Popup>
  </CommandPalette.Root>
);

const members = [
  { id: "1", name: "Ana Lima", email: "ana@example.com", role: "Admin" },
  { id: "2", name: "Ben Ito", email: "ben@example.com", role: "Editor" },
  { id: "3", name: "Cleo Hart", email: "cleo@example.com", role: "Viewer" },
];

export const DataTableSpecimen = () => (
  <div style={{ width: 648 }}>
    <DataTable
      aria-label="Members"
      data={members}
      getRowId={(member) => member.id}
      columns={[
        { id: "name", header: <span style={{ display: "block", width: 258 }}>Name</span>, value: (member) => member.name },
        { id: "email", header: <span style={{ display: "block", width: 254 }}>Email</span>, value: (member) => member.email },
        { id: "role", header: <span style={{ display: "block", width: 68 }}>Role</span>, value: (member) => member.role },
      ]}
    />
  </div>
);

const third = { width: "33.333%" };

export const TableSpecimen = () => (
  <div style={{ width: 648 }}>
    <Table.Root style={{ tableLayout: "fixed" }}>
      <Table.Header>
        <Table.Row>
          <Table.Head style={third}>Plan</Table.Head>
          <Table.Head style={third}>Description</Table.Head>
          <Table.Head style={third} data-numeric>
            Requests
          </Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {[
          ["Free", "Free plan, per minute", "100"],
          ["Pro", "Pro plan, per minute", "10,000"],
        ].map(([plan, description, requests]) => (
          <Table.Row key={plan}>
            <Table.Cell>{plan}</Table.Cell>
            <Table.Cell>{description}</Table.Cell>
            <Table.Cell data-numeric>{requests}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  </div>
);

export const PaginationSpecimen = () => <Pagination page={1} pageCount={10} siblings={4} onPageChange={() => {}} />;

const chapters = ["Introduction", "Quickstart", "Authentication", "Webhooks", "Rate limits", "Pagination", "Errors", "Versioning", "SDKs", "Changelog"];

export const ScrollAreaSpecimen = () => (
  <ScrollArea.Root style={{ width: 240, height: 192 }}>
    <ScrollArea.Viewport>
      <ScrollArea.Content style={{ display: "flex", flexDirection: "column", gap: 8, padding: 12 }}>
        {chapters.map((chapter) => (
          <span key={chapter}>{chapter}</span>
        ))}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical" />
  </ScrollArea.Root>
);

const folder = stroke(
  "M1.83 12.17v-9c0-.37.3-.67.67-.67h3.81c.22 0 .43.11.55.3l.94 1.4c.13.19.34.3.56.3h5.14c.37 0 .67.3.67.67v7a.67.67 0 0 1-.67.66h-11a.67.67 0 0 1-.67-.66z",
);
const folderOpen = stroke(
  "M5.19 7.65a.67.67 0 0 1 .64-.48h8.39c.22 0 .38.21.32.42l-1.4 4.76a.67.67 0 0 1-.64.48H3.67zM3.67 12.83H2.5a.67.67 0 0 1-.67-.66v-9c0-.37.3-.67.67-.67h3.81c.22 0 .43.11.55.3L8 4.5h4.83c.37 0 .67.3.67.67v2M1.83 12.17V7.33M2.5 12.83h.67c.29 0 .55-.19.64-.48l1.47-5.02",
);

export const FileTreeSpecimen = () => (
  <FileTree.Root style={{ width: "fit-content", maxWidth: 250 }}>
    <FileTree.File name="docs.json" icon={icons.file} />
    <FileTree.Folder name="guides" icon={folderOpen} defaultOpen>
      <FileTree.File name="quickstart.mdx" icon={icons.file} />
      <FileTree.File name="custom-domain.mdx" icon={icons.file} />
    </FileTree.Folder>
    <FileTree.Folder name="api-reference" icon={folder} />
    <FileTree.File name="README.md" icon={icons.file} />
  </FileTree.Root>
);

const source = `const res = await fetch(url);
const page = await res.json();
console.log(page.title);`;

export const CodeBlockSpecimen = () => (
  <CodeBlock.Root language="ts" style={{ width: 648 }}>
    <CodeBlock.Header>
      <CodeBlock.Title>fetch.ts</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.Copy value={source} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content lineNumbers highlight>
      {source}
    </CodeBlock.Content>
  </CodeBlock.Root>
);

// The sign-in page at app.mintlify.com, where Mentha is used in the product.
const forgot: CSSProperties = { fontSize: 13, lineHeight: "20px", display: "block", padding: 0, borderRadius: 0 };
const eye = (
  <svg viewBox="0 0 24 24" style={{ width: 16, height: 16, margin: 0, color: "var(--mint-grey-8)" }} aria-hidden>
    <mask id="eye" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
      <rect width="24" height="24" fill="black" />
      <g fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" />
        <path d="M21.4974 11.0946C16.66 2.96839 7.33998 2.96848 2.50257 11.0947C2.17069 11.6523 2.17069 12.3479 2.50257 12.9054C7.33998 21.0316 16.66 21.0315 21.4974 12.9053C21.8293 12.3477 21.8293 11.6521 21.4974 11.0946Z" />
      </g>
    </mask>
    <rect width="24" height="24" mask="url(#eye)" fill="currentColor" />
  </svg>
);

export const LoginFormSpecimen = () => (
  <Form style={{ width: 388 }}>
    <Field.Root>
      <Field.Label>Enter your email</Field.Label>
      <Input type="email" placeholder="name@email.com" />
    </Field.Root>
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <label className="ui-field-label" htmlFor="password">
          Enter your password
        </label>
        <Link href="#forgot" style={forgot}>
          Forgot password?
        </Link>
      </div>
      <InputGroup.Root>
        <InputGroup.Input id="password" type="password" />
        <InputGroup.Addon style={{ color: "var(--mint-icon-weak)" }}>{eye}</InputGroup.Addon>
      </InputGroup.Root>
    </div>
    <Button variant="primary" disabled style={{ width: "100%" }}>
      Continue
    </Button>
  </Form>
);

export const LoginForgotSpecimen = () => (
  <Example style={{ width: "fit-content" }}>
    <Link href="#forgot" style={forgot}>
      Forgot password?
    </Link>
  </Example>
);

export const LoginSignUpSpecimen = () => (
  <Text variant="text-14" style={{ width: 388, display: "flex", justifyContent: "center", gap: 4 }}>
    Don't have an account?
    <Link href="#start" style={{ fontSize: 14, fontWeight: 500, lineHeight: "20px", padding: 0, borderRadius: 0 }}>
      Get started
    </Link>
  </Text>
);
