import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import styles from "./dialog.module.css";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Popup({ className, ...props }: Omit<BaseDialog.Popup.Props, "className"> & { className?: string }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={styles.backdrop} />
      <BaseDialog.Popup className={join(styles.popup, className)} {...props} />
    </BaseDialog.Portal>
  );
}

function Title({ className, ...props }: Omit<BaseDialog.Title.Props, "className"> & { className?: string }) {
  return <BaseDialog.Title className={join(styles.title, className)} {...props} />;
}

export const Dialog = {
  Root: BaseDialog.Root,
  Trigger: BaseDialog.Trigger,
  Close: BaseDialog.Close,
  Description: BaseDialog.Description,
  Popup,
  Title,
};
