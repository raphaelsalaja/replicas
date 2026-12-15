"use client";

import {
  Accordion,
  AlertDialog,
  Autocomplete,
  Banner,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Card,
  CodeBlock,
  Combobox,
  CommandPalette,
  ContextMenu,
  DataTable,
  Dialog,
  Drawer,
  Empty,
  Field,
  FileTree,
  Input,
  InputGroup,
  Link,
  Menu,
  Meter,
  ModelSelector,
  PreviewCard,
  Progress,
  PromptInput,
  ScrollArea,
  Select,
  Slider,
  Suggestion,
  Tag,
  Text,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
} from "@replicas/ui";
import type { CSSProperties, ReactNode } from "react";

// What each vercel.com/geist (or v0.app) example holds, rebuilt from the replicas' own parts.

const icon = (d: string, size = 16) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="currentColor" aria-hidden>
    <path fillRule="evenodd" d={d} />
  </svg>
);

const icons = {
  chart: "M12.5 1H14v14h-1.5zM7.25 6h1.5v9h-1.5zM3.5 10H2v5h1.5z",
  chevronDown: "M8.7 10.85a1 1 0 0 1-1.4 0L1.93 5.5 3 4.44l5 5 5-5 1.06 1.06z",
  chevronRight: "m5.5 1.94.53.53 4.82 4.82a1 1 0 0 1 0 1.42l-4.82 4.82-.53.53L4.44 13l.53-.53L9.44 8 4.97 3.53 4.44 3z",
  envelope:
    "M13.26 3.5H2.74L8 8.01zM1.5 4.42v7.08a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V4.42L8.49 9.57 8 9.99l-.49-.42zM0 2h16v9.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 0 11.5V2",
  info: "M14.5 8a6.5 6.5 0 1 0-13 0 6.5 6.5 0 0 0 13 0M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16m-.25-9a1 1 0 0 1 1 1v4.25h-1.5V8.5h-1V7zM8 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2",
  lock: "M8 3a3 3 0 0 1 3 3v1h1v4.5c0 .83-.67 1.5-1.5 1.5h-5A1.5 1.5 0 0 1 4 11.5V7h1V6a3 3 0 0 1 3-3m0 1.5c-.83 0-1.5.67-1.5 1.5v1h3V6c0-.83-.67-1.5-1.5-1.5",
  microphone:
    "M8.5 1.5h-1C6.67 1.5 6 2.17 6 3v4c0 .83.67 1.5 1.5 1.5h1c.83 0 1.5-.67 1.5-1.5V3c0-.83-.67-1.5-1.5-1.5M7.5 0a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3V3a3 3 0 0 0-3-3zm-.25 13.2V16h1.5v-2.79a6.8 6.8 0 0 0 5.79-5.02l.19-.73-1.46-.37-.18.72a5.25 5.25 0 0 1-10.17 0l-.2-.72-1.44.37.18.73a6.8 6.8 0 0 0 5.8 5.02",
  plus: "M8.75 2.25V1.5h-1.5v5.75H1.5v1.5h5.75v5.75h1.5V8.75h5.75v-1.5H8.75z",
  search: "M6.5 1.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10m5.1 9.04a6.5 6.5 0 1 0-1.06 1.06l3.96 3.96 1.06-1.06z",
  searchModels:
    "M1.5 6.5a5 5 0 1 1 10 0 5 5 0 0 1-10 0m5-6.5a6.5 6.5 0 1 0 4.04 11.6l3.43 3.43.53.53 1.06-1.06-.53-.53-3.43-3.43A6.5 6.5 0 0 0 6.5 0",
  stop: "M10.9 0a1 1 0 0 1 .7.3l4.1 4.1.07.07a1 1 0 0 1 .23.63v5.8a1 1 0 0 1-.3.7l-4.1 4.1a1 1 0 0 1-.7.3H5a1 1 0 0 1-.53-.23l-.08-.06-4.1-4.1A1 1 0 0 1 0 10.9V5.1a1 1 0 0 1 .3-.7L4.4.3A1 1 0 0 1 5 0h5.9M1.5 5.3v5.4l3.8 3.8h5.4l3.8-3.8V5.3l-3.8-3.8H5.3zM8 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2m.75-1.25h-1.5v-5h1.5z",
};

