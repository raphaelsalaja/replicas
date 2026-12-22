"use client";

import { NavigationMenu } from "@replicas/ui";

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Workspace</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#" description="Recent activity across your teams">
              Home
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#" description="Notifications and mentions">
              Inbox
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#" description="Documents shared with you">
              Files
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
              Website redesign
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup />
    </NavigationMenu.Root>
  );
}
