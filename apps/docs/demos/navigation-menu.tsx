"use client";

import { NavigationMenu } from "@replicas/ui";

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Workspace</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#" description="Issues assigned to you">
              My issues
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#" description="Notifications and mentions">
              Inbox
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#" description="Your saved issue filters">
              Views
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Projects</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#" description="In progress · Due Dec 3">
              Mobile app launch
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#" description="Planned · Q1">
              Sync engine v2
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup />
    </NavigationMenu.Root>
  );
}
