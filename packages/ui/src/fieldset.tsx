import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseFieldset.Root.Props, "className"> & { className?: string }) {
  return <BaseFieldset.Root className={join("ui-fieldset", className)} {...props} />;
}

function Legend({ className, ...props }: Omit<BaseFieldset.Legend.Props, "className"> & { className?: string }) {
  return <BaseFieldset.Legend className={join("ui-fieldset-legend", className)} {...props} />;
}

export const Fieldset = {
  Root,
  Legend,
};
