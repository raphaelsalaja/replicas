import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ swipeDirection = "right", ...props }: BaseDrawer.Root.Props) {
  return <BaseDrawer.Root swipeDirection={swipeDirection} {...props} />;
}

function Popup({ className, ...props }: Omit<BaseDrawer.Popup.Props, "className"> & { className?: string }) {
  return (
    <BaseDrawer.Portal container={usePortalContainer()}>
      <BaseDrawer.Backdrop className="ui-drawer-backdrop" />
      <BaseDrawer.Viewport className="ui-drawer-viewport">
        <BaseDrawer.Popup className={join("ui-drawer-popup", className)} {...props} />
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

function Title({ className, ...props }: Omit<BaseDrawer.Title.Props, "className"> & { className?: string }) {
  return <BaseDrawer.Title className={join("ui-drawer-title", className)} {...props} />;
}

export const Drawer = {
  Root,
  Trigger: BaseDrawer.Trigger,
  Close: BaseDrawer.Close,
  Content: BaseDrawer.Content,
  Description: BaseDrawer.Description,
  Popup,
  Title,
};
