"use client";

import { OTPInput, OTPInputSeparator, OTPInputSlot } from "@ui-sdk/react/otp-input";
import { Children, cloneElement, Fragment, isValidElement, type ComponentProps, type ReactElement, type ReactNode } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type InputProps = Omit<ComponentProps<typeof OTPInputSlot>, "className" | "index"> & { className?: string; index?: number };

// Slots need a fixed index. A render-time counter drifts as soon as one slot re-renders on its own, so the
// Root numbers its Inputs in document order once, through arrays and fragments.
function number(children: ReactNode, next: { value: number }): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    const element = child as ReactElement<{ children?: ReactNode; index?: number }>;
    if (element.type === Input) return element.props.index === undefined ? cloneElement(element, { index: next.value++ }) : (next.value++, element);
    if (element.type === Fragment) return cloneElement(element, undefined, number(element.props.children, next));
    return child;
  });
}

function Root({
  className,
  length,
  children,
  ...props
}: Omit<ComponentProps<typeof OTPInput>, "className" | "maxLength"> & { className?: string; length?: number }) {
  return (
    <OTPInput className={join("ui-otp-field", className)} maxLength={length} {...props}>
      {number(children as ReactNode, { value: 0 })}
    </OTPInput>
  );
}

function Input({ className, index = 0, ...props }: InputProps) {
  return (
    <OTPInputSlot index={index} className={join("ui-otp-field-input", className)} {...props}>
      {(state) => (
        <>
          {state.char}
          {state.hasFakeCaret ? <span className="ui-otp-field-caret" aria-hidden /> : null}
        </>
      )}
    </OTPInputSlot>
  );
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof OTPInputSeparator>, "className"> & { className?: string }) {
  return <OTPInputSeparator className={join("ui-otp-field-separator", className)} {...props} />;
}

export const OtpField = {
  Root,
  Input,
  Separator,
};
