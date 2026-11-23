"use client";

import { Button, Connector } from "@replicas/ui";
import { useState } from "react";

const apps = [
  { name: "GitHub", description: "Read issues, pull requests and code.", initial: "G" },
  { name: "Linear", description: "Find and update issues and projects.", initial: "L" },
  { name: "Google Drive", description: "Search docs, sheets and slides.", initial: "D" },
];

export default function ConnectorDemo() {
  const [connected, setConnected] = useState(["GitHub"]);
  return (
    <Connector.List style={{ width: "100%", maxWidth: 520 }}>
      {apps.map((app) => {
        const on = connected.includes(app.name);
        return (
          <Connector.Root key={app.name} connected={on}>
            <Connector.Icon aria-hidden>{app.initial}</Connector.Icon>
            <Connector.Content>
              <Connector.Title>{app.name}</Connector.Title>
              <Connector.Description>{app.description}</Connector.Description>
            </Connector.Content>
            <Connector.Actions>
              {on ? <Connector.Status>Connected</Connector.Status> : null}
              <Button
                variant={on ? "ghost" : "primary"}
                size="small"
                onClick={() => setConnected(on ? connected.filter((name) => name !== app.name) : [...connected, app.name])}
              >
                {on ? "Disconnect" : "Connect"}
              </Button>
            </Connector.Actions>
          </Connector.Root>
        );
      })}
    </Connector.List>
  );
}
