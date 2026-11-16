import { Switch as BaseSwitch } from "@base-ui/react/switch";
import styles from "./switch.module.css";

export function Switch({ className, ...props }: Omit<BaseSwitch.Root.Props, "className"> & { className?: string }) {
  return (
    <BaseSwitch.Root className={className ? `${styles.root} ${className}` : styles.root} {...props}>
      <BaseSwitch.Thumb className={styles.thumb} />
    </BaseSwitch.Root>
  );
}
