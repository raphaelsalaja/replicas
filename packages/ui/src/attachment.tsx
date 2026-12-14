import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentProps } from "react";
import { join } from "./utils";

type RootProps = ComponentProps<"div"> & { type?: "file" | "image"; kind?: string };

function Root({ className, type = "file", kind, ...props }: RootProps) {
  return <div className={join("ui-attachment", className)} data-type={type} data-kind={kind} {...props} />;
}

type PreviewProps = ComponentProps<"span"> & { src?: string; alt?: string; extension?: string };

function Preview({ className, src, alt = "", extension, children, ...props }: PreviewProps) {
  return (
    <span className={join("ui-attachment-preview", className)} {...props}>
      {src ? (
        <img src={src} alt={alt} />
      ) : (
        (children ?? (
          <>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M4 2.5h5l3 3v8a.5.5 0 0 1-.5.5h-7.5a.5.5 0 0 1-.5-.5v-10.5a.5.5 0 0 1 .5-.5zM9 2.5v3h3"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            </svg>
            {extension ? <span className="ui-attachment-extension">{extension}</span> : null}
          </>
        ))
      )}
    </span>
  );
}

function Info({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-attachment-info", className)} {...props} />;
}

function Name({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-attachment-name", className)} {...props} />;
}

function Meta({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-attachment-meta", className)} {...props} />;
}

function Remove({
  className,
  label = "Remove attachment",
  ...props
}: Omit<ComponentProps<typeof SdkButton>, "className"> & { className?: string; label?: string }) {
  return (
    <SdkButton className={join("ui-attachment-remove", className)} aria-label={label} {...props}>
      <svg viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M5 5l6 6M11 5l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </SdkButton>
  );
}

export const Attachment = {
  Root,
  Preview,
  Info,
  Name,
  Meta,
  Remove,
};
