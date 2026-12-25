"use client";

import {
  Autocomplete,
  Button,
  Checkbox,
  CheckboxGroup,
  Collapsible,
  Combobox,
  Dialog,
  Field,
  Fieldset,
  Menu,
  PasswordField,
  Popover,
  Select,
  Switch,
  Tabs,
  Toast,
  Toolbar,
  Tooltip,
} from "@replicas/ui";
import { type CSSProperties, } from "react";

// What each kumo-ui.com example holds, rebuilt from the replicas' own parts.

const phosphor = (d: string) => (
  <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden>
    <path d={d} />
  </svg>
);

const icons = {
  gearSix: phosphor("M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"),
  search: phosphor("M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"),
  x: phosphor("M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"),
  filter: phosphor("M200,136a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,136Zm32-56H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16Zm-80,96H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16Z"),
};

export const CollapsibleSpecimen = () => (
  <Collapsible.Root>
    <Collapsible.Trigger>What is Kumo?</Collapsible.Trigger>
    <Collapsible.Panel>Kumo is Cloudflare's new design system.</Collapsible.Panel>
  </Collapsible.Root>
);

const fruits = ["Apple", "Banana", "Cherry"];

export const SelectSpecimen = () => (
  <Select.Root items={fruits.map((fruit) => ({ value: fruit, label: fruit }))} defaultValue="Apple">
    <Select.Trigger aria-label="Favorite fruit" style={{ width: 200 }}>
      <Select.Value />
    </Select.Trigger>
    <Select.Popup>
      {fruits.map((fruit) => (
        <Select.Item key={fruit} value={fruit}>
          {fruit}
        </Select.Item>
      ))}
    </Select.Popup>
  </Select.Root>
);

const orchard =
  "Apple Apricot Avocado Banana Blackberry Blueberry Cantaloupe Cherry Coconut Cranberry Date Dragon_Fruit Fig Grape Grapefruit Guava Honeydew Kiwi Lemon Lime Lychee Mango Nectarine Orange Papaya Passion_Fruit Peach Pear Persimmon Pineapple Plum Pomegranate Raspberry Starfruit Strawberry Tangerine Watermelon"
    .split(" ")
    .map((fruit) => fruit.replace("_", " "));

export const ComboboxSpecimen = () => (
  <Combobox.Root items={orchard} defaultValue="Apple" autoHighlight="always">
    <Combobox.Input aria-label="Fruit" placeholder="Select a fruit…" style={{ position: "fixed", top: 308, left: 40, width: 519.5, margin: 0, borderRadius: 8 }} />
    <Combobox.Popup aria-label="Fruit">
      <Combobox.List>
        {(fruit: string) => (
          <Combobox.Item key={fruit} value={fruit}>
            {fruit}
          </Combobox.Item>
        )}
      </Combobox.List>
    </Combobox.Popup>
  </Combobox.Root>
);

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button>Open Dialog</Button>} />
    <Dialog.Popup>
      <div style={{ padding: 32 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 16 }}>
          <Dialog.Title>Modal Title</Dialog.Title>
          <Dialog.Close
            render={
              <Button variant="ghost" iconOnly aria-label="Close">
                {icons.x}
              </Button>
            }
          />
        </div>
        <Dialog.Description>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
          aliqua.
        </Dialog.Description>
      </div>
    </Dialog.Popup>
  </Dialog.Root>
);

const channels = ["Email notifications", "SMS notifications", "Push notifications"];
const row: CSSProperties = { display: "flex", alignItems: "flex-start", gap: 8, fontSize: 14, lineHeight: 1.5 };

export const FieldSpecimen = () => (
  <Field.Root style={{ width: "max-content" }}>
    <Field.Label>Username</Field.Label>
    <Field.Control placeholder="Choose a username" />
    <Field.Description>3-20 characters, alphanumeric only</Field.Description>
  </Field.Root>
);

export const FieldErrorSpecimen = () => (
  <Field.Root invalid style={{ width: "max-content" }}>
    <Field.Label>Email</Field.Label>
    <Field.Control placeholder="you@example.com" defaultValue="invalid-email" />
    <Field.Error match>Please enter a valid email address</Field.Error>
  </Field.Root>
);

export const FieldSwitchSpecimen = () => (
  <Field.Root style={{ width: "max-content" }}>
    <Field.Item>
      <Field.Label>
        <Switch />
        Email notifications
      </Field.Label>
      <Field.Description>Get an email when someone joins your team.</Field.Description>
    </Field.Item>
  </Field.Root>
);

export const PasswordFieldSpecimen = () => (
  <PasswordField.Root defaultValue="my-secret-value" style={{ width: 320 }}>
    <PasswordField.Input aria-label="Controlled Secret" />
    <PasswordField.Toggle />
  </PasswordField.Root>
);

export const FieldsetSpecimen = () => (
  <Fieldset.Root style={{ width: "max-content" }}>
    <Fieldset.Legend>Email preferences</Fieldset.Legend>
    <CheckboxGroup defaultValue={[channels[0]]}>
      {channels.map((channel) => (
        <label key={channel} style={row}>
          <Checkbox value={channel} style={{ marginTop: 2 }} />
          <span>{channel}</span>
        </label>
      ))}
    </CheckboxGroup>
    <p style={{ margin: 0, color: "var(--text-color-kumo-subtle)", fontSize: 13, lineHeight: 1.375 }}>
      Choose how you'd like to receive updates
    </p>
  </Fieldset.Root>
);

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Add</Button>} />
    <Menu.Popup>
      <Menu.Item>Worker</Menu.Item>
      <Menu.Item>Pages</Menu.Item>
      <Menu.Item>KV Namespace</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

export const PopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button>Open Popover</Button>} />
    <Popover.Popup align="center" sideOffset={8}>
      <Popover.Title>Popover Title</Popover.Title>
      <Popover.Description>This is a basic popover with a title and description.</Popover.Description>
    </Popover.Popup>
  </Popover.Root>
);

export const TooltipSpecimen = () => (
  <Tooltip content="Add" side="top">
    <Button>Add</Button>
  </Tooltip>
);

export const TabsSpecimen = () => (
  <Tabs.Root defaultValue="tab1">
    <Tabs.List aria-label="Example">
      <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
      <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
      <Tabs.Tab value="tab3">Tab 3</Tabs.Tab>
    </Tabs.List>
  </Tabs.Root>
);

function Notify() {
  const manager = Toast.useToastManager();
  return (
    <Button onClick={() => manager.add({ title: "Toast created", description: "This is a toast notification." })}>Give me a toast</Button>
  );
}

export const ToastSpecimen = () => (
  <Toast.Provider>
    <Notify />
  </Toast.Provider>
);

export const ToolbarSpecimen = () => (
  <Toolbar.Root aria-label="DNS records" style={{ width: 448 }}>
    <div className="ui-toolbar-field">
      <span className="ui-toolbar-addon">{icons.search}</span>
      <Toolbar.Input aria-label="Search DNS records" placeholder="Search DNS records" />
    </div>
    <Toolbar.Button data-icon-only aria-label="Filter">
      {icons.filter}
    </Toolbar.Button>
    <Toolbar.Button data-icon-only aria-label="Settings">
      {icons.gearSix}
    </Toolbar.Button>
  </Toolbar.Root>
);

export const AutocompleteSpecimen = () => (
  <Autocomplete.Root items={orchard}>
    <Autocomplete.Input aria-label="Fruit" placeholder="Search fruits…" style={{ width: 519.25 }} />
  </Autocomplete.Root>
);
