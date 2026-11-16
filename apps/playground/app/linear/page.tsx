"use client";

import { Button, Dialog, Menu, Switch, Tooltip } from "@replicas/linear";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

const icon = {
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function SearchIcon() {
  return (
    <svg {...icon} aria-hidden>
      <circle cx="7" cy="7" r="4.25" />
      <path d="m10.25 10.25 3 3" />
    </svg>
  );
}

function ComposeIcon() {
  return (
    <svg {...icon} aria-hidden>
      <path d="M13 8.5V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3.5" />
      <path d="m7 9 .5-2L12 2.5 13.5 4 9 8.5z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg {...icon} aria-hidden>
      <path d="m4.5 4.5 7 7m0-7-7 7" />
    </svg>
  );
}

export default function LinearPage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <Menu.Root>
          <Menu.Trigger render={<Button variant="ghost">Epoch</Button>} />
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

        <div className={styles.actions}>
          <Tooltip content="Search" shortcut="/">
            <Button variant="ghost" iconOnly aria-label="Search">
              <SearchIcon />
            </Button>
          </Tooltip>

          <Dialog.Root>
            <Tooltip content="New issue" shortcut="C">
              <Dialog.Trigger
                render={
                  <Button variant="ghost" iconOnly aria-label="Create new issue">
                    <ComposeIcon />
                  </Button>
                }
              />
            </Tooltip>
            <Dialog.Popup aria-label="New issue">
              <div className={styles.dialogHeader}>
                <span className={styles.crumb}>New issue</span>
                <Dialog.Close
                  render={
                    <Button variant="ghost" size="large" iconOnly aria-label="Close">
                      <CloseIcon />
                    </Button>
                  }
                />
              </div>
              <div className={styles.dialogBody}>
                <input className={styles.titleInput} placeholder="Issue title" aria-label="Issue title" />
                <textarea className={styles.description} placeholder="Add description…" />
              </div>
              <div className={styles.chips}>
                <Button size="small">Backlog</Button>
                <Button size="small">Priority</Button>
                <Button size="small">Project</Button>
                <Button size="small">Labels</Button>
              </div>
              <div className={styles.dialogFooter}>
                <label className={styles.switchLabel}>
                  <Switch />
                  Create more
                </label>
                <Button variant="primary">Create issue</Button>
              </div>
            </Dialog.Popup>
          </Dialog.Root>
        </div>

        <Button className={styles.theme} onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? "Dark" : "Light"}
        </Button>
      </header>
    </div>
  );
}
