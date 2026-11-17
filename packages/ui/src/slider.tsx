import { Slider as BaseSlider } from "@base-ui/react/slider";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseSlider.Root.Props, "className"> & { className?: string }) {
  return <BaseSlider.Root className={join("ui-slider", className)} {...props} />;
}

function Label({ className, ...props }: Omit<BaseSlider.Label.Props, "className"> & { className?: string }) {
  return <BaseSlider.Label className={join("ui-slider-label", className)} {...props} />;
}

function Value({ className, ...props }: Omit<BaseSlider.Value.Props, "className"> & { className?: string }) {
  return <BaseSlider.Value className={join("ui-slider-value", className)} {...props} />;
}

function Thumb({ className, ...props }: Omit<BaseSlider.Thumb.Props, "className"> & { className?: string }) {
  return <BaseSlider.Thumb className={join("ui-slider-thumb", className)} {...props} />;
}

function Control({ className, children, ...props }: Omit<BaseSlider.Control.Props, "className"> & { className?: string }) {
  return (
    <BaseSlider.Control className={join("ui-slider-control", className)} {...props}>
      <BaseSlider.Track className="ui-slider-track">
        <BaseSlider.Indicator className="ui-slider-indicator" />
        {children ?? <Thumb />}
      </BaseSlider.Track>
    </BaseSlider.Control>
  );
}

export const Slider = {
  Root,
  Label,
  Value,
  Control,
  Thumb,
};
