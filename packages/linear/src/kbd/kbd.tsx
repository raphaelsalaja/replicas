import type { ComponentProps } from "react";
import styles from "./kbd.module.css";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return <kbd className={className ? `${styles.kbd} ${className}` : styles.kbd} {...props} />;
}
