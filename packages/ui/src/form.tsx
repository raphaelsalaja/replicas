import { Form as BaseForm } from "@base-ui/react/form";

export function Form({ className, ...props }: Omit<BaseForm.Props, "className"> & { className?: string }) {
  return <BaseForm className={className ? `${"ui-form"} ${className}` : "ui-form"} {...props} />;
}
