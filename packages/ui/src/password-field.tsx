"use client";

import { PasswordInput, PasswordInputControl, PasswordInputToggle } from "@ui-sdk/react/password-input";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type RootProps = Omit<ComponentProps<typeof PasswordInput>, "className"> & { className?: string };
type InputProps = Omit<ComponentProps<typeof PasswordInputControl>, "className" | "size"> & { className?: string; size?: string };
type ToggleProps = Omit<ComponentProps<typeof PasswordInputToggle>, "className" | "children"> & {
  className?: string;
  children?: ReactNode;
};

function Eye({ crossed }: { crossed: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M1.75 8S4 3.75 8 3.75 14.25 8 14.25 8 12 12.25 8 12.25 1.75 8 1.75 8Z" />
      <circle cx="8" cy="8" r="1.75" />
      {crossed ? <path d="m2.75 13.25 10.5-10.5" /> : null}
    </svg>
  );
}

function Root({ className, ...props }: RootProps) {
  return <PasswordInput className={join("ui-password-field", className)} {...props} />;
}

// The input is the style's own Input, so it carries that class too.
function Input({ className, size, ...props }: InputProps) {
  return (
    <PasswordInputControl
      className={join("ui-input ui-password-field-input", className)}
      data-variant="default"
      data-size={size}
      {...props}
    />
  );
}

function Toggle({ className, children, "aria-label": label = "Show password", ...props }: ToggleProps) {
  return (
    <PasswordInputToggle className={join("ui-password-field-toggle", className)} aria-label={label} {...props}>
      {(state) => children ?? <Eye crossed={state.visible} />}
    </PasswordInputToggle>
  );
}

export const PasswordField = {
  Root,
  Input,
  Toggle,
};
