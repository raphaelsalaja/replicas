export type Prop = { name: string; type: string; default?: string; description: string };
export type Part = { name: string; description?: string; props: Prop[]; attributes?: Prop[] };

export type Extra = {
  title: string;
  subtitle: string;
  anatomy: string;
  parts: Part[];
};

const className: Prop = { name: "className", type: "string", description: "CSS class applied to the element." };
const variant = (fallback?: string): Prop => ({
  name: "variant",
  type: "string",
  default: fallback,
  description: "Visual variant. The values available depend on the active style.",
});
const size = (fallback?: string): Prop => ({
  name: "size",
  type: "string",
  default: fallback,
  description: "Size. The values available depend on the active style.",
});
const children: Prop = { name: "children", type: "ReactNode", description: "Content of the element." };

export const extras: Record<string, Extra> = {
  badge: {
    title: "Badge",
    subtitle: "A small status label for counts, states and categories.",
    anatomy: `<Badge variant="success">Active</Badge>`,
    parts: [
      {
        name: "Badge",
        description: "Renders a <span> element.",
        props: [
          variant("default"),
          size("medium"),
          { name: "dot", type: "boolean", default: "false", description: "Shows a coloured dot before the label." },
          children,
          className,
        ],
      },
    ],
  },
  "password-field": {
    title: "Password Field",
    subtitle: "A password input with a button that shows and hides what's typed.",
    anatomy: `<PasswordField.Root name="password">
  <PasswordField.Input />
  <PasswordField.Toggle />
</PasswordField.Root>`,
    parts: [
      {
        name: "Root",
        description: "Holds the value and whether it is shown. Renders a <div> element.",
        props: [
          { name: "value", type: "string", description: "The password, when controlled." },
          { name: "defaultValue", type: "string", description: "The password it starts with, when uncontrolled." },
          { name: "name", type: "string", description: "Name used when a form is submitted." },
          { name: "disabled", type: "boolean", default: "false", description: "Blocks typing and the button." },
          children,
          className,
        ],
      },
      { name: "Input", description: "The password input. Renders an <input> element.", props: [size(), className] },
      {
        name: "Toggle",
        description: "Shows and hides the password. Renders a <button> element.",
        props: [{ ...children, description: "Icon to show in place of the default eye." }, className],
      },
    ],
  },
};

export const addedProps: Record<string, Record<string, Prop[]>> = {
  avatar: { Root: [size("medium"), { name: "shape", type: "string", description: "Shape. The values available depend on the active style." }] },
  button: {
    Button: [
      variant("'secondary'"),
      size("'medium'"),
      { name: "iconOnly", type: "boolean", default: "false", description: "Square button that holds a single icon." },
      { name: "loading", type: "boolean", default: "false", description: "Shows a spinner and blocks presses while staying focusable." },
    ],
  },
  dialog: { Popup: [size()] },
  input: { Input: [variant("'default'"), size()] },
  meter: { Root: [variant(), size()] },
  progress: { Root: [variant(), size()] },
  select: { Trigger: [variant(), size()] },
  switch: { Root: [size()] },
  tabs: { List: [variant(), size()] },
  toggle: {
    Toggle: [variant(), size("'medium'"), { name: "iconOnly", type: "boolean", default: "false", description: "Square toggle that holds a single icon." }],
  },
  "toggle-group": { ToggleGroup: [variant(), size()] },
};
