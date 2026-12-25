import { Accordion, Button, Collapsible, Field, Fieldset, Form, Input, NumberField, OtpField, PasswordField, ScrollArea } from "@replicas/ui";
import { PropGrid } from "@/components/prop-grid";
import { controls, disabled, either, focused, inputs, invalid, normal, type Sheet } from "./states";

const lorem = "Show and hide a panel, keep what is in it, and animate its height as it opens.";
const field = { width: 220 };
const filled = either("filled");
const placeholder = "Placeholder";

const accordion: Sheet = () => (
  <>
    <PropGrid title="Accordion" columns={[1, 3].map((count) => ({ label: `# ${count}`, props: { count } }))}>
      {({ count }) => (
        <Accordion.Root defaultValue={["0"]} style={{ width: 260 }}>
          {Array.from({ length: count as number }, (_, index) => (
            <Accordion.Item key={index} value={String(index)}>
              <Accordion.Header>
                <Accordion.Trigger>Header</Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel>{lorem}</Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      )}
    </PropGrid>
    <PropGrid title="Accordion trigger" rows={controls} columns={either("open")}>
      {({ open, ...props }) =>
        open && props.disabled ? null : (
          <Accordion.Root defaultValue={open ? ["0"] : []} style={{ width: 180 }}>
            <Accordion.Item value="0" disabled={Boolean(props.disabled)}>
              <Accordion.Header>
                <Accordion.Trigger {...props}>Header</Accordion.Trigger>
              </Accordion.Header>
            </Accordion.Item>
          </Accordion.Root>
        )
      }
    </PropGrid>
  </>
);

const collapsible: Sheet = () => (
  <>
    <PropGrid title="Collapsible" columns={either("open", "defaultOpen")}>
      {(props) => (
        <Collapsible.Root {...props} style={field}>
          <Collapsible.Trigger>Label</Collapsible.Trigger>
          <Collapsible.Panel>{lorem}</Collapsible.Panel>
        </Collapsible.Root>
      )}
    </PropGrid>
    <PropGrid title="Collapsible trigger" rows={controls} columns={either("open", "defaultOpen")}>
      {({ defaultOpen, disabled: off, ...props }) =>
        defaultOpen && off ? null : (
          <Collapsible.Root defaultOpen={Boolean(defaultOpen)} disabled={Boolean(off)}>
            <Collapsible.Trigger {...props}>Label</Collapsible.Trigger>
          </Collapsible.Root>
        )
      }
    </PropGrid>
  </>
);

const input: Sheet = ({ variants, sizes }) => (
  <>
    <PropGrid title="Input" rows={inputs} columns={filled}>
      {({ filled: full, ...props }) => (
        <Input {...props} placeholder={placeholder} defaultValue={full ? "Value" : ""} aria-label="Label" style={field} />
      )}
    </PropGrid>
    {variants.length + sizes.length > 0 && (
      <PropGrid title="Input variants" rows={[...variants, ...sizes]} columns={filled}>
        {({ filled: full, ...props }) => (
          <Input {...props} placeholder={placeholder} defaultValue={full ? "Value" : ""} aria-label="Label" style={field} />
        )}
      </PropGrid>
    )}
  </>
);

const fields: Sheet = () => (
  <PropGrid title="Field" rows={[normal, focused, invalid, disabled]} columns={filled}>
    {({ filled: full, ...props }) => {
      const wrong = Boolean(props["aria-invalid"]);
      return (
        <Field.Root invalid={wrong || undefined} disabled={Boolean(props.disabled)} style={field}>
          <Field.Label>Label</Field.Label>
          <Field.Control data-force={props["data-force"]} placeholder={placeholder} defaultValue={full ? "Value" : ""} />
          {wrong ? <Field.Error match>Please fill out this field</Field.Error> : <Field.Description>Description</Field.Description>}
        </Field.Root>
      );
    }}
  </PropGrid>
);

const fieldset: Sheet = () => (
  <PropGrid title="Fieldset" columns={either("disabled")}>
    {(props) => (
      <Fieldset.Root {...props} style={field}>
        <Fieldset.Legend>Legend</Fieldset.Legend>
        {["Label one", "Label two"].map((label) => (
          <Field.Root key={label} {...props}>
            <Field.Label>{label}</Field.Label>
            <Field.Control placeholder={placeholder} />
          </Field.Root>
        ))}
      </Fieldset.Root>
    )}
  </PropGrid>
);

const form: Sheet = () => (
  <PropGrid title="Form" columns={either("errors")}>
    {({ errors }) => (
      <Form style={field}>
        {["Label one", "Label two"].map((label) => (
          <Field.Root key={label} invalid={errors ? true : undefined}>
            <Field.Label>{label}</Field.Label>
            <Field.Control placeholder={placeholder} />
            {errors ? <Field.Error match>Please fill out this field</Field.Error> : null}
          </Field.Root>
        ))}
        <Button type="submit" variant="primary">
          Submit
        </Button>
      </Form>
    )}
  </PropGrid>
);

const numberField: Sheet = () => (
  <PropGrid title="Number field" rows={inputs} columns={filled}>
    {({ filled: full, disabled: off, ...props }) => (
      <NumberField.Root defaultValue={full ? 100 : undefined} disabled={Boolean(off)}>
        <NumberField.Group data-force={props["data-force"]}>
          <NumberField.Decrement />
          <NumberField.Input {...props} placeholder="0" aria-label="Label" />
          <NumberField.Increment />
        </NumberField.Group>
      </NumberField.Root>
    )}
  </PropGrid>
);

const otpField: Sheet = () => (
  <PropGrid title="OTP field" rows={[normal, focused, invalid, disabled]} columns={filled}>
    {({ filled: full, disabled: off, "data-force": force, ...props }) => (
      <OtpField.Root length={4} defaultValue={full ? "2849" : ""} disabled={Boolean(off)} data-force={force} {...props} aria-label="Label">
        {[0, 1, 2, 3].map((index) => (
          <OtpField.Input key={index} {...(force && index === (full ? 3 : 0) ? { "data-active": "" } : {})} />
        ))}
      </OtpField.Root>
    )}
  </PropGrid>
);

const passwordField: Sheet = () => (
  <PropGrid title="Password field" rows={inputs} columns={either("visible", "defaultVisible")}>
    {({ defaultVisible, disabled: off, ...props }) => (
      <PasswordField.Root defaultValue="correct horse" defaultVisible={Boolean(defaultVisible)} disabled={Boolean(off)} style={field}>
        <PasswordField.Input {...props} aria-label="Label" />
        <PasswordField.Toggle data-force={props["data-force"] === "hover" ? "hover" : undefined} />
      </PasswordField.Root>
    )}
  </PropGrid>
);

const scrollArea: Sheet = () => (
  <PropGrid title="Scroll area" columns={["vertical", "horizontal"].map((value) => ({ label: value, props: { orientation: value } }))}>
    {({ orientation }) => {
      const down = orientation === "vertical";
      return (
        <ScrollArea.Root style={{ width: 200, height: down ? 140 : "auto" }}>
          <ScrollArea.Viewport>
            <ScrollArea.Content style={{ minWidth: 0, width: down ? "auto" : "max-content", padding: 12 }}>
              {down ? Array.from({ length: 10 }, (_, index) => <div key={index}>Row {index + 1}</div>) : lorem}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation={orientation as "vertical" | "horizontal"} data-hovering="" />
        </ScrollArea.Root>
      );
    }}
  </PropGrid>
);

export const fieldSheets: Record<string, Sheet> = {
  accordion,
  collapsible,
  field: fields,
  fieldset,
  form,
  input,
  "number-field": numberField,
  "otp-field": otpField,
  "password-field": passwordField,
  "scroll-area": scrollArea,
};
