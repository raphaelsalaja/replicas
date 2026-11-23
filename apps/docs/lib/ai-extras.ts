import type { Extra, Prop } from "./extras";

const className: Prop = { name: "className", type: "string", description: "CSS class applied to the element." };
const children: Prop = { name: "children", type: "ReactNode", description: "Content of the element." };
const icon: Prop = { name: "icon", type: "ReactNode", description: "Leading icon. Pass a Spinner while the work runs." };
const description: Prop = { name: "description", type: "ReactNode", description: "Secondary text after the title, such as a count or a duration." };
const status = (values: string): Prop => ({ name: "status", type: values, description: "State of the work. Exposed as data-status." });
const runStatus = status("'pending' | 'running' | 'done' | 'error'");
const collapsible = (element = "<div>"): Prop[] => [
  { name: "defaultOpen", type: "boolean", default: "false", description: "Whether it starts open." },
  { name: "open", type: "boolean", description: "Open state when controlled." },
  { name: "onOpenChange", type: "(open: boolean) => void", description: `Called when the ${element} opens or closes.` },
];
const panelOpen: Prop = { name: "data-panel-open", type: "-", description: "Present on the trigger while the content is open." };
const plain = (name: string, element: string, extra: Prop[] = []) => ({ name, description: `Renders a ${element} element.`, props: [...extra, className] });

const trace = (title: string, subtitle: string, slug: string, extras: { name: string; description: string; props: Prop[]; attributes?: Prop[] }[], anatomy: string): Extra => ({
  title,
  subtitle,
  anatomy,
  parts: [
    { name: "Root", description: "A Base UI collapsible.", props: [...collapsible(slug), runStatus, className], attributes: [{ name: "data-status", type: "string", description: "The status passed in." }] },
    { name: "Trigger", description: "The row that opens and closes the detail: icon, title, description and a chevron.", props: [icon, description, children, className], attributes: [panelOpen] },
    { name: "Content", description: "The detail, shown while open.", props: [className] },
    ...extras,
  ],
});

