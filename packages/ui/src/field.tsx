import { Field as SdkField, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field";
import type { ComponentProps } from "react";
import { Input } from "./input";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({
  className,
  validationMode: _validationMode,
  ...props
}: Omit<ComponentProps<typeof SdkField>, "className"> & { className?: string; validationMode?: string }) {
  return <SdkField className={join("ui-field", className)} {...props} />;
}

function Label({ className, ...props }: Omit<ComponentProps<typeof FieldLabel>, "className"> & { className?: string }) {
  return <FieldLabel className={join("ui-field-label", className)} {...props} />;
}

function Description({ className, ...props }: Omit<ComponentProps<typeof FieldDescription>, "className"> & { className?: string }) {
  return <FieldDescription className={join("ui-field-description", className)} {...props} />;
}

function Error({ className, ...props }: Omit<ComponentProps<typeof FieldError>, "className"> & { className?: string }) {
  return <FieldError className={join("ui-field-error", className)} {...props} />;
}

function Item({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-field-item", className)} {...props} />;
}

export const Field = {
  Root,
  Label,
  Control: Input,
  Description,
  Error,
  Item,
};
