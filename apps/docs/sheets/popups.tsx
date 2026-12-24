import {
  AlertDialog,
  Autocomplete,
  Button,
  Combobox,
  ContextMenu,
  Dialog,
  Drawer,
  Menu,
  Menubar,
  NavigationMenu,
  Popover,
  PreviewCard,
  Select,
  Tooltip,
} from "@replicas/ui";
import type { ReactNode } from "react";
import { type Item, PropGrid, type Props } from "@/components/prop-grid";
import { Stage, still } from "@/components/still";
import { below, controls, disabled, either, focused, highlighted, hover, inputs, normal, options, type Sheet } from "./states";

const values = ["Value one", "Value two", "Value three"];
const open: Item = { label: "open", props: { open: true } };
const opened = either("open");
const popup = (title: string, content: ReactNode, code = content) => (
  <PropGrid title={title} code={() => code}>
    {() => content}
  </PropGrid>
);

const autocompleteList = (
  <Autocomplete.Popup {...still}>
    <Autocomplete.List>
      {values.map((value) => (
        <Autocomplete.Item key={value} value={value}>
          {value}
        </Autocomplete.Item>
      ))}
    </Autocomplete.List>
  </Autocomplete.Popup>
);

const autocomplete: Sheet = () => (
  <>
    <PropGrid title="Autocomplete" rows={opened} columns={either("filled")}>
      {({ open: shown, filled }) => (
        <Autocomplete.Root open={Boolean(shown)} defaultValue={filled ? "Value" : ""}>
          <div style={below} className="still-anchor">
            <Autocomplete.Input placeholder="Placeholder" aria-label="Label" {...(shown ? focused.props : {})} />
            {shown ? autocompleteList : null}
          </div>
        </Autocomplete.Root>
      )}
    </PropGrid>
    <PropGrid title="Autocomplete input" rows={controls}>
      {({ disabled: off, ...props }) => (
        <Autocomplete.Root disabled={Boolean(off)}>
          <Autocomplete.Input placeholder="Placeholder" aria-label="Label" {...props} />
        </Autocomplete.Root>
      )}
    </PropGrid>
    <PropGrid title="Autocomplete item" rows={options}>
      {(props) => (
        <Autocomplete.Root open>
          <Autocomplete.Popup {...still}>
            <Autocomplete.List>
              <Autocomplete.Item value="Value" {...props}>
                Value
              </Autocomplete.Item>
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Root>
      )}
    </PropGrid>
  </>
);

const combobox: Sheet = () => (
  <>
    <PropGrid title="Combobox trigger" rows={[...controls.slice(0, 3), open, disabled]} columns={either("filled")}>
      {({ open: shown, filled, disabled: off, ...props }) => (
        <Combobox.Root open={Boolean(shown)} disabled={Boolean(off)} defaultValue={filled ? "Value" : undefined}>
          <Combobox.Trigger aria-label="Label" {...props}>
            <Combobox.Value>{filled ? undefined : "Placeholder"}</Combobox.Value>
          </Combobox.Trigger>
        </Combobox.Root>
      )}
    </PropGrid>
    <PropGrid title="Combobox popup" columns={[{ label: "results" }, { label: "empty", props: { empty: true } }]}>
      {({ empty }) => (
        <Combobox.Root open defaultValue={values[0]}>
          <Combobox.Popup {...still} aria-label="Label">
            <Combobox.Input placeholder="Search" aria-label="Search" autoFocus={false} />
            {empty ? (
              <div className="ui-combobox-empty">No results</div>
            ) : (
              <Combobox.List>
                {values.map((value) => (
                  <Combobox.Item key={value} value={value}>
                    {value}
                  </Combobox.Item>
                ))}
              </Combobox.List>
            )}
          </Combobox.Popup>
        </Combobox.Root>
      )}
    </PropGrid>
    <PropGrid title="Combobox item" rows={options} columns={either("selected")}>
      {({ selected, ...props }) => (
        <Combobox.Root open defaultValue={selected ? "Value" : undefined}>
          <Combobox.Popup {...still} aria-label="Label">
            <Combobox.List>
              <Combobox.Item value="Value" {...props}>
                Value
              </Combobox.Item>
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Root>
      )}
    </PropGrid>
  </>
);

