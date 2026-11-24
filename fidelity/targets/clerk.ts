import type { StyleTargets } from "../lib/types.ts";

const previews = "https://previews.clerkstage.dev";
const signIn = `${previews}/sign-in`;
const primary = ".cl-formButtonPrimary";
const outline = ".cl-socialButtonsBlockButton__github";
const pricing = `${previews}/pricing-table`;
const members = [{ click: ".cl-navbarButton__members" }, { waitFor: "[role=tab]" }];
const userProfile = `${previews}/user-profile`;
const orgProfile = `${previews}/organization-profile`;
const spec = (value: unknown) => encodeURIComponent(JSON.stringify(value));
const settingsSpec = spec({
  width: 590,
  sections: [
    {
      title: "Profile details",
      rows: [
        { label: "Profile", control: { type: "text", value: "Cameron Walker" } },
        { label: "Connected accounts", hint: "• example@gmail.com" },
      ],
    },
  ],
});
const dangerSpec = spec({
  width: 589,
  sections: [{ variant: "danger", rows: [{ label: "Leave organization", control: { type: "button", label: "Leave organization", variant: "ghost" } }] }],
});
const layoutSpec = spec({
  height: 704,
  title: "Account",
  description: "Manage your account info.",
  nav: [{ items: [{ label: "Profile", active: true }, { label: "Security" }, { label: "Billing" }] }],
  sections: [],
});
const settings = `/fixture/settings?spec=${settingsSpec}`;
const danger = `/fixture/settings?spec=${dangerSpec}`;
const layout = `/fixture/settings-layout?spec=${layoutSpec}`;
const leave = '.cl-profileSectionPrimaryButton:has-text("Leave organization")';
const replicaLeave = ".ui-settings-group[data-variant=danger] .ui-button";
const invite = [...members, { click: ".cl-membersPageInviteButton" }, { waitFor: ".cl-tagInputContainer" }, { wait: 600 }];
const blur = [{ click: ".cl-headerTitle >> nth=0" }, { wait: 300 }];
const signUp = ".cl-footerActionLink";
const switchRoot = ".cl-switchRoot";
const activeTab = "[role=tab][aria-selected=true]";
const emailMenu = ".cl-profileSectionItem__emailAddresses .cl-menuButtonEllipsis";
const surface = ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", "box-shadow", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"];
const navItem = ".cl-navbarButton__security";
const replicaNavItem = ".ui-settings-layout-nav-item:not([data-active])";
const layoutParts = [
  { name: "Layout", reference: ".cl-cardBox", replica: ".ui-settings-layout" },
  { name: "Nav", reference: ".cl-navbar", replica: ".ui-settings-layout-nav" },
  { name: "NavItem", reference: navItem, replica: replicaNavItem },
  { name: "Active", reference: ".cl-navbarButton.cl-active", replica: ".ui-settings-layout-nav-item[data-active]" },
  { name: "Content", reference: ".cl-scrollBox", replica: ".ui-settings-layout-content", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap"] },
  { name: "Page", reference: ".cl-profilePageContent", replica: ".ui-settings-layout-content", ignore: ["height", "background-color", "box-shadow", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "row-gap", "column-gap"] },
  { name: "Title", reference: ".cl-navbar h1", replica: ".ui-settings-layout-title" },
  { name: "Description", reference: '.cl-navbar p:has-text("Manage your account info.")', replica: ".ui-settings-layout-description" },
];

export default {
  style: "clerk",
  source: "Clerk's live component previews embedded in clerk.com/docs",
  platform: "web",
  theme: { mode: "media" },
  targets: [
    {
      slug: "settings",
      state: "rest",
      reference: { url: userProfile },
      replica: { url: settings },
      parts: [
        { name: "Row", reference: ".cl-profileSection__profile", replica: ".ui-settings-row", ignore: ["height"] },
        { name: "Label", reference: ".cl-profileSectionTitleText__profile", replica: ".ui-settings-label" },
        { name: "Hint", reference: '.cl-profileSectionItem__connectedAccounts span:has-text("•")', replica: ".ui-settings-hint" },
        { name: "Title", reference: ".cl-headerTitle", replica: ".ui-settings-title" },
        { name: "Group", reference: ".cl-profilePage", replica: ".ui-settings-group", ignore: ["height"] },
      ],
    },
    {
      slug: "settings",
      state: "danger",
      reference: { url: orgProfile },
      replica: { url: danger },
      parts: [
        { name: "Button", reference: leave, replica: replicaLeave },
        { name: "Label", reference: ".cl-profileSectionTitleText >> nth=1", replica: ".ui-settings-label" },
      ],
    },
    {
      slug: "settings",
      state: "danger-hover",
      reference: { url: orgProfile },
      replica: { url: danger },
      force: ["hover"],
      parts: [{ name: "Button", reference: leave, replica: replicaLeave }],
    },
    {
      slug: "settings",
      state: "danger-focus-visible",
      reference: { url: orgProfile, setup: [{ tabTo: leave }, { wait: 300 }] },
      replica: { url: danger, setup: [{ tabTo: replicaLeave }, { wait: 300 }] },
      parts: [{ name: "Button", reference: leave, replica: replicaLeave }],
    },
    {
      slug: "settings-layout",
      state: "rest",
      reference: { url: userProfile },
      replica: { url: layout },
      parts: layoutParts,
    },
    {
      slug: "settings-layout",
      state: "item-hover",
      reference: { url: userProfile },
      replica: { url: layout },
      force: ["hover"],
      parts: [{ name: "NavItem", reference: navItem, replica: replicaNavItem }],
    },
    {
      slug: "settings-layout",
      state: "active-hover",
      reference: { url: userProfile },
      replica: { url: layout },
      force: ["hover"],
      parts: [{ name: "Active", reference: ".cl-navbarButton.cl-active", replica: ".ui-settings-layout-nav-item[data-active]" }],
    },
    {
      slug: "settings-layout",
      state: "item-focus-visible",
      reference: { url: userProfile, setup: [{ tabTo: navItem }, { wait: 300 }] },
      replica: { url: layout, setup: [{ tabTo: replicaNavItem }, { wait: 300 }] },
      parts: [{ name: "NavItem", reference: navItem, replica: replicaNavItem }],
    },
    {
      slug: "settings-layout",
      state: "active-focus-pointer",
      reference: { url: userProfile, setup: [{ click: ".cl-navbarButton.cl-active" }, { wait: 300 }] },
      replica: { url: layout, setup: [{ click: ".ui-settings-layout-nav-item[data-active]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: ".cl-navbarButton.cl-active", replica: ".ui-settings-layout-nav-item[data-active]" }],
    },
    {
      slug: "button",
      state: "solid",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=solid&size=sm&children=Continue" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "solid-hover",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=solid&size=sm&children=Continue" },
      force: ["hover"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "outline",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=outline&size=sm&children=GitHub" },
      parts: [{ name: "Button", reference: outline, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "outline-hover",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=outline&size=sm&children=GitHub" },
      force: ["hover"],
      parts: [{ name: "Button", reference: outline, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: signIn },
      replica: { url: "/fixture/input?placeholder=Enter%20your%20email%20address" },
      parts: [{ name: "Input", reference: "input#identifier-field", replica: ".ui-input" }],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: pricing },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: ".cl-switchIndicator[data-checked=true]", replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: ".cl-switchIndicator[data-checked=true] .cl-switchThumb", replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: pricing, setup: [{ click: ".cl-switchRoot" }, { waitFor: ".cl-switchIndicator[data-checked=false]" }, { wait: 400 }] },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: ".cl-switchIndicator[data-checked=false]", replica: ".ui-switch:not([data-checked])" },
        { name: "Thumb", reference: ".cl-switchIndicator[data-checked=false] .cl-switchThumb", replica: ".ui-switch:not([data-checked]) .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${previews}/organization-profile`, setup: members },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "Active", reference: "[role=tab][aria-selected=true]", replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: "[role=tab][aria-selected=false]", replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "button",
      state: "solid-focus-visible",
      reference: { url: signIn, setup: [{ tabTo: primary }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=solid&size=sm&children=Continue", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "solid-active",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=solid&size=sm&children=Continue" },
      force: ["active"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "solid-disabled",
      reference: { url: orgProfile, setup: invite },
      replica: { url: "/fixture/button?variant=solid&size=sm&disabled=true&children=Send%20invitations" },
      parts: [{ name: "Button", reference: ".cl-formButtonPrimary", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "outline-focus-visible",
      reference: { url: signIn, setup: [{ tabTo: outline }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=outline&size=sm&children=GitHub", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: outline, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost",
      reference: { url: orgProfile, setup: invite },
      replica: { url: "/fixture/button?variant=ghost&size=sm&children=Cancel" },
      parts: [{ name: "Button", reference: ".cl-formButtonReset", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      reference: { url: orgProfile, setup: invite },
      replica: { url: "/fixture/button?variant=ghost&size=sm&children=Cancel" },
      force: ["hover"],
      parts: [{ name: "Button", reference: ".cl-formButtonReset", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-focus-visible",
      reference: { url: orgProfile, setup: [...invite, { tabTo: ".cl-formButtonReset" }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=ghost&size=sm&children=Cancel", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: ".cl-formButtonReset", replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "hover",
      reference: { url: signIn },
      replica: { url: "/fixture/input?placeholder=Enter%20your%20email%20address" },
      force: ["hover"],
      parts: [{ name: "Input", reference: "input#identifier-field", replica: ".ui-input" }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: signIn, setup: [{ tabTo: "input#identifier-field" }, { wait: 300 }] },
      replica: { url: "/fixture/input?placeholder=Enter%20your%20email%20address", setup: [{ tabTo: ".ui-input" }, { wait: 300 }] },
      parts: [{ name: "Input", reference: "input#identifier-field", replica: ".ui-input" }],
    },
    {
      slug: "link",
      state: "rest",
      reference: { url: signIn },
      replica: { url: "/fixture/link?href=%23&children=Sign%20up" },
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "hover",
      reference: { url: signIn },
      replica: { url: "/fixture/link?href=%23&children=Sign%20up" },
      force: ["hover"],
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "focus-visible",
      reference: { url: signIn, setup: [{ tabTo: signUp }, { wait: 300 }] },
      replica: { url: "/fixture/link?href=%23&children=Sign%20up", setup: [{ tabTo: ".ui-link" }, { wait: 300 }] },
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link" }],
    },
    {
      slug: "switch",
      state: "on-focus-visible",
      reference: { url: pricing, setup: [{ tabTo: switchRoot }, { wait: 400 }] },
      replica: { url: "/fixture/switch?defaultChecked=true", setup: [{ tabTo: ".ui-switch" }, { wait: 400 }] },
      parts: [{ name: "Track", reference: ".cl-switchIndicator", replica: ".ui-switch" }],
    },
    {
      slug: "switch",
      state: "focus-pointer",
      reference: { url: pricing, setup: [{ click: switchRoot }, { waitFor: ".cl-switchIndicator[data-checked=false]" }, { wait: 400 }] },
      replica: { url: "/fixture/switch?defaultChecked=true", setup: [{ click: ".ui-switch" }, { wait: 400 }] },
      parts: [{ name: "Track", reference: ".cl-switchIndicator", replica: ".ui-switch" }],
    },
    {
      slug: "tabs",
      state: "hover",
      reference: { url: orgProfile, setup: members },
      replica: { url: "/fixture/tabs" },
      force: ["hover"],
      parts: [{ name: "Tab", reference: "[role=tab][aria-selected=false]", replica: ".ui-tabs-tab:not([data-active])" }],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      reference: { url: orgProfile, setup: [...members, { tabTo: activeTab }, { wait: 300 }] },
      replica: { url: "/fixture/tabs", setup: [{ tabTo: ".ui-tabs-tab[data-active]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: activeTab, replica: ".ui-tabs-tab[data-active]" }],
    },
    {
      slug: "tabs",
      state: "focus-pointer",
      reference: { url: orgProfile, setup: [...members, { click: activeTab }, { wait: 300 }] },
      replica: { url: "/fixture/tabs", setup: [{ click: ".ui-tabs-tab[data-active]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: activeTab, replica: ".ui-tabs-tab[data-active]" }],
    },
    {
      slug: "tag-input",
      state: "rest",
      reference: { url: orgProfile, setup: [...invite, ...blur] },
      replica: { url: "/fixture/tag-input?placeholder=example%40email.com%2C%20example2%40email.com" },
      parts: [
        { name: "Frame", reference: ".cl-tagInputContainer", replica: ".ui-tag-input" },
        { name: "Input", reference: ".cl-tagInputContainer input", replica: ".ui-tag-input-input" },
      ],
    },
    {
      slug: "tag-input",
      state: "focus-visible",
      reference: { url: orgProfile, setup: [...invite, ...blur, { tabTo: ".cl-tagInputContainer input" }, { wait: 300 }] },
      replica: { url: "/fixture/tag-input?placeholder=example%40email.com%2C%20example2%40email.com", setup: [{ tabTo: ".ui-tag-input-input" }, { wait: 300 }] },
      parts: [{ name: "Frame", reference: ".cl-tagInputContainer", replica: ".ui-tag-input" }],
    },
    {
      slug: "select",
      state: "rest",
      reference: { url: orgProfile, setup: invite },
      replica: { url: "/fixture/select" },
      parts: [{ name: "Trigger", reference: ".cl-selectButton__role", replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "hover",
      reference: { url: orgProfile, setup: invite },
      replica: { url: "/fixture/select" },
      force: ["hover"],
      parts: [{ name: "Trigger", reference: ".cl-selectButton__role", replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "focus-visible",
      reference: { url: orgProfile, setup: [...invite, { tabTo: ".cl-selectButton__role" }, { wait: 300 }] },
      replica: { url: "/fixture/select", setup: [{ tabTo: ".ui-select-trigger" }, { wait: 300 }] },
      parts: [{ name: "Trigger", reference: ".cl-selectButton__role", replica: ".ui-select-trigger" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: userProfile, setup: [{ click: emailMenu }, { waitFor: ".cl-menuList" }, { wait: 600 }, { mouse: [4, 4] }] },
      replica: { url: "/fixture/menu", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, { mouse: [4, 4] }] },
      parts: [
        { name: "Popup", reference: ".cl-menuList", replica: ".ui-menu-popup", ignore: ["height"] },
        { name: "Item", reference: ".cl-menuItem", replica: ".ui-menu-item >> nth=1", ignore: ["color"] },
      ],
    },
    {
      slug: "popover",
      state: "open",
      reference: { url: `${previews}/user-button`, setup: [{ waitFor: ".cl-userButtonPopoverCard" }, { wait: 600 }] },
      replica: { setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: ".cl-userButtonPopoverCard", replica: ".ui-popover-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", "background-color"] },
        { name: "Surface", reference: ".cl-userButtonPopoverMain", replica: ".ui-popover-popup", ignore: surface },
      ],
    },
    {
      slug: "avatar",
      state: "medium",
      reference: { url: `${previews}/user-button` },
      replica: { url: "/fixture/avatar?size=medium" },
      parts: [{ name: "Avatar", reference: ".cl-userButtonAvatarBox", replica: ".ui-avatar", compareWidth: true, ignore: ["color", "font-size", "font-weight", "line-height"] }],
    },
    {
      slug: "avatar",
      state: "lg",
      reference: { url: userProfile },
      replica: { url: "/fixture/avatar?size=lg" },
      parts: [{ name: "Avatar", reference: ".cl-userPreviewAvatarBox", replica: ".ui-avatar", compareWidth: true, ignore: ["color", "font-size", "font-weight", "line-height"] }],
    },
    {
      slug: "spinner",
      state: "rest",
      reference: { url: orgProfile, setup: members },
      replica: { url: "/fixture/spinner" },
      parts: [{ name: "Spinner", reference: ".cl-spinner", replica: ".ui-spinner", compareWidth: true, ignore: ["transform"] }],
    },
    {
      slug: "table",
      state: "rest",
      reference: { url: orgProfile, setup: members },
      parts: [
        { name: "Table", reference: ".cl-table", replica: ".ui-table", ignore: ["height"] },
        { name: "Head", reference: ".cl-tableHeaderCell >> nth=1", replica: ".ui-table-head >> nth=1" },
        { name: "First", reference: ".cl-tableHeaderCell >> nth=0", replica: ".ui-table-head >> nth=0" },
      ],
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: `${previews}/`, setup: [{ click: "text=Sign In (Modal)" }, { waitFor: ".cl-modalContent" }, { wait: 800 }] },
      replica: { setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }, { wait: 800 }] },
      parts: [
        { name: "Popup", reference: ".cl-modalContent .cl-cardBox", replica: ".ui-dialog-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", "background-color", "transition"] },
        { name: "Surface", reference: ".cl-modalContent .cl-card", replica: ".ui-dialog-popup", ignore: surface },
      ],
    },
    {
      slug: "badge",
      state: "primary",
      reference: { url: `${previews}/user-profile` },
      replica: { url: "/fixture/badge?variant=primary&children=Primary" },
      parts: [{ name: "Badge", reference: ".cl-badge", replica: ".ui-badge" }],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: signIn },
      replica: { url: "/fixture/card?children=Sign%20in" },
      parts: [{ name: "Card", reference: ".cl-cardBox", replica: ".ui-card", ignore: ["height"] }],
    },
  ],
} satisfies StyleTargets;
