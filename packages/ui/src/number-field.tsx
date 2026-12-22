import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
} from "@ui-sdk/react/number-input";
import type { ComponentProps } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof NumberInput>, "className"> & { className?: string }) {
  return <NumberInput className={join("ui-number-field", className)} {...props} />;
}

function ScrubArea({ className, ...props }: Omit<ComponentProps<typeof NumberInputScrubArea>, "className"> & { className?: string }) {
  return <NumberInputScrubArea className={join("ui-number-field-scrubArea", className)} {...props} />;
}

function Group({ className, ...props }: Omit<ComponentProps<typeof NumberInputGroup>, "className"> & { className?: string }) {
  return <NumberInputGroup className={join("ui-number-field-group", className)} {...props} />;
}

function Input({ className, ...props }: Omit<ComponentProps<typeof NumberInputControl>, "className"> & { className?: string }) {
  return <NumberInputControl className={join("ui-number-field-input", className)} {...props} />;
}

function Decrement({ className, children, ...props }: Omit<ComponentProps<typeof NumberInputDecrement>, "className"> & { className?: string }) {
  return (
    <NumberInputDecrement data-step="down" className={join("ui-number-field-stepper", className)} {...props}>
      {children ?? (
        <svg className="ui-number-field-icon" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
          <path d="M2.5 6h7" />
        </svg>
      )}
    </NumberInputDecrement>
  );
}

function Increment({ className, children, ...props }: Omit<ComponentProps<typeof NumberInputIncrement>, "className"> & { className?: string }) {
  return (
    <NumberInputIncrement data-step="up" className={join("ui-number-field-stepper", className)} {...props}>
      {children ?? (
        <svg className="ui-number-field-icon" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
          <path d="M2.5 6h7M6 2.5v7" />
        </svg>
      )}
    </NumberInputIncrement>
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
