export const componentGroups = [
  { title: "Actions", slugs: ["button", "toggle", "toggle-group", "toolbar"] },
  { title: "Forms", slugs: ["form", "field", "fieldset"] },
  { title: "Inputs", slugs: ["input", "number-field", "otp-field", "password-field"] },
  {
    title: "Selection",
    slugs: ["autocomplete", "checkbox", "checkbox-group", "combobox", "radio-group", "select", "slider", "switch"],
  },
  { title: "Overlays", slugs: ["alert-dialog", "dialog", "drawer", "popover", "preview-card", "tooltip"] },
  { title: "Menus", slugs: ["context-menu", "menu", "menubar"] },
  { title: "Navigation", slugs: ["navigation-menu", "tabs"] },
  { title: "Data Display", slugs: ["avatar", "badge"] },
  { title: "Feedback", slugs: ["meter", "progress", "toast"] },
  { title: "Layout", slugs: ["accordion", "collapsible", "scroll-area", "separator"] },
];

export const componentGroupOf = (slug: string) =>
  componentGroups.find(({ slugs }) => slugs.includes(slug))?.title ?? "Other";
