import { FieldLegend, FieldSet } from "@ui-sdk/react/field";
import type { ComponentProps } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof FieldSet>, "className"> & { className?: string }) {
  return <FieldSet className={join("ui-fieldset", className)} {...props} />;
}

function Legend({ className, ...props }: Omit<ComponentProps<typeof FieldLegend>, "className"> & { className?: string }) {
  return <FieldLegend className={join("ui-fieldset-legend", className)} {...props} />;
}

export const Fieldset = { Root, Legend };
