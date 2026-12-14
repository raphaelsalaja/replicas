"use client";

import {
  AlertDialog as SdkAlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";
import type { ComponentProps } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root(props: ComponentProps<typeof SdkAlertDialog>) {
  return <SdkAlertDialog container={usePopupContainer()} {...props} />;
}

function Popup({ className, ...props }: Omit<ComponentProps<typeof AlertDialogContent>, "className"> & { className?: string }) {
  return (
    <>
      <AlertDialogBackdrop className="ui-alert-dialog-backdrop" />
      <AlertDialogContent className={join("ui-alert-dialog-popup", className)} {...props} />
    </>
  );
}

function Title({ className, ...props }: Omit<ComponentProps<typeof AlertDialogTitle>, "className"> & { className?: string }) {
  return <AlertDialogTitle className={join("ui-alert-dialog-title", className)} {...props} />;
}

function Description({
  className,
  ...props
}: Omit<ComponentProps<typeof AlertDialogDescription>, "className"> & { className?: string }) {
  return <AlertDialogDescription className={join("ui-alert-dialog-description", className)} {...props} />;
}

export const AlertDialog = {
  Root,
  Trigger: AlertDialogTrigger,
  Close: AlertDialogClose,
  Popup,
  Title,
  Description,
};
