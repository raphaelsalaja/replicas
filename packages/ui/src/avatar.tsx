import { Avatar as SdkAvatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import type { ComponentProps } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type RootProps = Omit<ComponentProps<typeof SdkAvatar>, "className"> & {
  className?: string;
  size?: string;
  shape?: string;
};

function Root({ className, size = "medium", shape, ...props }: RootProps) {
  return <SdkAvatar className={join("ui-avatar", className)} data-size={size} data-shape={shape} {...props} />;
}

function Image({ className, ...props }: Omit<ComponentProps<typeof AvatarImage>, "className"> & { className?: string }) {
  return <AvatarImage className={join("ui-avatar-image", className)} {...props} />;
}

function Fallback({ className, ...props }: Omit<ComponentProps<typeof AvatarFallback>, "className"> & { className?: string }) {
  return <AvatarFallback className={join("ui-avatar-fallback", className)} {...props} />;
}

export const Avatar = {
  Root,
  Image,
  Fallback,
};
