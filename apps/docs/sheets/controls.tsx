import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  CheckboxGroup,
  Meter,
  Progress,
  RadioGroup,
  Separator,
  Slider,
  Switch,
  Tabs,
  Toggle,
  ToggleGroup,
  Toolbar,
} from "@replicas/ui";
import { PropGrid } from "@/components/prop-grid";
import { isSquare, plus } from "@/lib/samples";
import { active, controls, disabled, either, focused, hover, nest, normal, off, on, row, type Sheet } from "./states";

const photo = "https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80";
const star = (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
    <path d="M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.5z" />
  </svg>
);

const avatar: Sheet = ({ sizes, shapes }) => (
  <PropGrid title="Avatar" rows={sizes.length ? sizes : undefined} columns={shapes.length ? nest(shapes, either("image")) : either("image")}>
    {({ image, ...props }) => (
      <Avatar.Root {...props}>
        {image ? <Avatar.Image src={photo} alt="" /> : null}
        <Avatar.Fallback>LT</Avatar.Fallback>
      </Avatar.Root>
    )}
  </PropGrid>
);

const badge: Sheet = ({ variants, sizes, has }) => (
  <>
    <PropGrid title="Badge variants" rows={variants.length ? variants : undefined} columns={has("dot") ? either("dot") : undefined}>
      {(props) => <Badge {...props}>Label</Badge>}
    </PropGrid>
    {sizes.length > 0 && (
      <PropGrid title="Badge sizes" rows={sizes}>
        {(props) => <Badge {...props}>Label</Badge>}
      </PropGrid>
    )}
  </>
);

const text = { label: "text", props: { kind: "text" } };
const kinds = [text, { label: "icon + text", props: { kind: "both" } }, { label: "iconOnly: true", props: { kind: "icon" } }];

const button: Sheet = ({ variants, sizes }) => (
  <>
    <PropGrid
      title="Button variants"
      rows={variants.length ? variants : undefined}
      columns={[normal, hover, active, focused, { label: "loading", props: { loading: true } }, disabled]}
    >
      {(props) => (isSquare(props.variant) ? <Button {...props}>{plus}</Button> : <Button {...props}>Label</Button>)}
    </PropGrid>
    <PropGrid title="Button sizes" rows={sizes.length ? sizes : undefined} columns={kinds}>
      {({ kind, ...props }) => {
        // A size shaped for an icon alone has no text to show.
        if (isSquare(props.size) && kind !== "icon") return null;
        return (
          <Button variant={variants[0]?.props?.variant as string} {...props} iconOnly={kind === "icon"}>
            {kind !== "text" && plus}
            {kind !== "icon" && "Label"}
          </Button>
        );
      }}
    </PropGrid>
  </>
);

const checks = [
  off("checked", "defaultChecked"),
  on("checked", "defaultChecked"),
  { label: "indeterminate", props: { defaultChecked: "indeterminate" } },
];

const checkbox: Sheet = () => (
  <>
    <PropGrid title="Checkbox" rows={controls} columns={checks}>
      {(props) => <Checkbox {...props} />}
    </PropGrid>
    <PropGrid title="Checkbox with a label" rows={checks} columns={either("disabled")}>
      {(props) => (
        <label style={{ ...row, color: "var(--text-secondary)" }}>
          <Checkbox {...props} />
          Label
        </label>
      )}
    </PropGrid>
  </>
);

const names = ["Label one", "Label two", "Label three"];

const checkboxGroup: Sheet = () => (
  <PropGrid title="Checkbox group" rows={either("parent")} columns={either("disabled")}>
    {({ parent, ...props }) => (
      <CheckboxGroup {...props} defaultValue={[names[0]]} allValues={names}>
        {parent ? (
          <label style={row}>
            <Checkbox parent />
            Label
          </label>
        ) : null}
        {names.map((name) => (
          <label key={name} style={{ ...row, marginLeft: parent ? 22 : 0, color: "var(--text-secondary)" }}>
            <Checkbox value={name} />
            {name}
          </label>
        ))}
      </CheckboxGroup>
    )}
  </PropGrid>
);

