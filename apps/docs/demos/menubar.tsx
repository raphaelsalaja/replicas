"use client";

import { Menubar } from "@replicas/ui";

export default function MenubarDemo() {
  return (
    <Menubar.Root>
      <Menubar.Menu>
        <Menubar.Trigger>Issue</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item shortcut={<Menubar.Shortcut>C</Menubar.Shortcut>}>New issue</Menubar.Item>
          <Menubar.Item
            shortcut={
              <>
                <Menubar.Shortcut>⌘</Menubar.Shortcut>
                <Menubar.Shortcut>D</Menubar.Shortcut>
              </>
            }
          >
            Duplicate
          </Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item>Archive</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>Board</Menubar.Item>
          <Menubar.Item>List</Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item>Show sub-issues</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Go</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item
            shortcut={
              <>
                <Menubar.Shortcut>G</Menubar.Shortcut>then<Menubar.Shortcut>I</Menubar.Shortcut>
              </>
            }
          >
            Inbox
          </Menubar.Item>
          <Menubar.Item
            shortcut={
              <>
                <Menubar.Shortcut>G</Menubar.Shortcut>then<Menubar.Shortcut>M</Menubar.Shortcut>
              </>
            }
          >
            My issues
          </Menubar.Item>
          <Menubar.Item
            shortcut={
              <>
                <Menubar.Shortcut>G</Menubar.Shortcut>then<Menubar.Shortcut>P</Menubar.Shortcut>
              </>
            }
          >
            Projects
          </Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
