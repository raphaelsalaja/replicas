import type { Step, StyleTargets } from "../lib/types.ts";

const settings = '[role=dialog][aria-label="Settings & members"]';
const panel = `${settings} [role=tabpanel]`;
const share = '[role=button][aria-label="Share"]';
const sharePopup = '[role=dialog]:has([role=tablist]):has-text("Copy link")';
const copyLink = '[role=button][aria-label="Copy link"] >> nth=0';
const actions = '[role=button][aria-label="Actions"]';
const actionsPopup = '[role=dialog]:has([role=listbox]):has-text("Copy link")';
const search = '[role=dialog][aria-label="Search Notion"]';
const trackOff = `${settings} div:has(> input[role=switch]:not(:checked)) >> nth=0 >> div >> nth=0`;
const thumbOff = `${settings} div:has(> input[role=switch]:not(:checked)) >> nth=0 >> div >> nth=1`;
const trackOn = `${settings} div:has(> input[role=switch]:checked) >> nth=0 >> div >> nth=0`;
const thumbOn = `${settings} div:has(> input[role=switch]:checked) >> nth=0 >> div >> nth=1`;

const mask: Step = {
  evaluate: `(() => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const personal = [];
  while (walker.nextNode()) if (/[\\w.+-]+@[\\w-]+\\.\\w+|\\(You\\)|^Last edited$/.test(walker.currentNode.nodeValue.trim())) personal.push(walker.currentNode);
  for (const node of personal) { const row = node.parentElement?.parentElement; if (row) row.style.visibility = "hidden"; }
  for (const input of document.querySelectorAll("[role=tabpanel] input[type=text]")) input.style.webkitTextSecurity = "disc";
  const box = document.querySelector('[role=dialog][aria-label="Search Notion"]');
  if (!box) return;
  box.querySelector("input[role=combobox]")?.setAttribute("placeholder", "Search or ask a question");
  for (const el of box.querySelectorAll("*")) el.style.visibility = el.matches("input, [role=option]") ? "visible" : "hidden";
})()`,
};

const rest: Step[] = [{ evaluate: "document.activeElement?.blur()" }, { mouse: [700, 600] }, { wait: 300 }];
const openShare: Step[] = [...rest, { click: share }, { waitFor: sharePopup }, { wait: 500 }, mask];
const openSettings: Step[] = [
  ...rest,
  { click: ".notion-sidebar-switcher" },
  { wait: 600 },
  { click: '[role=dialog] [role=button]:has-text("Settings")' },
  { waitFor: settings },
  { wait: 800 },
  { mouse: [1350, 920] },
];
const openProfile: Step[] = [...openSettings, { click: "[data-testid=settings-tab-profile]" }, { wait: 800 }, { mouse: [1350, 920] }, mask];

