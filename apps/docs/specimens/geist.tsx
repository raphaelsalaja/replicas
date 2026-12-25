"use client";

import {
  Accordion,
  AlertDialog,
  Autocomplete,
  Button,
  Combobox,
  ContextMenu,
  Dialog,
  Drawer,
  Field,
  Fieldset,
  Input,
  Menu,
  Meter,
  PreviewCard,
  Progress,
  ScrollArea,
  Select,
  Slider,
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
  stop: "M10.9 0a1 1 0 0 1 .7.3l4.1 4.1.07.07a1 1 0 0 1 .23.63v5.8a1 1 0 0 1-.3.7l-4.1 4.1a1 1 0 0 1-.7.3H5a1 1 0 0 1-.53-.23l-.08-.06-4.1-4.1A1 1 0 0 1 0 10.9V5.1a1 1 0 0 1 .3-.7L4.4.3A1 1 0 0 1 5 0h5.9M1.5 5.3v5.4l3.8 3.8h5.4l3.8-3.8V5.3l-3.8-3.8H5.3zM8 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2m.75-1.25h-1.5v-5h1.5z",
};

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
        <div
          style={{
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: 12,
            minHeight: 36,
            marginTop: 20,
            padding: "6px 12px",
            border: "1px solid var(--ds-red-100)",
            borderRadius: "var(--radius-control)",
            backgroundColor: "var(--ds-red-200)",
            color: "var(--ds-red-900)",
            fontSize: 14,
            lineHeight: "20px",
          }}
        >
          <span style={{ display: "flex" }}>{icon(icons.stop, 14)}</span>
          Deleting next-year-boilerplate cannot be undone.
        </div>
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

export const FieldsetSpecimen = () => (
  <Fieldset.Root style={{ width: 812 }}>
    <Fieldset.Legend>Account Settings</Fieldset.Legend>
  </Fieldset.Root>
);

export const FieldsetDisabledSpecimen = () => (
  <Fieldset.Root disabled style={{ width: 812 }}>
    <Fieldset.Legend>Transfer Project</Fieldset.Legend>
  </Fieldset.Root>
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
