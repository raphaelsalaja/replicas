import { Slider as SdkSlider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from "@ui-sdk/react/slider";
import type { ComponentProps, ReactNode } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof SdkSlider>, "className"> & { className?: string }) {
  return <SdkSlider className={join("ui-slider", className)} {...props} />;
}

function Label({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-slider-label", className)} {...props} />;
}

type ValueState = { text: string; value: number | readonly number[] };

function Value({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof SliderValue>, "className" | "children"> & {
  className?: string;
  children?: ReactNode | ((formatted: string, values: readonly number[]) => ReactNode);
}) {
  return (
    <SliderValue className={join("ui-slider-value", className)} {...props}>
      {typeof children === "function"
        ? (state: ValueState) => children(state.text, Array.isArray(state.value) ? state.value : [state.value])
        : children}
    </SliderValue>
  );
}

function Thumb({ className, ...props }: Omit<ComponentProps<typeof SliderThumb>, "className"> & { className?: string }) {
  return <SliderThumb className={join("ui-slider-thumb", className)} {...props} />;
}

function Control({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof SliderControl>, "className"> & { className?: string; "aria-label"?: string }) {
  return (
    <SliderControl className={join("ui-slider-control", className)} {...props}>
      <SliderTrack className="ui-slider-track">
        <SliderIndicator className="ui-slider-indicator" />
        {(children as ReactNode) ?? <Thumb aria-label={props["aria-label"]} />}
      </SliderTrack>
    </SliderControl>
  );
}

export const Slider = {
  Root,
  Label,
  Value,
  Control,
  Thumb,
};