// The rings light up from the inside out with the size of the model.
const ringed = (lit: number) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <path
      fill="currentColor"
      d="M7 7.25C7 7.11193 7.11193 7 7.25 7H8.75C8.88807 7 9 7.11193 9 7.25V8.75C9 8.88807 8.88807 9 8.75 9H7.25C7.11193 9 7 8.88807 7 8.75V7.25Z"
    />
    <path stroke={lit > 1 ? "currentColor" : "var(--ds-gray-500)"} d="M4 6C4 4.89543 4.89543 4 6 4L10 4C11.1046 4 12 4.89543 12 6V10C12 11.1046 11.1046 12 10 12H6C4.89543 12 4 11.1046 4 10L4 6Z" />
    <path stroke={lit > 2 ? "currentColor" : "var(--ds-gray-500)"} d="M1 5C1 2.79086 2.79086 1 5 1L11 1C13.2091 1 15 2.79086 15 5V11C15 13.2091 13.2091 15 11 15H5C2.79086 15 1 13.2091 1 11V5Z" />
  </svg>
);
const model = ringed(3);

const fastModel = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden>
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M31 8.75C35.5563 8.75 39.25 12.4437 39.25 17V31C39.25 35.5563 35.5563 39.25 31 39.25H17C12.4437 39.25 8.75 35.5563 8.75 31V17C8.75 12.4437 12.4437 8.75 17 8.75H31ZM26.9844 14.0098C26.8457 14.0347 26.7183 14.1054 26.6221 14.2109L17.5342 25.5479C17.4604 25.6278 17.4061 25.7258 17.3779 25.832C17.3498 25.9382 17.348 26.05 17.3721 26.1572C17.3962 26.2644 17.446 26.3635 17.5166 26.4463C17.5873 26.5291 17.6769 26.5932 17.7773 26.6318L22.4541 27.0996L21.2676 33.2061C21.2408 33.3479 21.2597 33.495 21.3213 33.625C21.3829 33.755 21.484 33.8609 21.6094 33.9268C21.7347 33.9926 21.8779 34.0151 22.0166 33.9902C22.1551 33.9653 22.2817 33.8944 22.3779 33.7891L31.4668 22.4521C31.5392 22.3723 31.5917 22.2753 31.6191 22.1699C31.6466 22.0644 31.648 21.9531 31.624 21.8467C31.5994 21.7399 31.5502 21.6408 31.4795 21.5586C31.4087 21.4763 31.3189 21.4132 31.2188 21.375L26.5439 20.9072L27.7334 14.7939C27.7602 14.6521 27.7412 14.505 27.6797 14.375C27.618 14.245 27.517 14.1391 27.3916 14.0732C27.2662 14.0074 27.1231 13.9849 26.9844 14.0098Z"
    />
    <path
      stroke="currentColor"
      strokeWidth="4.5"
      d="M3 15C3 8.37258 8.37258 3 15 3L33 3C39.6274 3 45 8.37258 45 15V33C45 39.6274 39.6274 45 33 45H15C8.37258 45 3 39.6274 3 33V15Z"
    />
  </svg>
);

const react = (
  <svg viewBox="-11.5 -10.23174 23 20.46348" fill="none" stroke="currentColor" aria-hidden>
    <circle r="2.05" fill="currentColor" stroke="none" />
    <ellipse rx="11" ry="4.2" />
    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
  </svg>
);

const fill: CSSProperties = { width: "100%" };
const secondary: CSSProperties = { margin: 0, color: "var(--ds-gray-900)", lineHeight: "20px" };