const picker = (props: Props, content?: ReactNode) => {
  const { open: shown, filled = true, disabled: off, ...rest } = props;
  return (
    <Select.Root open={Boolean(shown)} disabled={Boolean(off)} defaultValue={filled ? values[0] : undefined}>
      <div style={below} className="still-anchor">
        <Select.Trigger aria-label="Label" {...rest}>
          <Select.Value placeholder="Placeholder" />
        </Select.Trigger>
        {content}
      </div>
    </Select.Root>
  );
};

const select: Sheet = ({ variants, sizes }) => (
  <>
    <PropGrid title="Select" rows={[...inputs.slice(0, 3), open, ...inputs.slice(3)]} columns={either("filled")}>
      {(props) => picker(props)}
    </PropGrid>
    <PropGrid title="Select popup">
      {() =>
        picker(
          { open: true },
          <Select.Popup {...still}>
            {values.map((value) => (
              <Select.Item key={value} value={value}>
                {value}
              </Select.Item>
            ))}
          </Select.Popup>,
        )
      }
    </PropGrid>
    <PropGrid title="Select item" rows={options} columns={either("selected")}>
      {({ selected, ...props }) => (
        <Select.Root open defaultValue={selected ? "Value" : undefined}>
          <Select.Popup {...still} aria-label="Label">
            <Select.Item value="Value" {...props}>
              Value
            </Select.Item>
          </Select.Popup>
        </Select.Root>
      )}
    </PropGrid>
    {variants.length + sizes.length > 0 && (
      <PropGrid title="Select variants" rows={[...variants, ...sizes]}>
        {(props) => picker(props)}
      </PropGrid>
    )}
  </>
);

const keys = (
  <>
    <Menu.Shortcut>⌘</Menu.Shortcut>
    <Menu.Shortcut>K</Menu.Shortcut>
  </>
);

const menuItems = (
  <>
    <Menu.Item shortcut={keys}>Value</Menu.Item>
    <Menu.Item {...highlighted.props}>Value</Menu.Item>
    <Menu.Separator />
    <Menu.Item>Value</Menu.Item>
    <Menu.Item disabled>Value</Menu.Item>
  </>
);

const menuItem = (
  <PropGrid title="Menu item" rows={options} columns={either("shortcut")}>
    {({ shortcut, ...props }) => (
      <Menu.Root open>
        <Menu.Popup {...still}>
          <Menu.Item shortcut={shortcut ? keys : undefined} {...props}>
            Value
          </Menu.Item>
        </Menu.Popup>
      </Menu.Root>
    )}
  </PropGrid>
);

const menu: Sheet = () => (
  <>
    <PropGrid title="Menu" columns={opened}>
      {({ open: shown }) => (
        <Menu.Root open={Boolean(shown)}>
          <div style={below} className="still-anchor">
            <Menu.Trigger render={<Button>Label</Button>} />
            {shown ? <Menu.Popup {...still}>{menuItems}</Menu.Popup> : null}
          </div>
        </Menu.Root>
      )}
    </PropGrid>
    {menuItem}
  </>
);

const contextMenu: Sheet = () => (
  <>
    {popup(
      "Context menu",
      <ContextMenu.Root open>
        <ContextMenu.Popup {...still}>{menuItems}</ContextMenu.Popup>
      </ContextMenu.Root>,
    )}
    {menuItem}
  </>
);

