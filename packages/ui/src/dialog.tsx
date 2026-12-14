"use client";

import {
  Dialog as SdkDialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import type { ComponentProps } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root(props: ComponentProps<typeof SdkDialog>) {
  return <SdkDialog container={usePopupContainer()} {...props} />;
}

function Popup({
  className,
  size,
  ...props
}: Omit<ComponentProps<typeof DialogContent>, "className"> & { className?: string; size?: string }) {
  return (
    <>
      <DialogBackdrop className="ui-dialog-backdrop" />
      <DialogContent className={join("ui-dialog-popup", className)} data-size={size} {...props} />
    </>
  );
}

function Title({ className, ...props }: Omit<ComponentProps<typeof DialogTitle>, "className"> & { className?: string }) {
  return <DialogTitle className={join("ui-dialog-title", className)} {...props} />;
}

function Description({ className, ...props }: Omit<ComponentProps<typeof DialogDescription>, "className"> & { className?: string }) {
  return <DialogDescription className={join("ui-dialog-description", className)} {...props} />;
}

export const Dialog = {
  Root,
  Trigger: DialogTrigger,
  Close: DialogClose,
  Description,
  Popup,
  Title,
};
