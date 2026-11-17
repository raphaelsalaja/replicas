import { NumberField as BaseNumberField } from "@base-ui/react/number-field";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseNumberField.Root.Props, "className"> & { className?: string }) {
  return <BaseNumberField.Root className={join("ui-number-field", className)} {...props} />;
}

function ScrubArea({ className, ...props }: Omit<BaseNumberField.ScrubArea.Props, "className"> & { className?: string }) {
  return <BaseNumberField.ScrubArea className={join("ui-number-field-scrubArea", className)} {...props} />;
}

function Group({ className, ...props }: Omit<BaseNumberField.Group.Props, "className"> & { className?: string }) {
  return <BaseNumberField.Group className={join("ui-number-field-group", className)} {...props} />;
}

function Input({ className, ...props }: Omit<BaseNumberField.Input.Props, "className"> & { className?: string }) {
  return <BaseNumberField.Input className={join("ui-number-field-input", className)} {...props} />;
}

function Decrement({
  className,
  children,
  ...props
}: Omit<BaseNumberField.Decrement.Props, "className"> & { className?: string }) {
  return (
    <BaseNumberField.Decrement className={join("ui-number-field-stepper", className)} {...props}>
      {children ?? (
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
          <path d="M2.5 6h7" />
        </svg>
      )}
    </BaseNumberField.Decrement>
  );
}

function Increment({
  className,
  children,
  ...props
}: Omit<BaseNumberField.Increment.Props, "className"> & { className?: string }) {
  return (
    <BaseNumberField.Increment className={join("ui-number-field-stepper", className)} {...props}>
      {children ?? (
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
          <path d="M2.5 6h7M6 2.5v7" />
        </svg>
      )}
    </BaseNumberField.Increment>
  );
}

export const NumberField = {
  Root,
  ScrubArea,
  Group,
  Input,
  Decrement,
  Increment,
};