export const aiExtras: Record<string, Extra> = {
  attachment: {
    title: "Attachment",
    subtitle: "A file or image attached to a message, with a button to remove it.",
    anatomy: `<Attachment.Root>
  <Attachment.Preview />
  <Attachment.Info>
    <Attachment.Name />
    <Attachment.Meta />
  </Attachment.Info>
  <Attachment.Remove />
</Attachment.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [{ name: "type", type: "'file' | 'image'", default: "'file'", description: "What is attached. Exposed as data-type." }, { name: "kind", type: "string", description: "The file's kind, such as 'pdf', 'code' or 'sheet'. Exposed as data-kind." }, className] },
      { name: "Preview", description: "Renders a <span> holding a thumbnail, or a file icon when there is no src.", props: [{ name: "src", type: "string", description: "Image thumbnail." }, { name: "alt", type: "string", description: "Alternative text for the thumbnail." }, { name: "extension", type: "string", description: "A short label shown with the file icon, such as 'PDF'." }, children, className] },
      plain("Info", "<span>"),
      plain("Name", "<span>"),
      plain("Meta", "<span>"),
      { name: "Remove", description: "A Base UI button with a cross.", props: [{ name: "label", type: "string", default: "'Remove attachment'", description: "Accessible label." }, className] },
    ],
  },
  "chain-of-thought": trace(
    "Chain of Thought",
    "A summary that expands into the steps an agent took.",
    "chain of thought",
    [
      { name: "Step", description: "One step: an icon on a connecting line, a label and optional detail.", props: [icon, { name: "label", type: "ReactNode", description: "What the agent did." }, description, status("string"), children, className] },
      { name: "SearchResults", description: "Renders a <div> that wraps search result chips.", props: [className] },
      { name: "SearchResult", description: "Renders a <span> for one result, usually a hostname.", props: [className] },
    ],
    `<ChainOfThought.Root>
  <ChainOfThought.Trigger />
  <ChainOfThought.Content>
    <ChainOfThought.Step label="…">
      <ChainOfThought.SearchResults>
        <ChainOfThought.SearchResult />
      </ChainOfThought.SearchResults>
    </ChainOfThought.Step>
  </ChainOfThought.Content>
</ChainOfThought.Root>`,
  ),
  chat: {
    title: "Chat",
    subtitle: "The thread. It stays pinned to the newest message while a reply streams.",
    anatomy: `<Chat.Root>
  <Chat.Header>
    <Chat.Title />
  </Chat.Header>
  <Chat.Viewport>
    <Message.Root />
    <Chat.Typing />
  </Chat.Viewport>
  <Chat.ScrollButton />
  <Chat.Footer>
    <PromptInput.Root />
    <Chat.Disclaimer />
  </Chat.Footer>
</Chat.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> and holds the scroll state.", props: [className] },
      { name: "Header", description: "Renders a <div> for the title and header buttons.", props: [className] },
      plain("Title", "<h2>"),
      { name: "Viewport", description: "Renders the scrolling <div>. It follows new content while scrolled to the bottom, and stops once the reader scrolls up.", props: [children, className] },
      { name: "ScrollButton", description: "A Base UI button that scrolls to the newest message. It only renders while the reader is scrolled up.", props: [children, className] },
      { name: "Typing", description: "Renders three dots with role status while the agent is preparing a reply.", props: [className] },
      { name: "Footer", description: "Renders a <div> that docks the composer to the bottom of the thread.", props: [className] },
      { name: "Disclaimer", description: "Renders a <p> for the note under the composer.", props: [className] },
      { name: "Empty", description: "Renders a <div> for the thread before the first message.", props: [className] },
      plain("EmptyTitle", "<h3>"),
      plain("EmptyDescription", "<p>"),
    ],
  },
  checkpoint: {
    title: "Checkpoint",
    subtitle: "A point in the conversation you can go back to.",
    anatomy: `<Checkpoint.Root>
  <Checkpoint.Icon />
  <Checkpoint.Label />
  <Checkpoint.Trigger />
</Checkpoint.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> that draws the divider.", props: [className] },
      { name: "Icon", description: "Renders a <span> with a bookmark by default.", props: [children, className] },
      plain("Label", "<span>"),
      { name: "Trigger", description: "A Base UI button that restores the conversation to this point.", props: [{ name: "onClick", type: "() => void", description: "Restores the checkpoint." }, children, className] },
    ],
  },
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
      { name: "Copy", description: "A Base UI button that copies the code and shows a check for two seconds.", props: [{ name: "value", type: "string", description: "The text to copy." }, className], attributes: [{ name: "data-copied", type: "-", description: "Present for two seconds after copying." }] },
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
  confirmation: {
    title: "Confirmation",
    subtitle: "Asks the person to approve or deny a tool call before it runs.",
    anatomy: `<Confirmation.Root>
  <Confirmation.Icon />
  <Confirmation.Content>
    <Confirmation.Title />
    <Confirmation.Description />
    <Confirmation.Code />
  </Confirmation.Content>
  <Confirmation.Actions />
</Confirmation.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> with role group while pending, status once answered.", props: [{ name: "state", type: "'pending' | 'approved' | 'denied'", default: "'pending'", description: "Whether the person has answered. Exposed as data-state." }, className] },
      plain("Icon", "<div>"),
      plain("Content", "<div>"),
      plain("Title", "<p>"),
      plain("Description", "<p>"),
      { name: "Code", description: "Renders a <pre> for the command or input that needs approval.", props: [className] },
      { name: "Actions", description: "Renders a <div> for the Approve and Deny buttons.", props: [className] },
    ],
  },
  context: {
    title: "Context",
    subtitle: "How much of the model's context window the conversation has used.",
    anatomy: `<Context.Root>
  <Context.Trigger value={used} max={limit} />
  <Context.Popup>
    <Context.Header value="84K / 200K" />
    <Context.Bar value={used} max={limit} />
    <Context.Rows>
      <Context.Row label="Input" value="61K" />
    </Context.Rows>
    <Context.Footer />
  </Context.Popup>
</Context.Root>`,
    parts: [
      { name: "Root", description: "A Base UI preview card. Opens on hover and focus.", props: [] },
      {
        name: "Trigger",
        description: "A button with a ring meter and the percentage used.",
        props: [
          { name: "value", type: "number", description: "Tokens used." },
          { name: "max", type: "number", description: "The model's context window." },
          { name: "delay", type: "number", default: "100", description: "Milliseconds before the card opens." },
          { name: "children", type: "ReactNode", description: "Replaces the percentage label." },
          className,
        ],
      },
      { name: "Popup", description: "The card, portalled and positioned above the trigger.", props: [{ name: "side", type: "Side", default: "'top'", description: "Side of the trigger to open on." }, { name: "align", type: "Align", default: "'end'", description: "Alignment against the trigger." }, className] },
      { name: "Header", description: "Renders a <div> with a title and the usage.", props: [{ name: "title", type: "ReactNode", default: "'Context'", description: "Heading." }, { name: "value", type: "ReactNode", description: "Usage, such as 84K / 200K." }, className] },
      { name: "Bar", description: "A bar filled to the share used.", props: [{ name: "value", type: "number", description: "Tokens used." }, { name: "max", type: "number", description: "The context window." }, className] },
      plain("Rows", "<dl>"),
      { name: "Row", description: "One line of the breakdown.", props: [{ name: "label", type: "ReactNode", description: "What the tokens were for." }, { name: "value", type: "ReactNode", description: "How many." }, className] },
      plain("Footer", "<div>"),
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
      { name: "Folder", description: "A Base UI collapsible with a chevron, folder icon and name. Nest folders and files inside.", props: [{ name: "name", type: "ReactNode", description: "Folder name." }, { name: "icon", type: "ReactNode", description: "Replaces the folder icon." }, ...collapsible("folder"), className], attributes: [panelOpen] },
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
  "inline-citation": {
    title: "Inline Citation",
    subtitle: "A source in the sentence that opens on hover.",
    anatomy: `<InlineCitation.Root>
  <InlineCitation.Text />
  <InlineCitation.Trigger />
  <InlineCitation.Popup>
    <InlineCitation.Source />
    <InlineCitation.Quote />
  </InlineCitation.Popup>
</InlineCitation.Root>`,
    parts: [
      { name: "Root", description: "A Base UI preview card.", props: [] },
      { name: "Text", description: "Renders a <span> around the cited words.", props: [className] },
      { name: "Trigger", description: "Renders an <a> chip, usually the hostname.", props: [{ name: "href", type: "string", description: "The source." }, { name: "icon", type: "ReactNode", description: "A favicon or file icon before the text." }, { name: "delay", type: "number", default: "100", description: "Milliseconds before the card opens." }, children, className] },
      { name: "Popup", description: "The card, portalled above the chip.", props: [{ name: "side", type: "Side", default: "'top'", description: "Side to open on." }, className] },
      {
        name: "Source",
        description: "The source's hostname as a link, its title and a description.",
        props: [
          { name: "url", type: "string", description: "Address of the source." },
          { name: "title", type: "ReactNode", description: "Page title." },
          { name: "description", type: "ReactNode", description: "A short excerpt." },
          { name: "icon", type: "ReactNode", description: "Favicon." },
          className,
        ],
      },
      plain("Quote", "<blockquote>"),
    ],
  },
  message: {
    title: "Message",
    subtitle: "One turn: the person's message, or the agent's reply with its actions.",
    anatomy: `<Message.Root from="user">
  <Message.Content />
</Message.Root>
<Message.Root>
  <Message.Content />
  <Message.Actions>
    <Message.Action label="Copy" />
    <Message.Timestamp />
  </Message.Actions>
</Message.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [{ name: "from", type: "'user' | 'assistant'", default: "'assistant'", description: "Who wrote it. Exposed as data-from." }, className] },
      { name: "Content", description: "Renders a <div>. A bubble on the person's turn, plain text on the agent's.", props: [className] },
      { name: "Actions", description: "Renders a <div> for the action buttons.", props: [className] },
      { name: "Action", description: "A Base UI icon button.", props: [{ name: "label", type: "string", description: "Accessible label." }, { name: "pressed", type: "boolean", description: "For toggles such as Good response. Sets aria-pressed." }, children, className], attributes: [{ name: "data-pressed", type: "-", description: "Present while pressed." }] },
      { name: "Timestamp", description: "Renders a <time> for when the message was sent.", props: [{ name: "dateTime", type: "string", description: "Machine-readable time." }, children, className] },
    ],
  },
  "model-selector": {
    title: "Model Selector",
    subtitle: "A menu that picks the model the agent runs, or how hard it thinks.",
    anatomy: `<ModelSelector.Root>
  <ModelSelector.Trigger />
  <ModelSelector.Popup>
    <ModelSelector.RadioGroup>
      <ModelSelector.Group>
        <ModelSelector.Label />
        <ModelSelector.Item />
      </ModelSelector.Group>
      <ModelSelector.Separator />
    </ModelSelector.RadioGroup>
  </ModelSelector.Popup>
</ModelSelector.Root>`,
    parts: [
      { name: "Root", description: "A Base UI menu.", props: [] },
      {
        name: "Trigger",
        description: "The menu button, with a chevron.",
        props: [
          { name: "icon", type: "ReactNode", description: "Provider logo before the name." },
          { name: "detail", type: "ReactNode", description: "Muted text after the name, such as the reasoning effort." },
          children,
          className,
        ],
      },
      { name: "Popup", description: "The menu, portalled.", props: [{ name: "side", type: "Side", default: "'bottom'", description: "Side to open on." }, { name: "align", type: "Align", default: "'start'", description: "Alignment against the trigger." }, className] },
      { name: "RadioGroup", description: "Holds the selected value.", props: [{ name: "value", type: "string", description: "Selected model." }, { name: "onValueChange", type: "(value: string) => void", description: "Called with the new model." }] },
      plain("Group", "<div>"),
      plain("Label", "<div>"),
      {
        name: "Item",
        description: "A radio item with a check when selected. Closes the menu on click.",
        props: [
          { name: "value", type: "string", description: "The model this item picks." },
          { name: "icon", type: "ReactNode", description: "Provider logo." },
          description,
          { name: "badge", type: "ReactNode", description: "A trailing label such as New." },
          className,
        ],
        attributes: [
          { name: "data-checked", type: "-", description: "Present on the selected item." },
          { name: "data-highlighted", type: "-", description: "Present on the highlighted item." },
        ],
      },
      plain("Separator", "<div>"),
    ],
  },
  plan: trace(
    "Plan",
    "The steps an agent plans to take, and how far it has got.",
    "plan",
    [
      plain("Description", "<p>"),
      plain("Steps", "<ol>"),
      { name: "Step", description: "Renders an <li> with a status indicator.", props: [{ name: "status", type: "'pending' | 'running' | 'done' | 'error'", default: "'pending'", description: "Exposed as data-status." }, children, className] },
    ],
    `<Plan.Root>
  <Plan.Trigger description="2 of 5 done" />
  <Plan.Content>
    <Plan.Description />
    <Plan.Steps>
      <Plan.Step status="done" />
    </Plan.Steps>
  </Plan.Content>
</Plan.Root>`,
  ),
  "prompt-input": {
    title: "Prompt Input",
    subtitle: "The message field, with attachments, pickers, tools and a send button.",
    anatomy: `<PromptInput.Frame>
  <PromptInput.Bar side="top" />
  <PromptInput.Root onSubmit={send}>
    <PromptInput.Attachments />
    <PromptInput.Textarea />
    <PromptInput.Footer>
      <PromptInput.Tools>
        <PromptInput.Button />
        <ModelSelector.Root />
      </PromptInput.Tools>
      <PromptInput.Actions>
        <Context.Root />
        <ModelSelector.Root />
        <PromptInput.Button />
      </PromptInput.Actions>
      <PromptInput.Submit />
    </PromptInput.Footer>
  </PromptInput.Root>
  <PromptInput.Bar side="bottom">
    <PromptInput.BarLabel />
  </PromptInput.Bar>
</PromptInput.Frame>`,
    parts: [
      { name: "Frame", description: "Renders a <div> that holds the field and the bars attached to it.", props: [className] },
      { name: "Bar", description: "Renders a <div> attached above or below the field, for the workspace, a notice or a prompt to connect apps.", props: [{ name: "side", type: "'top' | 'bottom'", default: "'top'", description: "Where it attaches. Exposed as data-side." }, children, className] },
      plain("BarLabel", "<span>"),
      { name: "Root", description: "Renders a <form> that draws the field.", props: [{ name: "onSubmit", type: "(event: FormEvent) => void", description: "Called on send." }, className] },
      { name: "Attachments", description: "Renders a <div> for Attachment chips above the text.", props: [className] },
      { name: "Textarea", description: "Renders a <textarea> that grows with its text. Enter sends; Shift+Enter adds a line.", props: [{ name: "rows", type: "number", default: "1", description: "Starting rows." }, className] },
      plain("Footer", "<div>"),
      { name: "Tools", description: "Renders a <div> for the leading buttons and menus, such as attach and permissions.", props: [className] },
      { name: "Actions", description: "Renders a <div> for the trailing controls before the send button, such as context, the model and dictation.", props: [className] },
      { name: "Button", description: "A Base UI button for tools such as attach, search or dictation.", props: [{ name: "iconOnly", type: "boolean", default: "false", description: "Square button that holds a single icon." }, children, className] },
      {
        name: "Submit",
        description: "The send button, with a send and a voice icon. While the reply streams it becomes a stop button.",
        props: [
          { name: "status", type: "'ready' | 'submitted' | 'streaming' | 'error'", default: "'ready'", description: "Chat status. Exposed as data-status." },
          { name: "empty", type: "boolean", default: "false", description: "Whether the field is empty. Exposed as data-empty, so a style can show the voice icon instead." },
          children,
          className,
        ],
      },
    ],
  },
  queue: {
    title: "Queue",
    subtitle: "The agent's todo list, split into what is left and what is done.",
    anatomy: `<Queue.Root>
  <Queue.Section>
    <Queue.SectionTrigger count={3} />
    <Queue.SectionContent>
      <Queue.List>
        <Queue.Item />
      </Queue.List>
    </Queue.SectionContent>
  </Queue.Section>
</Queue.Root>`,
    parts: [
      plain("Root", "<div>"),
      { name: "Section", description: "A Base UI collapsible.", props: [...collapsible("section"), className] },
      { name: "SectionTrigger", description: "The section heading, with a chevron and a count.", props: [{ name: "count", type: "ReactNode", description: "How many items the section holds." }, children, className], attributes: [panelOpen] },
      plain("SectionContent", "<div>"),
      plain("List", "<ul>"),
      { name: "Item", description: "Renders an <li> with a check indicator.", props: [{ name: "done", type: "boolean", default: "false", description: "Marks the item done. Exposed as data-done." }, description, children, className] },
    ],
  },
  reasoning: trace(
    "Reasoning",
    "The agent's thinking, collapsed into a line once it's done.",
    "reasoning",
    [],
    `<Reasoning.Root>
  <Reasoning.Trigger description="12s">Thought</Reasoning.Trigger>
  <Reasoning.Content />
</Reasoning.Root>`,
  ),
  shimmer: {
    title: "Shimmer",
    subtitle: "Text with light sweeping across it while the agent works.",
    anatomy: `<Shimmer>Thinking</Shimmer>`,
    parts: [{ name: "Shimmer", description: "Renders a <span> by default.", props: [{ name: "as", type: "ElementType", default: "'span'", description: "Element to render." }, children, className] }],
  },
  sources: {
    title: "Sources",
    subtitle: "The links the agent used for a reply.",
    anatomy: `<Sources.Root>
  <Sources.Trigger>Used 3 sources</Sources.Trigger>
  <Sources.Content>
    <Sources.Source href="…" title="…" />
  </Sources.Content>
</Sources.Root>`,
    parts: [
      { name: "Root", description: "A Base UI collapsible.", props: [...collapsible("list"), className] },
      { name: "Trigger", description: "The summary row with a chevron.", props: [icon, children, className], attributes: [panelOpen] },
      plain("Content", "<div>"),
      {
        name: "Source",
        description: "Renders an <a> that opens in a new tab, with an arrow.",
        props: [{ name: "href", type: "string", description: "The source." }, { name: "title", type: "ReactNode", description: "Page title." }, description, icon, className],
      },
    ],
  },
  "stack-trace": {
    title: "Stack Trace",
    subtitle: "A failed call and its stack frames, with your own frames first.",
    anatomy: `<StackTrace.Root>
  <StackTrace.Trigger />
  <StackTrace.Content>
    <StackTrace.Error type="TypeError" />
    <StackTrace.Frames>
      <StackTrace.Frame name="…" location="…" />
    </StackTrace.Frames>
  </StackTrace.Content>
</StackTrace.Root>`,
    parts: [
      { name: "Root", description: "A Base UI collapsible.", props: [...collapsible("trace"), className] },
      { name: "Trigger", description: "The error summary with an error icon and a chevron.", props: [icon, children, className], attributes: [panelOpen] },
      plain("Content", "<div>"),
      { name: "Error", description: "Renders a <p> with the error type and the full message.", props: [{ name: "type", type: "ReactNode", description: "Error class, such as TypeError." }, children, className] },
      plain("Frames", "<ol>"),
      {
        name: "Frame",
        description: "Renders an <li> for one frame.",
        props: [
          { name: "name", type: "ReactNode", description: "Function name." },
          { name: "location", type: "ReactNode", description: "File, line and column." },
          { name: "internal", type: "boolean", default: "false", description: "Mutes frames from dependencies. Exposed as data-internal." },
          className,
        ],
      },
    ],
  },
  subagent: trace(
    "Subagent",
    "A subagent run, with the task it was given, its steps and its result.",
    "subagent",
    [
      { name: "Prompt", description: "Renders a <p> with the task the subagent was given.", props: [className] },
      { name: "Meta", description: "Renders a <div> for badges such as the model and its tools.", props: [className] },
      plain("Steps", "<div>"),
      { name: "Step", description: "Renders a <div> for one tool call.", props: [icon, status("string"), children, className] },
      plain("Result", "<div>"),
    ],
    `<Subagent.Root>
  <Subagent.Trigger />
  <Subagent.Content>
    <Subagent.Prompt />
    <Subagent.Meta />
    <Subagent.Steps>
      <Subagent.Step />
    </Subagent.Steps>
    <Subagent.Result />
  </Subagent.Content>
</Subagent.Root>`,
  ),
  suggestion: {
    title: "Suggestion",
    subtitle: "Short prompts the person can send in one click.",
    anatomy: `<Suggestion.List>
  <Suggestion.Item />
</Suggestion.List>`,
    parts: [
      { name: "List", description: "Renders a <div> that scrolls sideways when the suggestions don't fit.", props: [className] },
      { name: "Item", description: "A Base UI button.", props: [{ name: "icon", type: "ReactNode", description: "Leading icon." }, { name: "onClick", type: "() => void", description: "Sends the suggestion." }, children, className] },
    ],
  },
  task: trace(
    "Task",
    "The steps an agent takes, as it takes them.",
    "task",
    [
      { name: "Item", description: "Renders a <div> for one step.", props: [icon, status("string"), children, className] },
      { name: "File", description: "Renders a <span> chip for a file name inside a step.", props: [className] },
    ],
    `<Task.Root>
  <Task.Trigger />
  <Task.Content>
    <Task.Item>
      Read <Task.File />
    </Task.Item>
  </Task.Content>
</Task.Root>`,
  ),
  terminal: {
    title: "Terminal",
    subtitle: "A command the agent runs, with its output.",
    anatomy: `<Terminal.Root>
  <Terminal.Header>
    <Terminal.Title />
    <Terminal.Command />
    <Terminal.Status />
    <Terminal.Actions>
      <Terminal.Copy value={output} />
    </Terminal.Actions>
  </Terminal.Header>
  <Terminal.Output />
</Terminal.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [runStatus, className], attributes: [{ name: "data-status", type: "string", description: "The status passed in. A running terminal shows a cursor after the output." }] },
      plain("Header", "<div>"),
      { name: "Title", description: "Renders a <span> for the shell's name, such as Shell or Bash.", props: [className] },
      { name: "Command", description: "Renders a <code> with a $ prompt before the command.", props: [children, className] },
      { name: "Status", description: "Renders a <span> for the exit code or duration.", props: [className] },
      plain("Actions", "<div>"),
      { name: "Copy", description: "A Base UI button that copies the output and shows a check for two seconds.", props: [{ name: "value", type: "string", description: "The text to copy." }, className], attributes: [{ name: "data-copied", type: "-", description: "Present for two seconds after copying." }] },
      { name: "Output", description: "Renders a focusable, scrolling <pre>.", props: [className] },
    ],
  },
  "test-results": {
    title: "Test Results",
    subtitle: "A test run, with its suites and failures.",
    anatomy: `<TestResults.Root>
  <TestResults.Header>
    <TestResults.Summary>
      <TestResults.Count status="passed" />
    </TestResults.Summary>
    <TestResults.Duration />
  </TestResults.Header>
  <TestResults.Progress passed={4} failed={1} />
  <TestResults.Suites>
    <TestResults.Suite>
      <TestResults.SuiteTrigger />
      <TestResults.SuiteContent>
        <TestResults.Test status="failed" />
        <TestResults.Error />
      </TestResults.SuiteContent>
    </TestResults.Suite>
  </TestResults.Suites>
</TestResults.Root>`,
    parts: [
      plain("Root", "<div>"),
      plain("Header", "<div>"),
      plain("Summary", "<div>"),
      { name: "Count", description: "Renders a <span> for one outcome.", props: [{ name: "status", type: "'passed' | 'failed' | 'skipped' | 'running'", description: "Outcome. Exposed as data-status." }, children, className] },
      plain("Duration", "<span>"),
      { name: "Progress", description: "A bar split by outcome.", props: [{ name: "passed", type: "number", description: "Passed tests." }, { name: "failed", type: "number", default: "0", description: "Failed tests." }, { name: "skipped", type: "number", default: "0", description: "Skipped tests." }, className] },
      plain("Suites", "<div>"),
      { name: "Suite", description: "A Base UI collapsible for one file.", props: [{ name: "status", type: "'passed' | 'failed' | 'skipped' | 'running'", description: "Overall outcome." }, ...collapsible("suite"), className] },
      { name: "SuiteTrigger", description: "The suite name with a chevron and its stats.", props: [{ name: "stats", type: "ReactNode", description: "Counts for the suite." }, children, className], attributes: [panelOpen] },
      plain("SuiteContent", "<div>"),
      { name: "Test", description: "Renders a <div> with an outcome icon, the name and the duration.", props: [{ name: "status", type: "'passed' | 'failed' | 'skipped' | 'running'", description: "Outcome." }, { name: "duration", type: "ReactNode", description: "How long it took." }, children, className] },
      { name: "Error", description: "Renders a <pre> with the failure message.", props: [className] },
    ],
  },
  tool: trace(
    "Tool",
    "A tool call the agent makes, from input to output.",
    "tool",
    [
      { name: "Input", description: "Renders a labelled <pre> with the arguments.", props: [{ name: "label", type: "ReactNode", default: "'Input'", description: "Heading." }, children, className] },
      {
        name: "Output",
        description: "Renders a labelled <pre> with the result or the error.",
        props: [{ name: "label", type: "ReactNode", description: "Heading. Defaults to Output, or Error." }, { name: "error", type: "boolean", default: "false", description: "Marks the output as an error. Exposed as data-error." }, children, className],
      },
    ],
    `<Tool.Root>
  <Tool.Trigger />
  <Tool.Content>
    <Tool.Input />
    <Tool.Output />
  </Tool.Content>
</Tool.Root>`,
  ),
  "calendar-event": {
    title: "Calendar Event",
    subtitle: "An event the agent found or drafted, with a date tile and a button to add it.",
    anatomy: `<CalendarEvent.Root>
  <CalendarEvent.Date month="Mar" day="14" />
  <CalendarEvent.Content>
    <CalendarEvent.Title />
    <CalendarEvent.Time />
    <CalendarEvent.Location />
    <CalendarEvent.Attendees />
  </CalendarEvent.Content>
  <CalendarEvent.Actions />
</CalendarEvent.Root>`,
    parts: [
      plain("Root", "<article>"),
      {
        name: "Date",
        description: "Renders a <span> tile with the month, the day and an optional weekday.",
        props: [
          { name: "month", type: "ReactNode", description: "Short month name." },
          { name: "day", type: "ReactNode", description: "Day of the month." },
          { name: "weekday", type: "ReactNode", description: "Short weekday name." },
          className,
        ],
      },
      plain("Content", "<div>"),
      plain("Title", "<p>"),
      { name: "Time", description: "Renders a <span> with a clock icon.", props: [children, className] },
      { name: "Location", description: "Renders a <span> with a pin icon.", props: [children, className] },
      { name: "Attendees", description: "Renders a <span> with a people icon.", props: [children, className] },
      plain("Actions", "<div>"),
    ],
  },
  connector: {
    title: "Connector",
    subtitle: "An app or MCP server the agent can connect to, with its status.",
    anatomy: `<Connector.List>
  <Connector.Root connected>
    <Connector.Icon />
    <Connector.Content>
      <Connector.Title />
      <Connector.Description />
    </Connector.Content>
    <Connector.Actions>
      <Connector.Status />
    </Connector.Actions>
  </Connector.Root>
</Connector.List>`,
    parts: [
      plain("List", "<div>"),
      { name: "Root", description: "Renders a <div> for one app.", props: [{ name: "connected", type: "boolean", default: "false", description: "Whether the app is connected. Exposed as data-connected." }, className], attributes: [{ name: "data-connected", type: "-", description: "Present while connected." }] },
      plain("Icon", "<span>"),
      plain("Content", "<span>"),
      plain("Title", "<span>"),
      plain("Description", "<span>"),
      plain("Status", "<span>"),
      plain("Actions", "<div>"),
    ],
  },
  "email-draft": {
    title: "Email Draft",
    subtitle: "An email the agent wrote, with its recipients, waiting for the person to send it.",
    anatomy: `<EmailDraft.Root>
  <EmailDraft.Header>New email</EmailDraft.Header>
  <EmailDraft.Subject />
  <EmailDraft.Fields>
    <EmailDraft.Field label="To">
      <EmailDraft.Recipient />
    </EmailDraft.Field>
  </EmailDraft.Fields>
  <EmailDraft.Body />
  <EmailDraft.Actions />
</EmailDraft.Root>`,
    parts: [
      plain("Root", "<article>"),
      { name: "Header", description: "Renders a <div> with a mail icon and a label.", props: [{ name: "icon", type: "ReactNode", description: "Replaces the mail icon." }, children, className] },
      plain("Subject", "<p>"),
      plain("Fields", "<dl>"),
      { name: "Field", description: "One labelled row, such as From or To.", props: [{ name: "label", type: "ReactNode", description: "The field name." }, children, className] },
      { name: "Recipient", description: "Renders a <span> chip with an initial and an address.", props: [{ name: "initial", type: "ReactNode", description: "Avatar content. Defaults to the first letter of the address." }, children, className] },
      plain("Body", "<div>"),
      { name: "Actions", description: "Renders a <div> for buttons such as Discard and Send.", props: [className] },
    ],
  },
  "files-changed": {
    title: "Files Changed",
    subtitle: "The files an agent edited, with line counts and buttons to review or undo.",
    anatomy: `<FilesChanged.Root>
  <FilesChanged.Header>
    <FilesChanged.Title />
    <FilesChanged.Additions />
    <FilesChanged.Deletions />
    <FilesChanged.Actions />
  </FilesChanged.Header>
  <FilesChanged.List>
    <FilesChanged.File path="…" additions={12} deletions={3} />
  </FilesChanged.List>
</FilesChanged.Root>`,
    parts: [
      plain("Root", "<div>"),
      plain("Header", "<div>"),
      plain("Title", "<span>"),
      { name: "Additions", description: "Renders a <span> with a + before the count.", props: [children, className] },
      { name: "Deletions", description: "Renders a <span> with a − before the count.", props: [children, className] },
      plain("Actions", "<div>"),
      plain("List", "<ul>"),
      {
        name: "File",
        description: "Renders an <li> with a file icon, the path with its directory muted, and line counts.",
        props: [
          { name: "path", type: "string", description: "Path of the file." },
          { name: "change", type: "'added' | 'modified' | 'deleted' | 'renamed'", default: "'modified'", description: "What happened to the file. Exposed as data-change." },
          { name: "additions", type: "number", description: "Lines added." },
          { name: "deletions", type: "number", description: "Lines removed." },
          { name: "icon", type: "ReactNode", description: "Replaces the file icon." },
          className,
        ],
      },
    ],
  },
  flight: {
    title: "Flight",
    subtitle: "A flight with its route, times, status and price.",
    anatomy: `<Flight.Root status="on-time">
  <Flight.Header>
    <Flight.Airline />
    <Flight.Number />
    <Flight.Status />
  </Flight.Header>
  <Flight.Route>
    <Flight.Endpoint time="08:15" code="SFO" />
    <Flight.Path duration="5h 20m" />
    <Flight.Endpoint time="16:35" code="JFK" />
  </Flight.Route>
  <Flight.Footer>
    <Flight.Detail />
    <Flight.Price />
  </Flight.Footer>
</Flight.Root>`,
    parts: [
      { name: "Root", description: "Renders an <article> element.", props: [{ name: "status", type: "'scheduled' | 'on-time' | 'delayed' | 'cancelled' | 'landed'", description: "Exposed as data-status." }, className] },
      plain("Header", "<div>"),
      plain("Airline", "<span>"),
      plain("Number", "<span>"),
      plain("Status", "<span>"),
      plain("Route", "<div>"),
      {
        name: "Endpoint",
        description: "Renders a <div> with the time, the airport code and the city.",
        props: [
          { name: "time", type: "ReactNode", description: "Departure or arrival time." },
          { name: "code", type: "ReactNode", description: "Airport code." },
          { name: "city", type: "ReactNode", description: "City name." },
          className,
        ],
      },
      { name: "Path", description: "Renders a <div> with the duration, a line with a plane, and the stops.", props: [{ name: "duration", type: "ReactNode", description: "Flight time." }, { name: "stops", type: "ReactNode", description: "Such as Nonstop or 1 stop." }, className] },
      plain("Footer", "<div>"),
      plain("Detail", "<span>"),
      plain("Price", "<span>"),
    ],
  },
  "image-gallery": {
    title: "Image Gallery",
    subtitle: "Images the agent found, in a grid, with a count of the rest.",
    anatomy: `<ImageGallery.Root>
  <ImageGallery.Item src="…" alt="…" source="unsplash.com" />
  <ImageGallery.Item src="…" alt="…" more={8} />
</ImageGallery.Root>
<ImageGallery.Caption />`,
    parts: [
      plain("Root", "<div>"),
      {
        name: "Item",
        description: "A Base UI button holding one image.",
        props: [
          { name: "src", type: "string", description: "Image address." },
          { name: "alt", type: "string", description: "Alternative text." },
          { name: "source", type: "ReactNode", description: "Where the image came from." },
          { name: "more", type: "number", description: "How many images are hidden behind this one. Exposed as data-more." },
          className,
        ],
      },
      plain("Caption", "<p>"),
    ],
  },
  "link-preview": {
    title: "Link Preview",
    subtitle: "A link unfurled into its cover image, site, title and description.",
    anatomy: `<LinkPreview.Root href="…">
  <LinkPreview.Media src="…" />
  <LinkPreview.Content>
    <LinkPreview.Site />
    <LinkPreview.Title />
    <LinkPreview.Description />
  </LinkPreview.Content>
</LinkPreview.Root>`,
    parts: [
      { name: "Root", description: "Renders an <a> that opens in a new tab.", props: [{ name: "href", type: "string", description: "The link." }, className] },
      { name: "Media", description: "Renders a <span> with the cover image.", props: [{ name: "src", type: "string", description: "Cover image." }, { name: "alt", type: "string", default: "''", description: "Alternative text." }, className] },
      plain("Content", "<span>"),
      { name: "Site", description: "Renders a <span> with the favicon and the domain.", props: [{ name: "icon", type: "ReactNode", description: "Favicon." }, children, className] },
      plain("Title", "<span>"),
      plain("Description", "<span>"),
    ],
  },
  place: {
    title: "Place",
    subtitle: "A place with a map, rating, hours and actions.",
    anatomy: `<Place.Root>
  <Place.Media src="…">
    <Place.Pin />
  </Place.Media>
  <Place.Content>
    <Place.Title />
    <Place.Rating value={4.6} />
    <Place.Meta />
    <Place.Address />
    <Place.Hours open />
  </Place.Content>
  <Place.Actions />
</Place.Root>`,
    parts: [
      plain("Root", "<article>"),
      { name: "Media", description: "Renders a <span> with the map image.", props: [{ name: "src", type: "string", description: "Map image." }, { name: "alt", type: "string", default: "''", description: "Alternative text." }, children, className] },
      plain("Pin", "<span>"),
      plain("Content", "<div>"),
      plain("Title", "<span>"),
      { name: "Rating", description: "Renders a <span> with the score, a star and the review count.", props: [{ name: "value", type: "number", description: "Score out of 5." }, { name: "count", type: "number", description: "Number of reviews." }, className] },
      plain("Meta", "<span>"),
      plain("Address", "<span>"),
      { name: "Hours", description: "Renders a <span> with the opening status.", props: [{ name: "open", type: "boolean", default: "true", description: "Whether it's open now. Exposed as data-open." }, children, className] },
      plain("Actions", "<div>"),
    ],
  },
  "product-card": {
    title: "Product Card",
    subtitle: "Products the agent found, with image, rating, price and seller, in a row that scrolls.",
    anatomy: `<ProductCard.List>
  <ProductCard.Root href="…">
    <ProductCard.Media src="…">
      <ProductCard.Badge />
    </ProductCard.Media>
    <ProductCard.Body>
      <ProductCard.Title />
      <ProductCard.Rating value={4.6} count={128} />
      <ProductCard.Price>
        <ProductCard.OriginalPrice />
      </ProductCard.Price>
      <ProductCard.Seller />
    </ProductCard.Body>
  </ProductCard.Root>
</ProductCard.List>`,
    parts: [
      { name: "List", description: "Renders a <div> that scrolls sideways when the cards don't fit.", props: [className] },
      { name: "Root", description: "Renders an <a> for one product.", props: [{ name: "href", type: "string", description: "The product page." }, className] },
      { name: "Media", description: "Renders a <span> with the product image.", props: [{ name: "src", type: "string", description: "Product image." }, { name: "alt", type: "string", default: "''", description: "Alternative text." }, children, className] },
      plain("Badge", "<span>"),
      plain("Body", "<span>"),
      plain("Title", "<span>"),
      { name: "Rating", description: "Renders a <span> with a star, the score and the review count.", props: [{ name: "value", type: "number", description: "Score out of 5." }, { name: "count", type: "number", description: "Number of reviews." }, className] },
      plain("Price", "<span>"),
      plain("OriginalPrice", "<s>"),
      { name: "Seller", description: "Renders a <span> with the seller's icon and name.", props: [{ name: "icon", type: "ReactNode", description: "Seller logo." }, children, className] },
    ],
  },
  question: {
    title: "Question",
    subtitle: "A question the agent asks before it goes on, with options and room for another answer.",
    anatomy: `<Question.Root>
  <Question.Header>
    <Question.Title />
    <Question.Step />
  </Question.Header>
  <Question.Description />
  <Question.Options>
    <Question.Option value="…" shortcut="A" />
  </Question.Options>
  <Question.Other />
  <Question.Footer>
    <Question.Progress value={0} total={2} />
    <Question.Actions />
  </Question.Footer>
</Question.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> with role group.", props: [className] },
      plain("Header", "<div>"),
      plain("Title", "<p>"),
      { name: "Step", description: "Renders a <span> for the position, such as 1 of 2.", props: [className] },
      plain("Description", "<p>"),
      { name: "Options", description: "A Base UI radio group.", props: [{ name: "value", type: "string", description: "Selected option." }, { name: "onValueChange", type: "(value: string) => void", description: "Called with the new option." }, className] },
      {
        name: "Option",
        description: "A label holding a Base UI radio, the option and its description.",
        props: [
          { name: "value", type: "string", description: "The option's value." },
          description,
          { name: "shortcut", type: "ReactNode", description: "A key that picks the option, shown as a key cap." },
          children,
          className,
        ],
        attributes: [{ name: "data-checked", type: "-", description: "Present on the radio while selected." }],
      },
      { name: "Other", description: "Renders a text <input> for an answer that isn't listed.", props: [className] },
      plain("Footer", "<div>"),
      {
        name: "Progress",
        description: "Renders a <span> of dots, one per step.",
        props: [
          { name: "value", type: "number", description: "Index of the current step." },
          { name: "total", type: "number", description: "Number of steps." },
          className,
        ],
        attributes: [{ name: "data-state", type: "'complete' | 'current' | 'upcoming'", description: "On each dot." }],
      },
      plain("Actions", "<div>"),
    ],
  },
  shipment: {
    title: "Shipment",
    subtitle: "An order on its way, with the store, arrival, item and tracking progress.",
    anatomy: `<Shipment.Root status="shipped">
  <Shipment.Header>
    <Shipment.Logo />
    <Shipment.Merchant>
      <Shipment.Name />
      <Shipment.Meta />
    </Shipment.Merchant>
  </Shipment.Header>
  <Shipment.Status />
  <Shipment.Arrival />
  <Shipment.Item />
  <Shipment.Progress steps={["Ordered", "Shipped", "Delivered"]} current={1} />
  <Shipment.Actions />
</Shipment.Root>`,
    parts: [
      { name: "Root", description: "Renders an <article> element.", props: [{ name: "status", type: "'ordered' | 'shipped' | 'out-for-delivery' | 'delivered' | 'delayed'", description: "Exposed as data-status." }, className] },
      plain("Header", "<div>"),
      plain("Logo", "<span>"),
      plain("Merchant", "<div>"),
      plain("Name", "<span>"),
      plain("Meta", "<span>"),
      plain("Status", "<span>"),
      plain("Arrival", "<span>"),
      plain("Item", "<span>"),
      {
        name: "Progress",
        description: "Renders a track with a fill and a list of steps.",
        props: [
          { name: "steps", type: "ReactNode[]", description: "Step labels in order." },
          { name: "current", type: "number", description: "Index of the current step. Sets --progress from 0 to 1." },
          className,
        ],
        attributes: [{ name: "data-state", type: "'complete' | 'current' | 'upcoming'", description: "On each step." }],
      },
      plain("Actions", "<div>"),
    ],
  },
  stock: {
    title: "Stock",
    subtitle: "A quote with its change, a chart, ranges and key figures.",
    anatomy: `<Stock.Root direction="up">
  <Stock.Header>
    <Stock.Symbol />
    <Stock.Name />
  </Stock.Header>
  <Stock.Quote>
    <Stock.Price />
    <Stock.Change />
  </Stock.Quote>
  <Stock.Chart points={[…]} />
  <Stock.Ranges />
  <Stock.Stats>
    <Stock.Stat label="Open" value="…" />
  </Stock.Stats>
</Stock.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [{ name: "direction", type: "'up' | 'down' | 'flat'", default: "'up'", description: "Which way the price moved. Exposed as data-direction." }, className] },
      plain("Header", "<div>"),
      plain("Symbol", "<span>"),
      plain("Name", "<span>"),
      plain("Quote", "<div>"),
      plain("Price", "<span>"),
      plain("Change", "<span>"),
      { name: "Chart", description: "Renders an <svg> with an area, a line and an optional baseline.", props: [{ name: "points", type: "number[]", description: "Prices, oldest first." }, { name: "baseline", type: "number", description: "A reference price, such as the previous close." }, className] },
      { name: "Ranges", description: "Renders a <div> for the range toggles.", props: [className] },
      plain("Stats", "<dl>"),
      { name: "Stat", description: "One figure.", props: [{ name: "label", type: "ReactNode", description: "Name of the figure." }, { name: "value", type: "ReactNode", description: "The figure." }, className] },
    ],
  },
  "voice-message": {
    title: "Voice Message",
    subtitle: "A recorded reply with a waveform, playback speed and time left.",
    anatomy: `<VoiceMessage.Root>
  <VoiceMessage.Play />
  <VoiceMessage.Waveform bars={[…]} progress={0.4} />
  <VoiceMessage.Speed />
  <VoiceMessage.Duration />
</VoiceMessage.Root>`,
    parts: [
      plain("Root", "<div>"),
      { name: "Play", description: "A Base UI button that shows play or pause.", props: [{ name: "playing", type: "boolean", default: "false", description: "Whether it's playing. Exposed as data-playing." }, className] },
      {
        name: "Waveform",
        description: "Renders a <div> of bars. Each bar's height is set as --bar-height, from 0 to 1.",
        props: [
          { name: "bars", type: "number[]", description: "Bar heights from 0 to 1." },
          { name: "progress", type: "number", default: "0", description: "How much has played, from 0 to 1. Played bars get data-played." },
          className,
        ],
      },
      { name: "Speed", description: "A Base UI button for the playback speed.", props: [children, className] },
      plain("Duration", "<span>"),
    ],
  },
  weather: {
    title: "Weather",
    subtitle: "Current conditions and a short forecast.",
    anatomy: `<Weather.Root condition="clear">
  <Weather.Header>
    <Weather.Location />
    <Weather.Summary />
  </Weather.Header>
  <Weather.Current>
    <Weather.Icon condition="clear" />
    <Weather.Temperature />
    <Weather.Details>
      <Weather.Detail />
    </Weather.Details>
  </Weather.Current>
  <Weather.Forecast>
    <Weather.Day label="Fri" condition="rain" high="16°" low="11°" />
  </Weather.Forecast>
</Weather.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [{ name: "condition", type: "'clear' | 'partly-cloudy' | 'cloudy' | 'rain' | 'storm' | 'snow'", description: "Current conditions. Exposed as data-condition." }, className] },
      plain("Header", "<div>"),
      plain("Location", "<span>"),
      plain("Summary", "<span>"),
      plain("Current", "<div>"),
      { name: "Icon", description: "Renders an <svg> for the conditions.", props: [{ name: "condition", type: "'clear' | 'partly-cloudy' | 'cloudy' | 'rain' | 'storm' | 'snow'", description: "Which icon. Exposed as data-condition." }, className] },
      plain("Temperature", "<span>"),
      plain("Details", "<div>"),
      plain("Detail", "<span>"),
      plain("Forecast", "<ol>"),
      {
        name: "Day",
        description: "Renders an <li> with the day, an icon, the high and the low.",
        props: [
          { name: "label", type: "ReactNode", description: "Day name." },
          { name: "condition", type: "string", description: "Conditions for the icon." },
          { name: "high", type: "ReactNode", description: "High temperature." },
          { name: "low", type: "ReactNode", description: "Low temperature." },
          className,
        ],
      },
    ],
  },
};
