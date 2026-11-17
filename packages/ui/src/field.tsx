import { Field as BaseField } from "@base-ui/react/field";
import { Input } from "./input";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseField.Root.Props, "className"> & { className?: string }) {
  return <BaseField.Root className={join("ui-field", className)} {...props} />;
}

function Label({ className, ...props }: Omit<BaseField.Label.Props, "className"> & { className?: string }) {
  return <BaseField.Label className={join("ui-field-label", className)} {...props} />;
}

function Description({ className, ...props }: Omit<BaseField.Description.Props, "className"> & { className?: string }) {
  return <BaseField.Description className={join("ui-field-description", className)} {...props} />;
}

function FieldError({ className, ...props }: Omit<BaseField.Error.Props, "className"> & { className?: string }) {
  return <BaseField.Error className={join("ui-field-error", className)} {...props} />;
}

function Item({ className, ...props }: Omit<BaseField.Item.Props, "className"> & { className?: string }) {
  return <BaseField.Item className={join("ui-field-item", className)} {...props} />;
}

export const Field = {
  Root,
  Label,
  Control: Input,
  Description,
  Error: FieldError,
  Item,
  Validity: BaseField.Validity,
};
