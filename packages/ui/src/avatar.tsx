import { Avatar as BaseAvatar } from "@base-ui/react/avatar";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type RootProps = Omit<BaseAvatar.Root.Props, "className"> & {
  className?: string;
  size?: string;
  shape?: string;
};

function Root({ className, size = "medium", shape, ...props }: RootProps) {
  return <BaseAvatar.Root className={join("ui-avatar", className)} data-size={size} data-shape={shape} {...props} />;
}

function Image({ className, ...props }: Omit<BaseAvatar.Image.Props, "className"> & { className?: string }) {
  return <BaseAvatar.Image className={join("ui-avatar-image", className)} {...props} />;
}

function Fallback({ className, ...props }: Omit<BaseAvatar.Fallback.Props, "className"> & { className?: string }) {
  return <BaseAvatar.Fallback className={join("ui-avatar-fallback", className)} {...props} />;
}

export const Avatar = {
  Root,
  Image,
  Fallback,
};
