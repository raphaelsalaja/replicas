export const componentGroups = [
  { title: "Actions", slugs: ["button", "button-group", "link", "toggle", "toggle-group"] },
  { title: "Forms", slugs: ["form", "field", "label"] },
  { title: "Inputs", slugs: ["input", "input-group", "number-field", "otp-field", "textarea"] },
  {
    title: "Selection",
    slugs: ["checkbox", "checkbox-group", "combobox", "radio-group", "select", "switch"],
  },
  { title: "Overlays", slugs: ["alert-dialog", "dialog", "drawer", "popover", "tooltip"] },
  { title: "Menus", slugs: ["command-palette", "context-menu", "menu"] },
  { title: "Navigation", slugs: ["pagination", "tabs"] },
  { title: "Data Display", slugs: ["avatar", "badge", "code-block", "data-table", "file-tree", "kbd", "table", "text"] },
  { title: "Charts", slugs: ["bar-chart", "line-chart"] },
  { title: "Feedback", slugs: ["banner", "skeleton", "spinner", "toast"] },
  { title: "Layout", slugs: ["accordion", "card", "collapsible", "scroll-area", "separator"] },
];

export const componentGroupOf = (slug: string) =>
  componentGroups.find(({ slugs }) => slugs.includes(slug))?.title ?? "Other";
