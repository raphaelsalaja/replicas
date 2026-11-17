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
  banner: {
    title: "Banner",
    subtitle: "An inline message that calls attention to information, success, warnings or errors.",
    anatomy: `<Banner.Root>
  <Banner.Icon />
  <Banner.Content>
    <Banner.Title />
    <Banner.Description />
  </Banner.Content>
  <Banner.Actions />
</Banner.Root>`,
    parts: [
      {
        name: "Root",
        description: "Renders a <div> with role status, or alert for warnings and errors.",
        props: [variant("info"), className],
      },
      { name: "Icon", description: "Renders a <div> that holds the leading icon.", props: [className] },
      { name: "Content", description: "Renders a <div> that holds the title and description.", props: [className] },
      { name: "Title", description: "Renders a <p> element.", props: [className] },
      { name: "Description", description: "Renders a <p> element.", props: [className] },
      { name: "Actions", description: "Renders a <div> that holds trailing buttons.", props: [className] },
    ],
  },
  breadcrumbs: {
    title: "Breadcrumbs",
    subtitle: "Shows where the current page sits in a hierarchy.",
    anatomy: `<Breadcrumbs.Root>
  <Breadcrumbs.Item>
    <Breadcrumbs.Link />
  </Breadcrumbs.Item>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Item>
    <Breadcrumbs.Page />
  </Breadcrumbs.Item>
</Breadcrumbs.Root>`,
    parts: [
      { name: "Root", description: "Renders a <nav> with an ordered list inside.", props: [className] },
      { name: "Item", description: "Renders an <li> element.", props: [className] },
      { name: "Link", description: "Renders an <a> element.", props: [{ name: "href", type: "string", description: "Destination." }, className] },
      { name: "Page", description: "Renders a <span> marked as the current page.", props: [className] },
      { name: "Separator", description: "Renders a presentational <li> with a chevron by default.", props: [children, className] },
    ],
  },
  "button-group": {
    title: "Button Group",
    subtitle: "Joins related buttons into one control.",
    anatomy: `<ButtonGroup>
  <Button />
  <Button />
</ButtonGroup>`,
    parts: [
      {
        name: "ButtonGroup",
        description: "Renders a <div> with role group.",
        props: [
          { name: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Direction the buttons are laid out in." },
          variant(),
          className,
        ],
        attributes: [{ name: "data-orientation", type: "'horizontal' | 'vertical'", description: "The group's orientation." }],
      },
    ],
  },
  card: {
    title: "Card",
    subtitle: "A surface that groups related content and actions.",
    anatomy: `<Card.Root>
  <Card.Header>
    <Card.Title />
    <Card.Description />
  </Card.Header>
  <Card.Content />
  <Card.Footer />
</Card.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [variant(), className] },
      { name: "Header", description: "Renders a <div> element.", props: [className] },
      { name: "Title", description: "Renders an <h3> element.", props: [className] },
      { name: "Description", description: "Renders a <p> element.", props: [className] },
      { name: "Content", description: "Renders a <div> element.", props: [className] },
      { name: "Footer", description: "Renders a <div> element.", props: [className] },
    ],
  },
  "command-palette": {
    title: "Command Palette",
    subtitle: "A searchable list of actions in a dialog, opened from anywhere.",
    anatomy: `<CommandPalette.Root>
  <CommandPalette.Trigger />
  <CommandPalette.Popup items={groups}>
    <CommandPalette.Input />
    <CommandPalette.Empty />
    <CommandPalette.List>
      {(group) => (
        <CommandPalette.Group items={group.items}>
          <CommandPalette.GroupLabel />
          <CommandPalette.Collection>
            {(item) => <CommandPalette.Item />}
          </CommandPalette.Collection>
        </CommandPalette.Group>
      )}
    </CommandPalette.List>
    <CommandPalette.Footer />
  </CommandPalette.Popup>
</CommandPalette.Root>`,
    parts: [
      { name: "Root", description: "Dialog root. Controls the open state.", props: [
        { name: "open", type: "boolean", description: "Whether the palette is open." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the palette opens or closes." },
      ] },
      { name: "Popup", description: "Dialog popup with an inline, always-open autocomplete inside.", props: [
        { name: "items", type: "Item[] | Group[]", description: "Items or groups to filter." },
        { name: "label", type: "string", default: "'Command palette'", description: "Accessible label for the dialog." },
        className,
      ] },
      { name: "Input", description: "Search field with a leading magnifier.", props: [{ name: "placeholder", type: "string", description: "Placeholder text." }, className] },
      { name: "Item", description: "A command row.", props: [
        { name: "value", type: "unknown", description: "The item this row represents." },
        { name: "icon", type: "ReactNode", description: "Leading icon." },
        { name: "shortcut", type: "ReactNode", description: "Trailing keyboard shortcut." },
        className,
      ], attributes: [{ name: "data-highlighted", type: "-", description: "Present when the row is highlighted." }] },
      { name: "GroupLabel", description: "Heading for a group of commands.", props: [className] },
      { name: "Empty", description: "Shown when nothing matches.", props: [className] },
      { name: "Footer", description: "Renders a <div> for hints along the bottom edge.", props: [className] },
    ],
  },
  empty: {
    title: "Empty",
    subtitle: "A placeholder for views that have nothing to show yet.",
    anatomy: `<Empty.Root>
  <Empty.Icon />
  <Empty.Title />
  <Empty.Description />
  <Empty.Actions />
</Empty.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [className] },
      { name: "Icon", description: "Renders a <div> that holds an icon or illustration.", props: [className] },
      { name: "Title", description: "Renders an <h3> element.", props: [className] },
      { name: "Description", description: "Renders a <p> element.", props: [className] },
      { name: "Actions", description: "Renders a <div> for buttons.", props: [className] },
    ],
  },
  "input-group": {
    title: "Input Group",
    subtitle: "An input with leading or trailing addons such as icons, units and buttons.",
    anatomy: `<InputGroup.Root>
  <InputGroup.Addon />
  <InputGroup.Input />
  <InputGroup.Addon />
</InputGroup.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> that draws the field border.", props: [size(), className] },
      { name: "Addon", description: "Renders a <span> before or after the input.", props: [className] },
      { name: "Input", description: "A Base UI input without its own border.", props: [{ name: "placeholder", type: "string", description: "Placeholder text." }, className] },
    ],
  },
  kbd: {
    title: "Kbd",
    subtitle: "Displays a keyboard key or shortcut.",
    anatomy: `<Kbd>⌘K</Kbd>`,
    parts: [{ name: "Kbd", description: "Renders a <kbd> element.", props: [variant(), size(), children, className] }],
  },
  label: {
    title: "Label",
    subtitle: "A caption for a form control.",
    anatomy: `<Label htmlFor="name">Name</Label>`,
    parts: [
      {
        name: "Label",
        description: "Renders a <label> element.",
        props: [
          { name: "htmlFor", type: "string", description: "Id of the control this label names." },
          { name: "required", type: "boolean", default: "false", description: "Shows a required marker." },
          { name: "optional", type: "boolean", default: "false", description: "Shows an Optional hint." },
          size(),
          className,
        ],
      },
    ],
  },
  link: {
    title: "Link",
    subtitle: "An inline text link.",
    anatomy: `<Link href="/">Docs</Link>`,
    parts: [
      {
        name: "Link",
        description: "Renders an <a> element.",
        props: [
          { name: "href", type: "string", description: "Destination." },
          { name: "external", type: "boolean", default: "false", description: "Opens in a new tab and shows an arrow." },
          variant("default"),
          className,
        ],
      },
    ],
  },
  pagination: {
    title: "Pagination",
    subtitle: "Moves between pages of a long list.",
    anatomy: `<Pagination page={page} pageCount={10} onPageChange={setPage} />`,
    parts: [
      {
        name: "Pagination",
        description: "Renders a <nav> with previous, page and next buttons.",
        props: [
          { name: "page", type: "number", description: "Current page, starting at 1." },
          { name: "pageCount", type: "number", description: "Total number of pages." },
          { name: "onPageChange", type: "(page: number) => void", description: "Called with the page to go to." },
          { name: "siblings", type: "number", default: "1", description: "Pages shown either side of the current one." },
          size(),
          className,
        ],
      },
    ],
  },
  skeleton: {
    title: "Skeleton",
    subtitle: "A placeholder shape shown while content loads.",
    anatomy: `<Skeleton width={120} />`,
    parts: [
      {
        name: "Skeleton",
        description: "Renders a <span> element hidden from assistive technology.",
        props: [
          variant("text"),
          { name: "width", type: "CSSProperties['width']", description: "Width of the shape." },
          { name: "height", type: "CSSProperties['height']", description: "Height of the shape." },
          className,
        ],
      },
    ],
  },
  spinner: {
    title: "Spinner",
    subtitle: "An indeterminate loading indicator.",
    anatomy: `<Spinner />`,
    parts: [
      {
        name: "Spinner",
        description: "Renders a <span> with role status.",
        props: [size("medium"), { name: "label", type: "string", default: "'Loading'", description: "Accessible label." }, className],
      },
    ],
  },
  table: {
    title: "Table",
    subtitle: "Rows and columns of data.",
    anatomy: `<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head />
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell />
    </Table.Row>
  </Table.Body>
</Table.Root>`,
    parts: [
      { name: "Root", description: "Renders a <table> inside a scrolling container.", props: [variant(), className] },
      { name: "Header", description: "Renders a <thead> element.", props: [className] },
      { name: "Body", description: "Renders a <tbody> element.", props: [className] },
      { name: "Row", description: "Renders a <tr> element.", props: [className] },
      { name: "Head", description: "Renders a <th> element.", props: [className] },
      { name: "Cell", description: "Renders a <td> element.", props: [className] },
      { name: "Caption", description: "Renders a <caption> element.", props: [className] },
    ],
  },
  tag: {
    title: "Tag",
    subtitle: "A label for categorising items, with an optional colour and remove button.",
    anatomy: `<Tag color="#5e6ad2" onRemove={remove}>Design</Tag>`,
    parts: [
      {
        name: "Tag",
        description: "Renders a <span> element.",
        props: [
          variant("default"),
          size("medium"),
          { name: "color", type: "string", description: "Colour of the leading dot. Exposed as --tag-color." },
          { name: "onRemove", type: "() => void", description: "Shows a remove button and calls this when pressed." },
          { name: "removeLabel", type: "string", default: "'Remove'", description: "Accessible label for the remove button." },
          children,
          className,
        ],
      },
    ],
  },
  "tag-input": {
    title: "Tag Input",
    subtitle: "A field that collects several values as removable chips.",
    anatomy: `<TagInput items={labels} defaultValue={["Bug"]} />`,
    parts: [
      {
        name: "TagInput",
        description: "A multiple-selection Base UI combobox with chips inside the field.",
        props: [
          { name: "items", type: "string[]", description: "Values to choose from." },
          { name: "value", type: "string[]", description: "Selected values when controlled." },
          { name: "defaultValue", type: "string[]", description: "Initially selected values." },
          { name: "onValueChange", type: "(value: string[]) => void", description: "Called when the selection changes." },
          { name: "placeholder", type: "string", description: "Shown while nothing is selected." },
          { name: "emptyLabel", type: "string", default: "'No results'", description: "Shown when nothing matches." },
          size(),
          className,
        ],
      },
    ],
  },
  text: {
    title: "Text",
    subtitle: "Body copy, headings and captions in the style's type scale.",
    anatomy: `<Text variant="heading">Title</Text>`,
    parts: [
      {
        name: "Text",
        description: "Renders a <p> by default.",
        props: [
          { name: "as", type: "ElementType", default: "'p'", description: "Element to render." },
          variant("body"),
          { name: "tone", type: "string", description: "Colour role, such as secondary or tertiary." },
          className,
        ],
      },
    ],
  },
  textarea: {
    title: "Textarea",
    subtitle: "A multi-line text field.",
    anatomy: `<Textarea placeholder="Add a description…" />`,
    parts: [
      {
        name: "Textarea",
        description: "Renders a <textarea> element.",
        props: [variant("default"), size(), { name: "rows", type: "number", description: "Visible rows." }, className],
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
