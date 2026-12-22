import { Progress as SdkProgress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@ui-sdk/react/progress";
import type { ComponentProps, ReactNode } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({
  className,
  variant,
  size,
  ...props
}: Omit<ComponentProps<typeof SdkProgress>, "className"> & { className?: string; variant?: string; size?: string }) {
  return <SdkProgress className={join("ui-progress", className)} data-variant={variant} data-size={size} {...props} />;
}

function Label({ className, ...props }: Omit<ComponentProps<typeof ProgressLabel>, "className"> & { className?: string }) {
  return <ProgressLabel className={join("ui-progress-label", className)} {...props} />;
}

function Value({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof ProgressValue>, "className" | "children"> & {
  className?: string;
  children?: ReactNode | ((formatted: string, value: number | null) => ReactNode);
}) {
  return (
    <ProgressValue className={join("ui-progress-value", className)} {...props}>
      {typeof children === "function"
        ? (state: { text: string; value: number | null }) => children(state.text, state.value)
        : children}
    </ProgressValue>
  );
}

function Track({ className, ...props }: Omit<ComponentProps<typeof ProgressTrack>, "className"> & { className?: string }) {
  return (
    <ProgressTrack className={join("ui-progress-track", className)} {...props}>
      <ProgressIndicator className="ui-progress-indicator" />
    </ProgressTrack>
  );
}

export const Progress = {
  Root,
  Label,
  Value,
  Track,
};
