import type { Extra, Prop } from "./extras";

const className: Prop = { name: "className", type: "string", description: "CSS class applied to the element." };
const collapsible = (element = "<div>"): Prop[] => [
  { name: "defaultOpen", type: "boolean", default: "false", description: "Whether it starts open." },
  { name: "open", type: "boolean", description: "Open state when controlled." },
  { name: "onOpenChange", type: "(open: boolean) => void", description: `Called when the ${element} opens or closes.` },
];
const panelOpen: Prop = { name: "data-open", type: "-", description: "Present on the trigger while the content is open." };
const plain = (name: string, element: string, extra: Prop[] = []) => ({ name, description: `Renders a ${element} element.`, props: [...extra, className] });

export const aiExtras: Record<string, Extra> = {
  "code-block": {
    title: "Code Block",
    subtitle: "Code with a file name, a copy button and optional line numbers.",
    anatomy: `<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title />
    <CodeBlock.Actions>
      <CodeBlock.Copy value={code} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content>{code}</CodeBlock.Content>
</CodeBlock.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [{ name: "language", type: "string", description: "Language of the code. Exposed as data-language." }, className] },
      plain("Header", "<div>"),
      plain("Title", "<span>"),
      plain("Actions", "<div>"),
      { name: "Copy", description: "A ui-sdk button that copies the code and shows a check for two seconds.", props: [{ name: "value", type: "string", description: "The text to copy." }, className], attributes: [{ name: "data-copied", type: "-", description: "Present for two seconds after copying." }] },
      {
        name: "Content",
        description: "Renders a focusable <pre> with a <code> inside.",
        props: [
          { name: "children", type: "string", description: "The code." },
          { name: "lineNumbers", type: "boolean", default: "false", description: "Wraps each line in a span so the style can number it." },
          { name: "wrap", type: "boolean", default: "false", description: "Wraps long lines instead of scrolling." },
          { name: "highlight", type: "boolean", default: "false", description: "Wraps keywords, strings, comments, numbers, functions and types in spans with data-token, so the style can colour them." },
          className,
        ],
      },
    ],
  },
  "file-tree": {
    title: "File Tree",
    subtitle: "The files an agent changed, as a folder tree.",
    anatomy: `<FileTree.Root>
  <FileTree.Folder name="app">
    <FileTree.File name="page.tsx" change="modified" />
  </FileTree.Folder>
</FileTree.Root>`,
    parts: [
      plain("Root", "<div>"),
      { name: "Folder", description: "A collapsible with a chevron, folder icon and name. Nest folders and files inside.", props: [{ name: "name", type: "ReactNode", description: "Folder name." }, { name: "icon", type: "ReactNode", description: "Replaces the folder icon." }, ...collapsible("folder"), className], attributes: [panelOpen] },
      {
        name: "File",
        description: "Renders a <button> for one file.",
        props: [
          { name: "name", type: "ReactNode", description: "File name." },
          { name: "icon", type: "ReactNode", description: "Replaces the file icon." },
          { name: "selected", type: "boolean", default: "false", description: "Marks the open file." },
          { name: "change", type: "'added' | 'modified' | 'deleted' | 'renamed'", description: "What happened to the file. Exposed as data-change." },
          { name: "stats", type: "ReactNode", description: "Trailing line counts. Use Additions and Deletions." },
          className,
        ],
        attributes: [{ name: "data-selected", type: "-", description: "Present on the selected file." }],
      },
      plain("Additions", "<span>"),
      plain("Deletions", "<span>"),
    ],
  },
};
