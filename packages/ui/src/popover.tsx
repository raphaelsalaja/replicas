import { Popover as BasePopover } from "@base-ui/react/popover";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type PopupProps = Omit<BasePopover.Popup.Props, "className"> & {
  className?: string;
  side?: BasePopover.Positioner.Props["side"];
  align?: BasePopover.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <BasePopover.Portal container={usePortalContainer()}>
      <BasePopover.Positioner className="ui-popover-positioner" side={side} align={align} sideOffset={sideOffset}>
        <BasePopover.Popup className={join("ui-popover-popup", className)} {...props} />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

function Title({ className, ...props }: Omit<BasePopover.Title.Props, "className"> & { className?: string }) {
  return <BasePopover.Title className={join("ui-popover-title", className)} {...props} />;
}

function Description({
  className,
  ...props
}: Omit<BasePopover.Description.Props, "className"> & { className?: string }) {
  return <BasePopover.Description className={join("ui-popover-description", className)} {...props} />;
}

export const Popover = {
  Root: BasePopover.Root,
  Trigger: BasePopover.Trigger,
  Close: BasePopover.Close,
  Popup,
  Title,
  Description,
};
