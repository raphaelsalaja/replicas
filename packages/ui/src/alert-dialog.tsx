import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Popup({ className, ...props }: Omit<BaseAlertDialog.Popup.Props, "className"> & { className?: string }) {
  return (
    <BaseAlertDialog.Portal container={usePortalContainer()}>
      <BaseAlertDialog.Backdrop className="ui-alert-dialog-backdrop" />
      <BaseAlertDialog.Popup className={join("ui-alert-dialog-popup", className)} {...props} />
    </BaseAlertDialog.Portal>
  );
}

function Title({ className, ...props }: Omit<BaseAlertDialog.Title.Props, "className"> & { className?: string }) {
  return <BaseAlertDialog.Title className={join("ui-alert-dialog-title", className)} {...props} />;
}

function Description({
  className,
  ...props
}: Omit<BaseAlertDialog.Description.Props, "className"> & { className?: string }) {
  return <BaseAlertDialog.Description className={join("ui-alert-dialog-description", className)} {...props} />;
}

export const AlertDialog = {
  Root: BaseAlertDialog.Root,
  Trigger: BaseAlertDialog.Trigger,
  Close: BaseAlertDialog.Close,
  Popup,
  Title,
  Description,
};
