"use client";

import { Button, Input, Select, Settings, Switch } from "@replicas/ui";

const languages = [
  { value: "en", label: "English" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "ja", label: "日本語" },
];

const notifications = [
  { id: "digest", label: "Weekly digest", hint: "A summary of activity in your workspaces, every Monday.", on: true },
  { id: "mentions", label: "Mentions", hint: "When someone mentions you or replies to your comment.", on: true },
  { id: "desktop", label: "Desktop notifications", hint: "Show alerts while the app is in the background.", on: false },
];

export default function SettingsDemo() {
  return (
    <Settings.Root style={{ width: "100%", maxWidth: 640 }}>
      <Settings.Section>
        <Settings.Header>
          <Settings.Title>Profile</Settings.Title>
          <Settings.Description>How you appear to people in your workspaces.</Settings.Description>
        </Settings.Header>
        <Settings.Group>
          <Settings.Row>
            <Settings.Text>
              <Settings.Label htmlFor="settings-name">Name</Settings.Label>
              <Settings.Hint>Shown on your comments and in mentions.</Settings.Hint>
            </Settings.Text>
            <Settings.Control>
              <Input id="settings-name" defaultValue="Ada Lovelace" />
            </Settings.Control>
          </Settings.Row>
          <Settings.Row>
            <Settings.Text>
              <Settings.Label htmlFor="settings-email">Email</Settings.Label>
              <Settings.Hint>Used to sign in and for notifications.</Settings.Hint>
            </Settings.Text>
            <Settings.Control>
              <Input id="settings-email" type="email" defaultValue="ada@example.com" />
            </Settings.Control>
          </Settings.Row>
          <Settings.Row>
            <Settings.Text>
              <Settings.Label id="settings-language">Language</Settings.Label>
            </Settings.Text>
            <Settings.Control>
              <Select.Root items={languages} defaultValue="en">
                <Select.Trigger aria-labelledby="settings-language">
                  <Select.Value />
                </Select.Trigger>
                <Select.Popup>
                  {languages.map((language) => (
                    <Select.Item key={language.value} value={language.value}>
                      {language.label}
                    </Select.Item>
                  ))}
                </Select.Popup>
              </Select.Root>
            </Settings.Control>
          </Settings.Row>
          <Settings.Footer>
            <Settings.Hint>Changes apply to every workspace.</Settings.Hint>
            <Button variant="primary">Save</Button>
          </Settings.Footer>
        </Settings.Group>
      </Settings.Section>

      <Settings.Section>
        <Settings.Header>
          <Settings.Title>Notifications</Settings.Title>
        </Settings.Header>
        <Settings.Group>
          {notifications.map((item) => (
            <Settings.Row key={item.id}>
              <Settings.Text>
                <Settings.Label id={`settings-${item.id}`}>{item.label}</Settings.Label>
                <Settings.Hint>{item.hint}</Settings.Hint>
              </Settings.Text>
              <Settings.Control>
                <Switch defaultChecked={item.on} aria-labelledby={`settings-${item.id}`} />
              </Settings.Control>
            </Settings.Row>
          ))}
        </Settings.Group>
      </Settings.Section>

      <Settings.Section>
        <Settings.Group variant="danger">
          <Settings.Row>
            <Settings.Text>
              <Settings.Label id="settings-delete">Delete account</Settings.Label>
              <Settings.Hint>Permanently remove your account and everything in it.</Settings.Hint>
            </Settings.Text>
            <Settings.Control>
              <Button aria-describedby="settings-delete">Delete account</Button>
            </Settings.Control>
          </Settings.Row>
        </Settings.Group>
      </Settings.Section>
    </Settings.Root>
  );
}
