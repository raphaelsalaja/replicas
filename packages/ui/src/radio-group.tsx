import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root<Value>({ className, ...props }: Omit<BaseRadioGroup.Props<Value>, "className"> & { className?: string }) {
  return <BaseRadioGroup className={join("ui-radio-group", className)} {...props} />;
}

function Item<Value>({ className, ...props }: Omit<BaseRadio.Root.Props<Value>, "className"> & { className?: string }) {
  return (
    <BaseRadio.Root className={join("ui-radio-group-item", className)} {...props}>
      <BaseRadio.Indicator className="ui-radio-group-indicator" />
    </BaseRadio.Root>
  );
}

export const RadioGroup = {
  Root,
  Item,
};
