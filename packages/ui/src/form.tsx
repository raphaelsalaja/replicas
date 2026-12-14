import type { ComponentProps, FormEvent } from "react";

type FormProps = Omit<ComponentProps<"form">, "onSubmit"> & {
  className?: string;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  onFormSubmit?: (values: Record<string, FormDataEntryValue>) => void;
};

export function Form({ className, onSubmit, onFormSubmit, ...props }: FormProps) {
  return (
    <form
      className={className ? `ui-form ${className}` : "ui-form"}
      onSubmit={(event) => {
        onSubmit?.(event);
        if (event.defaultPrevented) return;
        const form = event.currentTarget;
        if (!form.checkValidity()) return;
        event.preventDefault();
        onFormSubmit?.(Object.fromEntries(new FormData(form)));
      }}
      {...props}
    />
  );
}
