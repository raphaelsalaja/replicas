import { Progress as BaseProgress } from "@base-ui/react/progress";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({
  className,
  variant,
  size,
  ...props
}: Omit<BaseProgress.Root.Props, "className"> & { className?: string; variant?: string; size?: string }) {
  return <BaseProgress.Root className={join("ui-progress", className)} data-variant={variant} data-size={size} {...props} />;
}

function Label({ className, ...props }: Omit<BaseProgress.Label.Props, "className"> & { className?: string }) {
  return <BaseProgress.Label className={join("ui-progress-label", className)} {...props} />;
}

function Value({ className, ...props }: Omit<BaseProgress.Value.Props, "className"> & { className?: string }) {
  return <BaseProgress.Value className={join("ui-progress-value", className)} {...props} />;
}

function Track({ className, ...props }: Omit<BaseProgress.Track.Props, "className"> & { className?: string }) {
  return (
    <BaseProgress.Track className={join("ui-progress-track", className)} {...props}>
      <BaseProgress.Indicator className="ui-progress-indicator" />
    </BaseProgress.Track>
  );
}

export const Progress = {
  Root,
  Label,
  Value,
  Track,
};
