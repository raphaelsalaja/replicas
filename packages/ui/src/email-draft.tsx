import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

const mailIcon = (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <rect x="2" y="3.5" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
    <path d="M2.5 4.5L8 8.75l5.5-4.25" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
  </svg>
);

function Root({ className, ...props }: ComponentProps<"article">) {
  return <article className={join("ui-email-draft", className)} {...props} />;
}

type HeaderProps = ComponentProps<"div"> & { icon?: ReactNode };

function Header({ className, icon = mailIcon, children, ...props }: HeaderProps) {
  return (
    <div className={join("ui-email-draft-header", className)} {...props}>
      <span className="ui-email-draft-icon">{icon}</span>
      <span className="ui-email-draft-label">{children}</span>
    </div>
  );
}

function Subject({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-email-draft-subject", className)} {...props} />;
}

function Fields({ className, ...props }: ComponentProps<"dl">) {
  return <dl className={join("ui-email-draft-fields", className)} {...props} />;
}

type FieldProps = Omit<ComponentProps<"div">, "children"> & { label: ReactNode; children: ReactNode };

function Field({ className, label, children, ...props }: FieldProps) {
  return (
    <div className={join("ui-email-draft-field", className)} {...props}>
      <dt className="ui-email-draft-field-label">{label}</dt>
      <dd className="ui-email-draft-field-value">{children}</dd>
    </div>
  );
}

type RecipientProps = ComponentProps<"span"> & { initial?: ReactNode };

function Recipient({ className, initial, children, ...props }: RecipientProps) {
  return (
    <span className={join("ui-email-draft-recipient", className)} {...props}>
      <span className="ui-email-draft-avatar" aria-hidden>
        {initial ?? (typeof children === "string" ? children.charAt(0).toUpperCase() : null)}
      </span>
      <span className="ui-email-draft-address">{children}</span>
    </span>
  );
}

function Body({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-email-draft-body", className)} {...props} />;
}

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-email-draft-actions", className)} {...props} />;
}

export const EmailDraft = {
  Root,
  Header,
  Subject,
  Fields,
  Field,
  Recipient,
  Body,
  Actions,
};