export const SelectSpecimen = () => {
  const items = ["Default", "Option 1", "Option 2", "Option 3"].map((label) => ({ value: label, label }));
  return (
    <Select.Root items={items} defaultValue="Default">
      {/* A native select is as wide as its longest option. */}
      <Select.Trigger aria-label="Default" style={{ width: 103 }}>
        <Select.Value />
      </Select.Trigger>
      <Select.Popup>
        {items.map((item) => (
          <Select.Item key={item.value} value={item.value}>
            {item.label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  );
};

export const SliderSpecimen = () => (
  <Slider.Root defaultValue={50} min={0} max={100} aria-label="Value">
    <Slider.Control />
  </Slider.Root>
);

export const ProgressSpecimen = () => (
  <Progress.Root value={30} aria-label="Progress" style={fill}>
    <Progress.Track />
  </Progress.Root>
);

export const MeterSpecimen = () => (
  <Meter.Root value={30} aria-label="Progress" style={fill}>
    <Meter.Track />
  </Meter.Root>
);

export const ToggleGroupSpecimen = () => (
  <ToggleGroup size="medium" defaultValue={["source"]} aria-label="View">
    <Toggle value="source">Source</Toggle>
    <Toggle value="output">Output</Toggle>
  </ToggleGroup>
);

const numbers = ["One", "Two", "Three"];

export const ComboboxSpecimen = () => (
  <div style={{ width: 812, flexShrink: 0 }}>
    <Combobox.Root items={numbers} autoHighlight="always">
      <Combobox.Input aria-label="Search" placeholder="Search..." style={fill} />
      <Combobox.Popup>
        <Combobox.List>
          {(name: string) => (
            <Combobox.Item key={name} value={name}>
              {name}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Popup>
    </Combobox.Root>
  </div>
);

export const AutocompleteSpecimen = () => (
  <div style={{ width: 812, flexShrink: 0 }}>
    <Autocomplete.Root items={numbers} autoHighlight>
      <Autocomplete.Input aria-label="Search" placeholder="Search..." style={fill} />
      <Autocomplete.Popup>
        <Autocomplete.List>
          {(name: string) => (
            <Autocomplete.Item key={name} value={name}>
              {name}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Popup>
    </Autocomplete.Root>
  </div>
);

export const AccordionSpecimen = () => (
  <Accordion.Root style={fill}>
    {["Question A"].map((title) => (
      <Accordion.Item key={title} value={title}>
        <Accordion.Header>
          <Accordion.Trigger>{title}</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>Lorem ipsum dolor sit amet.</Accordion.Panel>
      </Accordion.Item>
    ))}
  </Accordion.Root>
);

const rabbit = "The Evil Rabbit Jumped over the Fence";

export const TooltipSpecimen = () => (
  <div style={{ paddingTop: 80 }}>
    <Tooltip content={rabbit} side="top">
      <Button variant="ghost">Search</Button>
    </Tooltip>
  </div>
);

export const PreviewCardSpecimen = () => (
  <div style={{ paddingTop: 120 }}>
    <PreviewCard.Root>
      <PreviewCard.Trigger href="#">Top</PreviewCard.Trigger>
      <PreviewCard.Popup side="top" align="center">
        <span style={{ color: "var(--ds-gray-1000)", fontSize: 16, lineHeight: "24px" }}>{rabbit}</span>
      </PreviewCard.Popup>
    </PreviewCard.Root>
  </div>
);

const Footer = ({ children, between }: { children: ReactNode; between?: boolean }) => (
  <div style={{ display: "flex", justifyContent: between ? "space-between" : "flex-end", gap: 8, padding: 12 }}>{children}</div>
);

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button>Remove member</Button>} />
    <Dialog.Popup>
      <div style={{ display: "flex", flexDirection: "column", padding: 20 }}>
        <Dialog.Title>Create Token</Dialog.Title>
        <Dialog.Description style={{ marginTop: 8 }}>
          Enter a unique name for your token to differentiate it from other tokens and then select the scope.
        </Dialog.Description>
        <p style={{ ...secondary, margin: "20px 0 1px" }}>Some content contained within the modal.</p>
      </div>
      <Footer between>
        <Dialog.Close render={<Button size="small">Cancel</Button>} />
        <Dialog.Close render={<Button size="small" variant="primary">Submit</Button>} />
      </Footer>
    </Dialog.Popup>
  </Dialog.Root>
);

export const AlertDialogSpecimen = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger render={<Button>Delete project</Button>} />
    <AlertDialog.Popup>
      <div style={{ display: "flex", flexDirection: "column", padding: 20 }}>
        <AlertDialog.Title>Delete Project</AlertDialog.Title>
        <AlertDialog.Description style={{ marginTop: 8 }}>
          <span style={{ fontWeight: 500 }}>next-year-boilerplate</span> and all its deployments, domains, and environment variables will be
          permanently deleted.
        </AlertDialog.Description>
        <Banner.Root
          variant="error"
          style={{ marginTop: 20, borderColor: "var(--ds-red-100)", backgroundColor: "var(--ds-red-200)" }}
        >
          <Banner.Icon>{icon(icons.stop)}</Banner.Icon>
          <Banner.Content>
            <Banner.Description>Deleting next-year-boilerplate cannot be undone.</Banner.Description>
          </Banner.Content>
        </Banner.Root>
        <label htmlFor="confirm" style={{ marginTop: 24, marginBottom: 8, lineHeight: "20px", color: "var(--ds-gray-1000)" }}>
          To confirm, type the project name “<b style={{ fontWeight: 600 }}>next-year-boilerplate</b>”
        </label>
        <Input id="confirm" style={{ marginBottom: 1 }} />
      </div>
      <Footer between>
        <AlertDialog.Close render={<Button size="small">Cancel</Button>} />
        <Button size="small" variant="error" disabled>
          Delete Project
        </Button>
      </Footer>
    </AlertDialog.Popup>
  </AlertDialog.Root>
);

export const DrawerSpecimen = () => (
  <Drawer.Root>
    <Drawer.Trigger render={<Button>File details</Button>} />
    <Drawer.Popup>
      <Drawer.Content style={{ display: "flex", boxSizing: "border-box", height: "100%", flexDirection: "column", padding: 24 }}>
        <Drawer.Title>Sheet Title</Drawer.Title>
        <Drawer.Description>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Drawer.Description>
        <p style={{ ...secondary, flex: 1, marginTop: 56 }}>
          Eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <Drawer.Close render={<Button variant="secondary">Close</Button>} />
          <Button variant="primary">Next</Button>
        </div>
      </Drawer.Content>
    </Drawer.Popup>
  </Drawer.Root>
);

function ShowToast() {
  const manager = Toast.useToastManager();
  return <Button onClick={() => manager.add({ title: "The Evil Rabbit jumped over the fence." })}>Save changes</Button>;
}

export const ToastSpecimen = () => (
  <Toast.Provider>
    <ShowToast />
  </Toast.Provider>
);

export const EmptySpecimen = () => (
  <Empty.Root style={{ ...fill, boxSizing: "border-box" }}>
    <Empty.Icon>{icon(icons.chart, 32)}</Empty.Icon>
    <Empty.Title>Title</Empty.Title>
    <Empty.Description>A message conveying the state of the product.</Empty.Description>
  </Empty.Root>
);

export const LinkSpecimen = () => (
  <span style={{ fontSize: 14, lineHeight: "20px" }}>
    <Link href="#" external>
      Learn more
    </Link>
  </span>
);

export const CardSpecimen = () => (
  <Card.Root style={fill}>
    <Card.Header>
      <Card.Title>Account Settings</Card.Title>
      <Card.Description>Manage your account preferences and settings</Card.Description>
    </Card.Header>
    <Card.Footer>
      <span style={{ marginRight: "auto", color: "var(--ds-gray-900)" }}>
        Need help?{" "}
        <a href="#" style={{ color: "light-dark(var(--ds-blue-700), var(--ds-blue-900))", textDecoration: "none" }}>
          View documentation
        </a>
      </span>
      <Button size="small" variant="primary">
        Save Changes
      </Button>
    </Card.Footer>
  </Card.Root>
);

export const BannerSpecimen = () => (
  <Banner.Root style={fill}>
    <Banner.Icon>{icon(icons.info)}</Banner.Icon>
    <Banner.Content>
      <Banner.Description>This note details some information.</Banner.Description>
    </Banner.Content>
    <Banner.Actions>
      <Button size="small" variant="primary">
        Upgrade
      </Button>
    </Banner.Actions>
  </Banner.Root>
);

export const ButtonGroupSpecimen = () => (
  <ButtonGroup aria-label="Save">
    <Button size="small" variant="primary">
      Save
    </Button>
    <Button size="small" variant="primary" iconOnly aria-label="Select save method">
      {icon(icons.chevronDown)}
    </Button>
  </ButtonGroup>
);

export const InputGroupSpecimen = () => (
  <InputGroup.Root>
    <InputGroup.Addon>{icon(icons.search)}</InputGroup.Addon>
    <InputGroup.Input placeholder="Enter some text..." aria-label="Search" />
  </InputGroup.Root>
);

export const FieldSpecimen = () => (
  <Field.Root style={{ ...fill, boxSizing: "border-box", padding: 24 }}>
    <Field.Label>Email Address</Field.Label>
    <Field.Control placeholder="Enter email address..." />
  </Field.Root>
);

export const FieldErrorSpecimen = () => (
  <Field.Root validationMode="onBlur" style={fill}>
    <Field.Label>Email Address</Field.Label>
    <Field.Control required placeholder="Enter email address..." />
    <Field.Error match="valueMissing">This email address is already in use.</Field.Error>
  </Field.Root>
);

export const ScrollAreaSpecimen = () => (
  <ScrollArea.Root style={{ width: "100%", height: 220 }}>
    <ScrollArea.Viewport>
      <ScrollArea.Content style={{ display: "flex", minWidth: 0, flexDirection: "column", gap: 16 }}>
        {[0, 1].map((key) => (
          <div key={key} style={{ width: 256, height: 256, flexShrink: 0, backgroundColor: "var(--ds-gray-1000)" }} />
        ))}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar />
  </ScrollArea.Root>
);

export const FileTreeSpecimen = () => (
  <FileTree.Root style={fill}>
    <FileTree.Folder name=".vercel" defaultOpen>
      <FileTree.Folder name="output" defaultOpen>
        <FileTree.Folder name="functions" defaultOpen>
          <FileTree.Folder name="edge.func" defaultOpen>
            <FileTree.File name=".vc-config.json" />
            <FileTree.File name="index.js" />
          </FileTree.Folder>
        </FileTree.Folder>
      </FileTree.Folder>
    </FileTree.Folder>
    <FileTree.Folder name="app" />
  </FileTree.Root>
);

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Account</Button>} />
    <Menu.Popup>
      <Menu.Item>One</Menu.Item>
      <Menu.Item>Two</Menu.Item>
      <Menu.Item>Three</Menu.Item>
      <Menu.Item>Test for Link</Menu.Item>
      <Menu.Item style={{ color: "var(--ds-red-900)" }}>Delete</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

export const ContextMenuSpecimen = () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger style={{ padding: 40 }}>Right click here</ContextMenu.Trigger>
    <ContextMenu.Popup style={{ width: 160 }}>
      {["Item one", "Item Two", "Item Three", "Item Four"].map((label) => (
        <ContextMenu.Item key={label}>{label}</ContextMenu.Item>
      ))}
    </ContextMenu.Popup>
  </ContextMenu.Root>
);

const commands = [
  { value: "Suggestions", items: ["Figma Import"] },
  { value: "Commands", items: ["Import Extension", "Manage Extensions"] },
  { value: "Collaboration", items: ["Flags Explorer"] },
];

export const CommandPaletteSpecimen = () => (
  <CommandPalette.Root>
    <CommandPalette.Trigger render={<Button />}>Open command menu</CommandPalette.Trigger>
    <CommandPalette.Popup items={commands}>
      <CommandPalette.Input placeholder="What do you need?" />
      <CommandPalette.List>
        {(group: (typeof commands)[number]) => (
          <CommandPalette.Group key={group.value} items={group.items}>
            <CommandPalette.GroupLabel>{group.value}</CommandPalette.GroupLabel>
            <CommandPalette.Collection>
              {(label: string) => (
                <CommandPalette.Item key={label} value={label}>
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

const source = `// Usage:
//   enabled by \`--debug-prerender\`
//   route patterns: [id...] or [...id]
//   NODE_OPTIONS='--debug-prerender' node
function MyComponent(props) {
  return (
    <div>
      <h1>Hello, {props.name}!</h1>
      <p>This is an example React component.</p>
    </div>
  );
}`;

export const CodeBlockSpecimen = () => (
  <CodeBlock.Root language="jsx" style={fill}>
    <CodeBlock.Header>
      <CodeBlock.Title>
        {react}
        Table.jsx
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.Copy value={source} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content lineNumbers highlight>
      {source}
    </CodeBlock.Content>
  </CodeBlock.Root>
);

export const BreadcrumbsSpecimen = () => (
  <Breadcrumbs.Root style={fill}>
    <Breadcrumbs.Item>
      <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    </Breadcrumbs.Item>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Item>
      <Breadcrumbs.Page>Dashboard</Breadcrumbs.Page>
    </Breadcrumbs.Item>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Item>
      <Breadcrumbs.Link href="#">Overview</Breadcrumbs.Link>
    </Breadcrumbs.Item>
  </Breadcrumbs.Root>
);

export const TagSpecimen = () => <Tag>Label</Tag>;

const rows = [1, 2, 3].map((n) => ({ id: String(n), a: `Value ${n}.1`, b: `Value ${n}.2`, c: `Value ${n}.3` }));

export const DataTableSpecimen = () => (
  <div style={{ width: 812, flexShrink: 0 }}>
    <DataTable
      aria-label="Rows"
      variant="interactive"
      data={rows}
      getRowId={(row) => row.id}
      columns={[
        { id: "a", header: "Col 1", value: (row) => row.a },
        { id: "b", header: "Col 2", value: (row) => row.b },
        { id: "c", header: "Col 3", value: (row) => row.c },
      ]}
    />
  </div>
);

export const SuggestionSpecimen = () => (
  <Suggestion.List>
    <Suggestion.Item icon={icon(icons.envelope)}>Contact Form</Suggestion.Item>
  </Suggestion.List>
);

const V0 = ({ children }: { children: string }) => (
  <span>
    <span style={{ fontFeatureSettings: '"ss09"' }}>v0</span> {children}
  </span>
);

export const PromptInputSpecimen = () => (
  <PromptInput.Root style={fill}>
    <PromptInput.Textarea aria-label="Message" placeholder="Ask v0 to build…" />
    <PromptInput.Footer>
      <PromptInput.Actions>
        <ModelSelector.Root>
          <ModelSelector.Trigger icon={model}>
            <V0>Max</V0>
          </ModelSelector.Trigger>
        </ModelSelector.Root>
        <PromptInput.Button iconOnly aria-label="Dictate">
          {icon(icons.microphone)}
        </PromptInput.Button>
      </PromptInput.Actions>
      <PromptInput.Submit disabled />
    </PromptInput.Footer>
  </PromptInput.Root>
);

const bar: CSSProperties = { display: "flex", boxSizing: "border-box", alignItems: "center", gap: 8, margin: "0 -6px" };
const line = "1px solid var(--ds-gray-200)";

export const ModelSelectorSpecimen = () => (
  <ModelSelector.Root>
    <ModelSelector.Trigger icon={model}>
      <V0>Max</V0>
    </ModelSelector.Trigger>
    <ModelSelector.Popup>
      <div style={{ ...bar, height: 45, marginTop: -6, marginBottom: 6, padding: "0 14px", borderBottom: line, color: "var(--ds-gray-700)" }}>
        <span style={{ display: "flex", width: 20, justifyContent: "center", marginRight: -1, paddingLeft: 1 }}>{icon(icons.searchModels, 14)}</span>
        <span style={{ paddingLeft: 2 }}>Search models</span>
      </div>
      <ModelSelector.RadioGroup value="max" style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <ModelSelector.Item value="mini" icon={ringed(1)}>
          <V0>Mini</V0>
        </ModelSelector.Item>
        <ModelSelector.Item value="pro" icon={ringed(2)}>
          <V0>Pro</V0>
        </ModelSelector.Item>
        <ModelSelector.Item value="max" icon={model}>
          <V0>Max</V0>
        </ModelSelector.Item>
        <ModelSelector.Item
          value="fast"
          icon={fastModel}
          badge={icon(icons.lock)}
          disabled
        >
          <V0>Max Fast</V0>
        </ModelSelector.Item>
      </ModelSelector.RadioGroup>
      <div style={{ ...bar, height: 49, marginTop: 6, padding: "0 14px", gap: 10, borderTop: line, fontWeight: 500 }}>
        <span style={{ display: "flex", color: "var(--ds-gray-900)" }}>{icon(icons.plus)}</span>
        <span style={{ flex: 1 }}>Browse models</span>
        <span style={{ display: "flex", color: "var(--ds-gray-900)" }}>{icon(icons.chevronRight)}</span>
      </div>
      <div style={{ ...bar, height: 45, marginBottom: -6, padding: "0 12px", borderTop: line }}>Log in to pick more models</div>
    </ModelSelector.Popup>
  </ModelSelector.Root>
);

const heading = (variant: string, label: string) => () => (
  <Text variant={variant}>
    {label} <strong>with Subtle</strong>
  </Text>
);
const body = (variant: string, label: string, after = "") => () => (
  <Text variant={variant} tone="secondary">
    {label} <strong>with Strong</strong>
    {after}
  </Text>
);

export const TextHeading32Specimen = heading("heading-32", "Heading 32");
export const TextHeading20Specimen = heading("heading-20", "Heading 20");
export const TextHeading16Specimen = heading("heading-16", "Heading 16");
export const TextCopy14Specimen = body("copy-14", "Copy 14");
export const TextLabel14Specimen = body("label-14", "Label 14");
export const TextLabel13Specimen = () => (
  <Text variant="label-13" tone="secondary">
    Label 13 <strong>with Strong, and Tabular (123)</strong>
  </Text>
);
export const TextLabel12Specimen = body("label-12", "Label 12", ", AND CAPS");
