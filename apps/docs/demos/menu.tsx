"use client";

import { Button, Menu } from "@replicas/ui";

export default function MenuDemo() {
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button>Workspace</Button>} />
      <Menu.Popup>
        <Menu.Item
          shortcut={
            <>
              <Menu.Shortcut>G</Menu.Shortcut>then<Menu.Shortcut>S</Menu.Shortcut>
            </>
          }
        >
          Settings
        </Menu.Item>
        <Menu.Item>Invite and manage members</Menu.Item>
        <Menu.Separator />
        <Menu.Item>Download desktop app</Menu.Item>
        <Menu.Separator />
        <Menu.Item
          shortcut={
            <>
              <Menu.Shortcut>O</Menu.Shortcut>then<Menu.Shortcut>W</Menu.Shortcut>
            </>
          }
        >
          Switch workspace
        </Menu.Item>
        <Menu.Item
          shortcut={
            <>
              <Menu.Shortcut>⌥</Menu.Shortcut>
              <Menu.Shortcut>⇧</Menu.Shortcut>
              <Menu.Shortcut>Q</Menu.Shortcut>
            </>
          }
        >
          Log out
        </Menu.Item>
      </Menu.Popup>
    </Menu.Root>
  );
}
