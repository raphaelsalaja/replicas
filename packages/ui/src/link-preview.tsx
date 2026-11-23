import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, target = "_blank", rel = "noreferrer", ...props }: ComponentProps<"a">) {
  return <a className={join("ui-link-preview", className)} target={target} rel={rel} {...props} />;
}

type MediaProps = Omit<ComponentProps<"span">, "children"> & { src: string; alt?: string };

function Media({ className, src, alt = "", ...props }: MediaProps) {
  return (
    <span className={join("ui-link-preview-media", className)} {...props}>
      <img src={src} alt={alt} />
    </span>
  );
}

function Content({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-link-preview-content", className)} {...props} />;
}

type SiteProps = ComponentProps<"span"> & { icon?: ReactNode };

function Site({ className, icon, children, ...props }: SiteProps) {
  return (
    <span className={join("ui-link-preview-site", className)} {...props}>
      {icon ? (
        <span className="ui-link-preview-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}

function Title({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-link-preview-title", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-link-preview-description", className)} {...props} />;
}

export const LinkPreview = {
  Root,
  Media,
  Content,
  Site,
  Title,
  Description,
};
