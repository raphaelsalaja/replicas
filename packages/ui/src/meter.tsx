import { Meter as SdkMeter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ui-sdk/react/meter";
import type { ComponentProps } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({
  className,
  variant,
  size,
  ...props
}: Omit<ComponentProps<typeof SdkMeter>, "className"> & { className?: string; variant?: string; size?: string }) {
  return <SdkMeter className={join("ui-meter", className)} data-variant={variant} data-size={size} {...props} />;
}

function Label({ className, ...props }: Omit<ComponentProps<typeof MeterLabel>, "className"> & { className?: string }) {
  return <MeterLabel className={join("ui-meter-label", className)} {...props} />;
}

function Value({ className, ...props }: Omit<ComponentProps<typeof MeterValue>, "className"> & { className?: string }) {
  return <MeterValue className={join("ui-meter-value", className)} {...props} />;
}

function Track({ className, ...props }: Omit<ComponentProps<typeof MeterTrack>, "className"> & { className?: string }) {
  return (
    <MeterTrack className={join("ui-meter-track", className)} {...props}>
      <MeterIndicator className="ui-meter-indicator" />
    </MeterTrack>
  );
}

export const Meter = {
  Root,
  Label,
  Value,
  Track,
};
