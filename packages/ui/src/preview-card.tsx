import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Trigger({ className, ...props }: Omit<BasePreviewCard.Trigger.Props, "className"> & { className?: string }) {
  return <BasePreviewCard.Trigger className={join("ui-preview-card-trigger", className)} {...props} />;
}

type PopupProps = Omit<BasePreviewCard.Popup.Props, "className"> & {
  className?: string;
  side?: BasePreviewCard.Positioner.Props["side"];
  align?: BasePreviewCard.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 8, ...props }: PopupProps) {
  return (
    <BasePreviewCard.Portal container={usePortalContainer()}>
      <BasePreviewCard.Positioner className="ui-preview-card-positioner" side={side} align={align} sideOffset={sideOffset}>
        <BasePreviewCard.Popup className={join("ui-preview-card-popup", className)} {...props} />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}

export const PreviewCard = {
  Root: BasePreviewCard.Root,
  Trigger,
  Popup,
};
