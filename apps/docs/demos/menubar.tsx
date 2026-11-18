"use client";

import { Menubar } from "@replicas/ui";

export default function MenubarDemo() {
  return (
    <Menubar.Root>
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item
            shortcut={
              <>
                <Menubar.Shortcut>⌘</Menubar.Shortcut>
                <Menubar.Shortcut>N</Menubar.Shortcut>
              </>
            }
          >
            New file
          </Menubar.Item>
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
          <Menubar.Item>Grid</Menubar.Item>
          <Menubar.Item>List</Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item>Show hidden files</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Go</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item
            shortcut={
              <>
                <Menubar.Shortcut>G</Menubar.Shortcut>then<Menubar.Shortcut>H</Menubar.Shortcut>
              </>
            }
          >
            Home
          </Menubar.Item>
          <Menubar.Item
            shortcut={
              <>
                <Menubar.Shortcut>G</Menubar.Shortcut>then<Menubar.Shortcut>R</Menubar.Shortcut>
              </>
            }
          >
            Recent
          </Menubar.Item>
          <Menubar.Item
            shortcut={
              <>
                <Menubar.Shortcut>G</Menubar.Shortcut>then<Menubar.Shortcut>S</Menubar.Shortcut>
              </>
            }
          >
            Shared with me
          </Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
