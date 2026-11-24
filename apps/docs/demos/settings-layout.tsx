"use client";

import { Select, Settings, SettingsLayout, Switch } from "@replicas/ui";

const nav = [
  { label: "Account", items: ["Profile", "Preferences", "Notifications", "Security"] },
  { label: "Workspace", items: ["General", "Members", "Billing", "Integrations"] },
];

const themes = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const weekStarts = [
  { value: "monday", label: "Monday" },
  { value: "sunday", label: "Sunday" },
];

const toggles = [
  { id: "layout-motion", label: "Reduce motion", hint: "Turn off animations and transitions.", on: false },
  { id: "layout-links", label: "Open links in the app", hint: "Instead of in your browser.", on: true },
];

function Choice({ id, label, items }: { id: string; label: string; items: { value: string; label: string }[] }) {
  return (
    <Settings.Row>
      <Settings.Text>
        <Settings.Label id={id}>{label}</Settings.Label>
      </Settings.Text>
      <Settings.Control>
        <Select.Root items={items} defaultValue={items[0].value}>
          <Select.Trigger aria-labelledby={id}>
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
      </Settings.Control>
    </Settings.Row>
  );
}

export default function SettingsLayoutDemo() {
  return (
    <SettingsLayout.Root style={{ width: "100%", height: 560 }}>
      <SettingsLayout.Nav>
        {nav.map((group) => (
          <SettingsLayout.NavGroup key={group.label}>
            <SettingsLayout.NavLabel>{group.label}</SettingsLayout.NavLabel>
            {group.items.map((item) => (
              <SettingsLayout.NavItem key={item} href="#settings-layout" active={item === "Preferences"} onClick={(event) => event.preventDefault()}>
                {item}
              </SettingsLayout.NavItem>
            ))}
          </SettingsLayout.NavGroup>
        ))}
      </SettingsLayout.Nav>
      <SettingsLayout.Content>
        <SettingsLayout.Header>
          <SettingsLayout.Title>Preferences</SettingsLayout.Title>
          <SettingsLayout.Description>Appearance and behaviour on this device.</SettingsLayout.Description>
        </SettingsLayout.Header>
        <Settings.Root>
          <Settings.Section>
            <Settings.Header>
              <Settings.Title>Appearance</Settings.Title>
            </Settings.Header>
            <Settings.Group>
              <Choice id="layout-theme" label="Theme" items={themes} />
              <Choice id="layout-week" label="Start week on" items={weekStarts} />
            </Settings.Group>
          </Settings.Section>
          <Settings.Section>
            <Settings.Header>
              <Settings.Title>Behaviour</Settings.Title>
            </Settings.Header>
            <Settings.Group>
              {toggles.map((item) => (
                <Settings.Row key={item.id}>
                  <Settings.Text>
                    <Settings.Label id={item.id}>{item.label}</Settings.Label>
                    <Settings.Hint>{item.hint}</Settings.Hint>
                  </Settings.Text>
                  <Settings.Control>
                    <Switch defaultChecked={item.on} aria-labelledby={item.id} />
                  </Settings.Control>
                </Settings.Row>
              ))}
            </Settings.Group>
          </Settings.Section>
        </Settings.Root>
      </SettingsLayout.Content>
    </SettingsLayout.Root>
  );
}