const values = [0, 20, 40, 60, 80, 100].map((value) => ({ label: `value: ${value}`, props: { value } }));
const wide = { width: 200 };

const meter: Sheet = ({ variants, sizes }) => (
  <>
    <PropGrid title="Meter values" rows={values}>
      {({ value }) => (
        <Meter.Root value={value as number} aria-label="Label" style={wide}>
          <Meter.Track />
        </Meter.Root>
      )}
    </PropGrid>
    <PropGrid title="Meter variants" rows={[...variants, ...sizes].length ? [...variants, ...sizes] : undefined}>
      {(props) => (
        <Meter.Root {...props} value={50} style={wide}>
          <Meter.Label>Label</Meter.Label>
          <Meter.Value />
          <Meter.Track />
        </Meter.Root>
      )}
    </PropGrid>
  </>
);

const progress: Sheet = ({ variants, sizes }) => (
  <>
    <PropGrid
      title="Progress"
      rows={[
        { label: "indeterminate", props: { value: null } },
        { label: "progressing", props: { value: 50 } },
        { label: "complete", props: { value: 100 } },
      ]}
    >
      {({ value }) => (
        <Progress.Root value={value as number | null} style={wide}>
          <Progress.Label>Label</Progress.Label>
          <Progress.Value />
          <Progress.Track />
        </Progress.Root>
      )}
    </PropGrid>
    <PropGrid title="Progress values" rows={values}>
      {({ value }) => (
        <Progress.Root value={value as number} aria-label="Label" style={wide}>
          <Progress.Track />
        </Progress.Root>
      )}
    </PropGrid>
    {variants.length + sizes.length > 0 && (
      <PropGrid title="Progress variants" rows={[...variants, ...sizes]}>
        {(props) => (
          <Progress.Root {...props} value={50} aria-label="Label" style={wide}>
            <Progress.Track />
          </Progress.Root>
        )}
      </PropGrid>
    )}
  </>
);

const radioGroup: Sheet = () => (
  <>
    <PropGrid title="Radio" rows={controls} columns={either("checked")}>
      {({ checked, ...props }) => (
        <RadioGroup.Root defaultValue={checked ? "a" : undefined} aria-label="Label">
          <RadioGroup.Item value="a" {...props} />
        </RadioGroup.Root>
      )}
    </PropGrid>
    <PropGrid title="Radio group" columns={either("disabled")}>
      {(props) => (
        <RadioGroup.Root {...props} defaultValue={names[0]} aria-label="Label">
          {names.map((name) => (
            <label key={name} style={{ ...row, color: "var(--text-secondary)" }}>
              <RadioGroup.Item value={name} />
              {name}
            </label>
          ))}
        </RadioGroup.Root>
      )}
    </PropGrid>
  </>
);

const separator: Sheet = () => (
  <PropGrid title="Separator" columns={["horizontal", "vertical"].map((value) => ({ label: value, props: { orientation: value } }))}>
    {({ orientation }) =>
      orientation === "vertical" ? (
        <div style={{ display: "flex", height: 48 }}>
          <Separator orientation="vertical" />
        </div>
      ) : (
        <div style={wide}>
          <Separator />
        </div>
      )
    }
  </PropGrid>
);

const slider: Sheet = () => (
  <PropGrid title="Slider" rows={controls} columns={either("range")}>
    {({ range, disabled, ...props }) => (
      <Slider.Root disabled={Boolean(disabled)} defaultValue={range ? [25, 75] : 25} style={wide}>
        <Slider.Label>Label</Slider.Label>
        <Slider.Value />
        <Slider.Control {...props}>
          <Slider.Thumb {...props} index={0} aria-label="Label" />
          {range ? <Slider.Thumb index={1} aria-label="Label" /> : null}
        </Slider.Control>
      </Slider.Root>
    )}
  </PropGrid>
);

const toggled: Sheet = ({ sizes }) => (
  <>
    <PropGrid title="Switch" rows={[normal, hover, active, focused, disabled]} columns={either("checked", "defaultChecked")}>
      {(props) => <Switch {...props} aria-label="Label" />}
    </PropGrid>
    {sizes.length > 0 && (
      <PropGrid title="Switch sizes" rows={sizes} columns={either("checked", "defaultChecked")}>
        {(props) => <Switch {...props} aria-label="Label" />}
      </PropGrid>
    )}
  </>
);

