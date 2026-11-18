import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Popup({
  className,
  size,
  ...props
}: Omit<BaseDialog.Popup.Props, "className"> & { className?: string; size?: string }) {
  return (
    <BaseDialog.Portal container={usePortalContainer()}>
      <BaseDialog.Backdrop className="ui-dialog-backdrop" />
      <BaseDialog.Popup className={join("ui-dialog-popup", className)} data-size={size} {...props} />
    </BaseDialog.Portal>
  );
}

function Title({ className, ...props }: Omit<BaseDialog.Title.Props, "className"> & { className?: string }) {
  return <BaseDialog.Title className={join("ui-dialog-title", className)} {...props} />;
}

export const Dialog = {
  Root: BaseDialog.Root,
  Trigger: BaseDialog.Trigger,
  Close: BaseDialog.Close,
  Description: BaseDialog.Description,
  Popup,
  Title,
};
