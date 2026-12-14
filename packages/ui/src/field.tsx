"use client";

import { Field as SdkField, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { type ComponentProps, createContext, type FocusEvent, type InputEvent, type ReactNode, use, useState } from "react";
import { Input } from "./input";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type RootProps = Omit<ComponentProps<typeof SdkField>, "className"> & {
  className?: string;
  /** "onBlur" shows the control's native validation once it loses focus, then keeps it current as the value changes. ui-sdk otherwise waits for a submit. */
  validationMode?: "onSubmit" | "onBlur";
};

const validityOf = (target: EventTarget) => (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement ? target.validity : undefined);

// The native validity flags (valueMissing, typeMismatch…) seen on the last blur, while they show.
const BlurValidityContext = createContext<Partial<Record<keyof ValidityState, boolean>> | null>(null);

function Root({ className, validationMode, invalid, onBlur, onInput, children, ...props }: RootProps) {
  const [shown, setShown] = useState<Partial<Record<keyof ValidityState, boolean>> | null>(null);
  const blur = validationMode === "onBlur";
  const check = (target: EventTarget) => {
    const validity = validityOf(target);
    if (!validity) return;
    if (validity.valid) setShown(null);
    else {
      const flags: Partial<Record<keyof ValidityState, boolean>> = {};
      for (const key in validity) flags[key as keyof ValidityState] = validity[key as keyof ValidityState] as boolean;
      setShown(flags);
    }
  };
  return (
    <SdkField
      className={join("ui-field", className)}
      invalid={invalid ?? (blur && shown ? true : undefined)}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        if (blur) check(event.target);
        onBlur?.(event);
      }}
      onInput={(event: InputEvent<HTMLDivElement>) => {
        if (blur && shown) check(event.target);
        onInput?.(event);
      }}
      {...props}
    >
      {typeof children === "function" ? children : <BlurValidityContext value={blur ? shown : null}>{children as ReactNode}</BlurValidityContext>}
    </SdkField>
  );
}

function Label({ className, ...props }: Omit<ComponentProps<typeof FieldLabel>, "className"> & { className?: string }) {
  return <FieldLabel className={join("ui-field-label", className)} {...props} />;
}

function Description({ className, ...props }: Omit<ComponentProps<typeof FieldDescription>, "className"> & { className?: string }) {
  return <FieldDescription className={join("ui-field-description", className)} {...props} />;
}

function Error({ className, match, ...props }: Omit<ComponentProps<typeof FieldError>, "className"> & { className?: string }) {
  const blurred = use(BlurValidityContext);
  // ui-sdk resolves a named match only from its own submit-time validation, so a blur check decides it here.
  const resolved = blurred && typeof match === "string" ? !!blurred[match as keyof ValidityState] : match;
  return <FieldError className={join("ui-field-error", className)} match={resolved} {...props} />;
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
