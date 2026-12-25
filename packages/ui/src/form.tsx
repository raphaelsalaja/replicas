import type { ComponentProps } from "react";

type FormProps = ComponentProps<"form"> & {
  onFormSubmit?: (values: Record<string, FormDataEntryValue>) => void;
};

export function Form({ className, onSubmit, onFormSubmit, ...props }: FormProps) {
  return (
    <form
      className={className ? `ui-form ${className}` : "ui-form"}
      onSubmit={(event) => {
        onSubmit?.(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        onFormSubmit?.(Object.fromEntries(new FormData(event.currentTarget)));
      }}
      {...props}
    />
  );
}
