import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-image-gallery", className)} {...props} />;
}

type ItemProps = Omit<BaseButton.Props, "className" | "children"> & {
  className?: string;
  src: string;
  alt: string;
  source?: ReactNode;
  more?: number;
};

function Item({ className, src, alt, source, more, ...props }: ItemProps) {
  return (
    <BaseButton className={join("ui-image-gallery-item", className)} data-more={more ? true : undefined} {...props}>
      <img src={src} alt={alt} />
      {source ? <span className="ui-image-gallery-source">{source}</span> : null}
      {more ? <span className="ui-image-gallery-more">+{more}</span> : null}
    </BaseButton>
  );
}

function Caption({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-image-gallery-caption", className)} {...props} />;
}

export const ImageGallery = {
  Root,
  Item,
  Caption,
};