const menubar: Sheet = () => (
  <>
    <PropGrid title="Menubar trigger" rows={[normal, hover, focused, open, disabled]}>
      {({ open: shown, ...props }) => (
        <Menubar.Root>
          <Menubar.Menu open={Boolean(shown)}>
            <Menubar.Trigger {...props}>Menu</Menubar.Trigger>
          </Menubar.Menu>
        </Menubar.Root>
      )}
    </PropGrid>
    <PropGrid
      title="Menubar"
      code={() => (
        <Menubar.Root>
          {values.map((value) => (
            <Menubar.Menu key={value}>
              <Menubar.Trigger>Menu</Menubar.Trigger>
              <Menubar.Popup>{menuItems}</Menubar.Popup>
            </Menubar.Menu>
          ))}
        </Menubar.Root>
      )}
    >
      {() => (
        <div style={below} className="still-anchor">
          <Menubar.Root>
            {values.map((value, index) => (
              <Menubar.Menu key={value} open={index === 0}>
                <Menubar.Trigger>Menu</Menubar.Trigger>
              </Menubar.Menu>
            ))}
          </Menubar.Root>
          <Menu.Root open>
            <Menu.Popup {...still}>{menuItems}</Menu.Popup>
          </Menu.Root>
        </div>
      )}
    </PropGrid>
  </>
);

const links = values.map((value) => (
  <NavigationMenu.Link key={value} href="#" description="Description">
    {value}
  </NavigationMenu.Link>
));

const navigationMenu: Sheet = () => (
  <>
    <PropGrid title="Navigation menu trigger" columns={[normal, hover, focused, open, disabled]}>
      {({ open: shown, ...props }) => (
        <NavigationMenu.Root defaultValue={shown ? "a" : ""}>
          <NavigationMenu.List>
            <NavigationMenu.Item value="a">
              <NavigationMenu.Trigger {...props}>Label</NavigationMenu.Trigger>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu.Root>
      )}
    </PropGrid>
    <PropGrid title="Navigation menu link" columns={[normal, hover, focused]}>
      {(props) => (
        <NavigationMenu.Root>
          <NavigationMenu.Link href="#" description="Description" {...props}>
            Label
          </NavigationMenu.Link>
        </NavigationMenu.Root>
      )}
    </PropGrid>
    {popup(
      "Navigation menu",
      <NavigationMenu.Root>
        <div className="ui-navigation-menu-positioner ui-navigation-menu-popup" data-open="" data-side="bottom" data-still="">
          <div className="ui-navigation-menu-content" data-open="">
            {links}
          </div>
        </div>
      </NavigationMenu.Root>,
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger>Label</NavigationMenu.Trigger>
            <NavigationMenu.Content>{links}</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Popup />
      </NavigationMenu.Root>,
    )}
  </>
);

const heading = { display: "flex", flexDirection: "column", gap: 8, padding: "18px 18.5px 12px" } as const;
const footer = { display: "flex", justifyContent: "flex-end", gap: 8, padding: 12 } as const;

const dialogPopup = (props: Props) => (
  <Dialog.Root open>
    <Dialog.Popup {...still} {...props}>
      <div style={heading}>
        <Dialog.Title>Title</Dialog.Title>
        <Dialog.Description style={{ margin: 0 }}>Description</Dialog.Description>
      </div>
      <div style={footer}>
        <Button>Cancel</Button>
        <Button variant="primary">Action</Button>
      </div>
    </Dialog.Popup>
  </Dialog.Root>
);

const dialog: Sheet = ({ sizes }) => (
  <>
    <Stage title="Dialog">{dialogPopup({})}</Stage>
    {sizes.length > 0 && (
      <PropGrid title="Dialog sizes" rows={sizes}>
        {(props) => <div className="still-alone">{dialogPopup(props)}</div>}
      </PropGrid>
    )}
  </>
);

const alertDialog: Sheet = () => (
  <Stage title="Alert dialog">
    <AlertDialog.Root open>
      <AlertDialog.Popup {...still}>
        <div style={heading}>
          <AlertDialog.Title>Title</AlertDialog.Title>
          <AlertDialog.Description>Description</AlertDialog.Description>
        </div>
        <div style={footer}>
          <Button>Cancel</Button>
          <Button variant="primary">Action</Button>
        </div>
      </AlertDialog.Popup>
    </AlertDialog.Root>
  </Stage>
);

