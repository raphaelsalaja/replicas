"use client";

import { Button, Menu } from "@replicas/ui";

export default function MenuDemo() {
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button>Account</Button>} />
      <Menu.Popup>
        <Menu.Item
          shortcut={
            <>
              <Menu.Shortcut>⌘</Menu.Shortcut>
              <Menu.Shortcut>,</Menu.Shortcut>
            </>
          }
        >
          Settings
        </Menu.Item>
        <Menu.Item>Invite members</Menu.Item>
        <Menu.Separator />
        <Menu.Item>Help and support</Menu.Item>
        <Menu.Separator />
        <Menu.Item>Switch account</Menu.Item>
        <Menu.Item
          shortcut={
            <>
              <Menu.Shortcut>⇧</Menu.Shortcut>
              <Menu.Shortcut>⌘</Menu.Shortcut>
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
