import { Meter as BaseMeter } from "@base-ui/react/meter";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({
  className,
  variant,
  size,
  ...props
}: Omit<BaseMeter.Root.Props, "className"> & { className?: string; variant?: string; size?: string }) {
  return <BaseMeter.Root className={join("ui-meter", className)} data-variant={variant} data-size={size} {...props} />;
}

function Label({ className, ...props }: Omit<BaseMeter.Label.Props, "className"> & { className?: string }) {
  return <BaseMeter.Label className={join("ui-meter-label", className)} {...props} />;
}

function Value({ className, ...props }: Omit<BaseMeter.Value.Props, "className"> & { className?: string }) {
  return <BaseMeter.Value className={join("ui-meter-value", className)} {...props} />;
}

function Track({ className, ...props }: Omit<BaseMeter.Track.Props, "className"> & { className?: string }) {
  return (
    <BaseMeter.Track className={join("ui-meter-track", className)} {...props}>
      <BaseMeter.Indicator className="ui-meter-indicator" />
    </BaseMeter.Track>
  );
}

export const Meter = {
  Root,
  Label,
  Value,
  Track,
};
