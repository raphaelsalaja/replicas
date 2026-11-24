import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings", className)} {...props} />;
}

function Section({ className, ...props }: ComponentProps<"section">) {
  return <section className={join("ui-settings-section", className)} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-header", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={join("ui-settings-title", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-settings-description", className)} {...props} />;
}

function Group({ className, variant, ...props }: ComponentProps<"div"> & { variant?: string }) {
  return <div className={join("ui-settings-group", className)} data-variant={variant} {...props} />;
}

function Row({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-row", className)} {...props} />;
}

function Text({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-text", className)} {...props} />;
}

function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={join("ui-settings-label", className)} {...props} />;
}

function Hint({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-settings-hint", className)} {...props} />;
}

function Control({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-control", className)} {...props} />;
}

function Footer({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-footer", className)} {...props} />;
}

export const Settings = { Root, Section, Header, Title, Description, Group, Row, Text, Label, Hint, Control, Footer };
