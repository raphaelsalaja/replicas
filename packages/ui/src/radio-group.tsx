import { Radio, RadioGroup as SdkRadioGroup, RadioIndicator } from "@ui-sdk/react/radio";
import type { ComponentProps } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof SdkRadioGroup>, "className"> & { className?: string }) {
  return <SdkRadioGroup className={join("ui-radio-group", className)} {...props} />;
}

function Item({ className, ...props }: Omit<ComponentProps<typeof Radio>, "className"> & { className?: string }) {
  return (
    <Radio className={join("ui-radio-group-item", className)} {...props}>
      <RadioIndicator className="ui-radio-group-indicator" />
    </Radio>
  );
}

export const RadioGroup = {
  Root,
  Item,
};
