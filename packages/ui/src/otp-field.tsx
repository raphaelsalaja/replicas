"use client";

import { OTPInput, OTPInputSeparator, OTPInputSlot } from "@ui-sdk/react/otp-input";
import { createContext, type ComponentProps, type ReactNode, use, useRef } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

const SlotIndex = createContext<() => number>(() => 0);

function Root({
  className,
  length,
  children,
  ...props
}: Omit<ComponentProps<typeof OTPInput>, "className" | "maxLength"> & { className?: string; length?: number }) {
  const index = useRef(0);
  index.current = 0;
  return (
    <OTPInput className={join("ui-otp-field", className)} maxLength={length} {...props}>
      <SlotIndex value={() => index.current++}>{children as ReactNode}</SlotIndex>
    </OTPInput>
  );
}

function Input({ className, ...props }: Omit<ComponentProps<typeof OTPInputSlot>, "className" | "index"> & { className?: string }) {
  const next = use(SlotIndex);
  return <OTPInputSlot index={next()} className={join("ui-otp-field-input", className)} {...props} />;
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof OTPInputSeparator>, "className"> & { className?: string }) {
  return <OTPInputSeparator className={join("ui-otp-field-separator", className)} {...props} />;
}

export const OtpField = {
  Root,
  Input,
  Separator,
};