export default {
  style: "notion",
  source: "Notion for Mac 7.35.1",
  platform: "desktop",
  theme: { mode: "media" },
  desktop: {
    app: "Notion",
    executable: "/Applications/Notion.app/Contents/MacOS/Notion",
    page: "app.notion.com",
  },
  targets: [
    {
      slug: "button",
      state: "ghost",
      reference: { setup: [...rest, { waitFor: share }] },
      replica: { url: "/fixture/button?variant=ghost&children=Share" },
      parts: [{ name: "Button", reference: share, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      reference: { setup: [...rest, { waitFor: share }] },
      replica: { url: "/fixture/button?variant=ghost&children=Share" },
      force: ["hover"],
      parts: [{ name: "Button", reference: share, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-icon",
      reference: { setup: [...rest, { waitFor: copyLink }] },
      replica: { url: "/fixture/button?variant=ghost&iconOnly=true&aria-label=Copy%20link&children=%E2%80%A6" },
      parts: [{ name: "Button", reference: copyLink, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary",
      reference: { setup: openShare },
      replica: { url: "/fixture/button?variant=primary&size=large&children=Invite" },
      parts: [{ name: "Button", reference: `${sharePopup} [role=button]:text-is("Invite")`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { setup: openShare },
      replica: { url: "/fixture/button?variant=primary&size=large&children=Invite" },
      force: ["hover"],
      parts: [{ name: "Button", reference: `${sharePopup} [role=button]:text-is("Invite")`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { setup: openShare },
      replica: { url: "/fixture/button?variant=secondary&size=large&children=Copy%20link" },
      parts: [{ name: "Button", reference: `${sharePopup} [role=button]:has-text("Copy link") >> nth=-1`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { setup: openShare },
      replica: { url: "/fixture/button?variant=secondary&size=large&children=Copy%20link" },
      force: ["hover"],
      parts: [{ name: "Button", reference: `${sharePopup} [role=button]:has-text("Copy link") >> nth=-1`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "danger",
      reference: { setup: openProfile },
      replica: { url: "/fixture/button?variant=danger&children=Delete%20my%20account" },
      parts: [{ name: "Button", reference: `${panel} [role=button]:text-is("Delete my account")`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "danger-hover",
      reference: { setup: openProfile },
      replica: { url: "/fixture/button?variant=danger&children=Delete%20my%20account" },
      force: ["hover"],
      parts: [{ name: "Button", reference: `${panel} [role=button]:text-is("Delete my account")`, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "default",
      reference: { setup: openProfile },
      replica: { url: "/fixture/input?placeholder=Preferred%20name" },
      parts: [{ name: "Input", reference: `${panel} div:has(> input[type=text]) >> nth=0`, replica: ".ui-input" }],
    },
    {
      slug: "select",
      state: "trigger",
      reference: { setup: openSettings },
      replica: { url: "/fixture/select" },
      parts: [{ name: "Trigger", reference: `${settings} [role=button]:has-text("Default") >> nth=-1`, replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "trigger-hover",
      reference: { setup: openSettings },
      replica: { url: "/fixture/select" },
      force: ["hover"],
      parts: [{ name: "Trigger", reference: `${settings} [role=button]:has-text("Default") >> nth=-1`, replica: ".ui-select-trigger" }],
    },
    {
      slug: "switch",
      state: "off",
      reference: { setup: openSettings },
      replica: { url: "/fixture/switch?aria-label=Setting" },
      parts: [
        { name: "Track", reference: trackOff, replica: ".ui-switch" },
        { name: "Thumb", reference: thumbOff, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { setup: openSettings },
      replica: { url: "/fixture/switch?aria-label=Setting&defaultChecked=true" },
      parts: [
        { name: "Track", reference: trackOn, replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: thumbOn, replica: ".ui-switch-thumb[data-checked]" },
      ],
    },
    {
      slug: "tabs",
      state: "underline",
      reference: { setup: openShare },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "Active", reference: `${sharePopup} [role=tab][aria-selected=true]`, replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: `${sharePopup} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-active])" },
        { name: "Indicator", reference: `${sharePopup} [role=tab][aria-selected=true] + div`, replica: ".ui-tabs-tab[data-active]::after" },
      ],
    },
    {
      slug: "tabs",
      state: "tab-hover",
      reference: { setup: openShare },
      replica: { url: "/fixture/tabs" },
      force: ["hover"],
      parts: [{ name: "Tab", reference: `${sharePopup} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-active])" }],
    },
    {
      slug: "badge",
      state: "default",
      reference: { setup: openSettings },
      replica: { url: "/fixture/badge?children=Beta" },
      parts: [{ name: "Badge", reference: `${settings} div:text-is("Beta") >> nth=0`, replica: ".ui-badge" }],
    },
    {
      slug: "badge",
      state: "blue",
      reference: { setup: openProfile },
      replica: { url: "/fixture/badge?variant=blue&children=Recommended" },
      parts: [{ name: "Badge", reference: `${panel} div:text-is("Recommended") >> nth=0`, replica: ".ui-badge" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { setup: [...rest, { click: actions }, { waitFor: actionsPopup }, { wait: 600 }, { mouse: [20, 900] }, mask] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 400 }] },
      parts: [
        { name: "Popup", reference: actionsPopup, replica: ".ui-menu-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] },
        {
          name: "Item",
          reference: `${actionsPopup} [role=option] >> nth=1`,
          replica: ".ui-menu-item:not([data-highlighted]) >> nth=1",
          ignore: ["font-size", "line-height", "padding-left", "padding-right"],
        },
        { name: "Label", reference: `${actionsPopup} [role=option] >> nth=1 >> [role=presentation]`, replica: ".ui-menu-item >> nth=1 >> .ui-menu-label", ignore: ["height"] },
      ],
    },
    {
      slug: "menu",
      state: "item-hover",
      reference: { setup: [...rest, { click: actions }, { waitFor: actionsPopup }, { wait: 600 }, { mouse: [20, 900] }, mask] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 400 }, { hover: ".ui-menu-item >> nth=1" }] },
      force: ["hover"],
      parts: [
        {
          name: "Item",
          reference: `${actionsPopup} [role=option] >> nth=1`,
          replica: ".ui-menu-item >> nth=1",
          ignore: ["font-size", "line-height", "padding-left", "padding-right"],
        },
      ],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { setup: [...rest, { hover: actions }, { waitFor: '[role=dialog]:text-is("Page settings & actions")' }, { wait: 400 }] },
      replica: { setup: [{ hover: '.demo-stage .ui-button:text-is("Search")' }, { waitFor: ".ui-tooltip-popup" }, { wait: 400 }] },
      parts: [{ name: "Popup", reference: '[role=dialog]:text-is("Page settings & actions")', replica: ".ui-tooltip-popup", ignore: ["transition"] }],
    },
    {
      slug: "popover",
      state: "share",
      reference: { setup: openShare },
      replica: { setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, { wait: 400 }] },
      parts: [{ name: "Popup", reference: sharePopup, replica: ".ui-popover-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] }],
    },
    {
      slug: "command-palette",
      state: "open",
      reference: { setup: [...rest, { press: "Meta+k" }, { waitFor: search }, { wait: 1200 }, mask] },
      replica: { setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette-input" }, { wait: 400 }] },
      parts: [
        { name: "Popup", reference: search, replica: ".ui-command-palette", ignore: ["height"] },
        { name: "Input", reference: `${search} input[role=combobox]`, replica: ".ui-command-palette-input" },
        { name: "Item", reference: `${search} [role=option] >> nth=1`, replica: ".ui-command-palette-item:not([data-highlighted]) >> nth=0" },
        { name: "Highlighted", reference: `${search} [role=option] >> nth=0`, replica: ".ui-command-palette-item[data-highlighted]" },
      ],
    },
  ],
} satisfies StyleTargets;