const tabs: Sheet = ({ variants, sizes }) => (
  <>
    <PropGrid title="Tabs" rows={[...variants, ...sizes].length ? [...variants, ...sizes] : undefined}>
      {(props) => (
        <Tabs.Root defaultValue="one">
          <Tabs.List {...props}>
            <Tabs.Tab value="one">Tab one</Tabs.Tab>
            <Tabs.Tab value="two">Tab two</Tabs.Tab>
            <Tabs.Tab value="three">Tab three</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      )}
    </PropGrid>
    <PropGrid title="Tab" rows={either("active")} columns={controls}>
      {({ active: selected, ...props }) => {
        if (selected && props.disabled) return null;
        return (
          <Tabs.Root value={selected ? "one" : "none"}>
            <Tabs.List {...variants[0]?.props}>
              <Tabs.Tab value="one" {...props}>
                Tab
              </Tabs.Tab>
            </Tabs.List>
          </Tabs.Root>
        );
      }}
    </PropGrid>
  </>
);

const pressed = either("pressed", "defaultPressed");

const toggle: Sheet = ({ variants, sizes, has }) => (
  <>
    <PropGrid title="Toggle" rows={controls} columns={has("iconOnly") ? nest(either("iconOnly"), pressed) : pressed}>
      {(props) => (
        <Toggle {...props} aria-label="Label">
          {props.iconOnly ? star : "Label"}
        </Toggle>
      )}
    </PropGrid>
    {variants.length + sizes.length > 0 && (
      <PropGrid title="Toggle variants" rows={[...variants, ...sizes]} columns={pressed}>
        {(props) => <Toggle {...props}>Label</Toggle>}
      </PropGrid>
    )}
  </>
);

const toggleGroup: Sheet = ({ variants, sizes }) => (
  <>
    <PropGrid title="Toggle group" rows={[2, 3, 4].map((count) => ({ label: `# ${count}`, props: { count } }))} columns={either("disabled")}>
      {({ count, ...props }) => (
        <ToggleGroup {...props} defaultValue={["1"]} aria-label="Label">
          {["1", "2", "3", "4"].slice(0, count as number).map((value) => (
            <Toggle key={value} value={value}>
              Label
            </Toggle>
          ))}
        </ToggleGroup>
      )}
    </PropGrid>
    {variants.length + sizes.length > 0 && (
      <PropGrid title="Toggle group variants" rows={[...variants, ...sizes]}>
        {(props) => (
          <ToggleGroup {...props} defaultValue={["1"]} aria-label="Label">
            <Toggle value="1">Label</Toggle>
            <Toggle value="2">Label</Toggle>
          </ToggleGroup>
        )}
      </PropGrid>
    )}
  </>
);

const toolbar: Sheet = () => (
  <>
    <PropGrid title="Toolbar" rows={either("disabled")}>
      {(props) => (
        <Toolbar.Root aria-label="Label">
          <Toolbar.Group aria-label="Label">
            <Toolbar.Button {...props}>Label</Toolbar.Button>
            <Toolbar.Button {...props}>Label</Toolbar.Button>
          </Toolbar.Group>
          <Toolbar.Separator />
          <Toolbar.Button {...props}>Label</Toolbar.Button>
        </Toolbar.Root>
      )}
    </PropGrid>
    <PropGrid title="Toolbar button" rows={controls}>
      {(props) => (
        <Toolbar.Root aria-label="Label">
          <Toolbar.Button {...props}>Label</Toolbar.Button>
        </Toolbar.Root>
      )}
    </PropGrid>
  </>
);

export const controlSheets: Record<string, Sheet> = {
  avatar,
  badge,
  button,
  checkbox,
  "checkbox-group": checkboxGroup,
  meter,
  progress,
  "radio-group": radioGroup,
  separator,
  slider,
  switch: toggled,
  tabs,
  toggle,
  "toggle-group": toggleGroup,
  toolbar,
};
