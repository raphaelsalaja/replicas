import type { Extra, Prop } from "./extras";

const className: Prop = { name: "className", type: "string", description: "CSS class applied to the element." };
const plain = (name: string, element: string, description?: string) => ({
  name,
  description: description ?? `Renders a ${element} element.`,
  props: [className],
});

export const settingsExtras: Record<string, Extra> = {
  settings: {
    title: "Settings",
    subtitle: "Grouped rows of options, each with a label, a hint and a control.",
    anatomy: `<Settings.Root>
  <Settings.Section>
    <Settings.Header>
      <Settings.Title />
      <Settings.Description />
    </Settings.Header>
    <Settings.Group>
      <Settings.Row>
        <Settings.Text>
          <Settings.Label />
          <Settings.Hint />
        </Settings.Text>
        <Settings.Control />
      </Settings.Row>
      <Settings.Footer />
    </Settings.Group>
  </Settings.Section>
</Settings.Root>`,
    parts: [
      plain("Root", "<div>", "Renders a <div> that stacks the sections."),
      plain("Section", "<section>"),
      plain("Header", "<div>", "Renders a <div> above a group for its title and description."),
      plain("Title", "<h2>"),
      plain("Description", "<p>"),
      {
        name: "Group",
        description: "Renders a <div> that frames a set of rows.",
        props: [{ name: "variant", type: "string", description: "Set to 'danger' for destructive options. Exposed as data-variant." }, className],
      },
      plain("Row", "<div>", "Renders a <div> with the text on one side and the control on the other."),
      plain("Text", "<div>", "Renders a <div> that holds the label and hint."),
      {
        name: "Label",
        description: "Renders a <label>. Point htmlFor at a text field, or give it an id and label a switch or select with aria-labelledby.",
        props: [{ name: "htmlFor", type: "string", description: "The id of the control it names." }, className],
      },
      plain("Hint", "<p>"),
      plain("Control", "<div>", "Renders a <div> that holds the row's input, select, switch or button."),
      plain("Footer", "<div>", "Renders a <div> at the bottom of a group, for a note and a save button."),
    ],
  },
  "settings-layout": {
    title: "Settings Layout",
    subtitle: "A settings page with a side nav of sections and a content area.",
    anatomy: `<SettingsLayout.Root>
  <SettingsLayout.Nav>
    <SettingsLayout.NavGroup>
      <SettingsLayout.NavLabel />
      <SettingsLayout.NavItem active />
    </SettingsLayout.NavGroup>
  </SettingsLayout.Nav>
  <SettingsLayout.Content>
    <SettingsLayout.Header>
      <SettingsLayout.Title />
      <SettingsLayout.Description />
    </SettingsLayout.Header>
    <Settings.Root />
  </SettingsLayout.Content>
</SettingsLayout.Root>`,
    parts: [
      plain("Root", "<div>", "Renders a <div> that places the nav beside the content."),
      {
        name: "Nav",
        description: "Renders a <nav>.",
        props: [{ name: "aria-label", type: "string", default: "'Settings'", description: "Names the navigation landmark." }, className],
      },
      plain("NavGroup", "<div>"),
      plain("NavLabel", "<div>", "Renders a <div> that heads a group of items."),
      {
        name: "NavItem",
        description: "Renders an <a>.",
        props: [
          { name: "active", type: "boolean", description: "Marks the current page with aria-current and data-active." },
          { name: "icon", type: "ReactNode", description: "Shown before the label." },
          { name: "href", type: "string", description: "Where the item links to." },
          className,
        ],
      },
      plain("Content", "<div>", "Renders a <div> that scrolls the page's content."),
      plain("Header", "<header>"),
      plain("Title", "<h1>"),
      plain("Description", "<p>"),
    ],
  },
};