const drawer: Sheet = () => (
  <Stage title="Drawer">
    <Drawer.Root open>
      <Drawer.Popup {...still}>
        <Drawer.Content style={{ ...heading, padding: 18 }}>
          <Drawer.Title>Title</Drawer.Title>
          <Drawer.Description style={{ margin: 0 }}>Description</Drawer.Description>
          <div style={{ ...footer, padding: "12px 0 0" }}>
            <Button>Close</Button>
          </div>
        </Drawer.Content>
      </Drawer.Popup>
    </Drawer.Root>
  </Stage>
);

const popover: Sheet = () => (
  <PropGrid title="Popover" columns={opened}>
    {({ open: shown }) => (
      <Popover.Root open={Boolean(shown)}>
        <div style={below} className="still-anchor">
          <Popover.Trigger render={<Button>Label</Button>} />
          {shown ? (
            <Popover.Popup {...still}>
              <Popover.Title>Title</Popover.Title>
              <Popover.Description>Description</Popover.Description>
            </Popover.Popup>
          ) : null}
        </div>
      </Popover.Root>
    )}
  </PropGrid>
);

const previewCard: Sheet = () => (
  <>
    <PropGrid title="Preview card trigger" rows={[normal, hover, focused, open]}>
      {({ open: shown, ...props }) => (
        <PreviewCard.Root open={Boolean(shown)}>
          <PreviewCard.Trigger href="#" {...props}>
            Trigger
          </PreviewCard.Trigger>
        </PreviewCard.Root>
      )}
    </PropGrid>
    {popup(
      "Preview card",
      <PreviewCard.Root open>
        <PreviewCard.Popup {...still}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontWeight: "var(--font-weight-medium)", color: "var(--surface-text-strong)" }}>Title</span>
            <span style={{ fontSize: "var(--font-size-mini)", color: "var(--surface-text-muted)" }}>Description</span>
          </div>
        </PreviewCard.Popup>
      </PreviewCard.Root>,
    )}
  </>
);

// These two only exist once they open, so their markup is written out here as packages/ui draws it.
const tooltip: Sheet = () => (
  <PropGrid
    title="Tooltip"
    rows={["top", "right", "bottom", "left"].map((side) => ({ label: side, props: { side } }))}
    columns={either("shortcut")}
    code={({ side, shortcut }) => (
      <Tooltip content="Label" side={side as "top"} shortcut={shortcut ? "K" : undefined}>
        <Button>Label</Button>
      </Tooltip>
    )}
  >
    {({ side, shortcut }) => (
      <div className="ui-tooltip-popup" data-side={side as string} data-align="center" data-open="" data-still="">
        <span className="ui-tooltip-label">Label</span>
        {shortcut ? <kbd className="ui-tooltip-key">K</kbd> : null}
      </div>
    )}
  </PropGrid>
);

const toast: Sheet = () => (
  <PropGrid
    title="Toast"
    rows={either("description")}
    columns={either("action")}
    code={({ description, action }) =>
      [
        "// Inside Toast.Provider",
        "const toasts = Toast.useToastManager();",
        "",
        "toasts.add({",
        '  title: "Title",',
        description && '  description: "Description",',
        action && '  actionProps: { children: "Action" },',
        "});",
      ]
        .filter((line) => typeof line === "string")
        .join("\n")
    }
  >
    {({ description, action }) => (
      <div className="ui-toast-viewport" data-side="bottom" data-align="end" data-still="">
        <div className="ui-toast" data-type="default" data-front="" data-still="">
          <div className="ui-toast-content">
            <div className="ui-toast-text">
              <div className="ui-toast-title">Title</div>
              {description ? <div className="ui-toast-description">Description</div> : null}
            </div>
            {action ? (
              <button type="button" className="ui-toast-action">
                Action
              </button>
            ) : null}
            <button type="button" className="ui-toast-close" aria-label="Dismiss">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    )}
  </PropGrid>
);

export const popupSheets: Record<string, Sheet> = {
  "alert-dialog": alertDialog,
  autocomplete,
  combobox,
  "context-menu": contextMenu,
  dialog,
  drawer,
  menu,
  menubar,
  "navigation-menu": navigationMenu,
  popover,
  "preview-card": previewCard,
  select,
  toast,
  tooltip,
};
