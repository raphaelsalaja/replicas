import { OTPField as BaseOTPField } from "@base-ui/react/otp-field";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseOTPField.Root.Props, "className"> & { className?: string }) {
  return <BaseOTPField.Root className={join("ui-otp-field", className)} {...props} />;
}

function Input({ className, ...props }: Omit<BaseOTPField.Input.Props, "className"> & { className?: string }) {
  return <BaseOTPField.Input className={join("ui-otp-field-input", className)} {...props} />;
}

function Separator({ className, ...props }: Omit<BaseOTPField.Separator.Props, "className"> & { className?: string }) {
  return <BaseOTPField.Separator className={join("ui-otp-field-separator", className)} {...props} />;
}

export const OtpField = {
  Root,
  Input,
  Separator,
};
