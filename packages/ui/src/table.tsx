import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, variant, ...props }: ComponentProps<"table"> & { variant?: string }) {
  return (
    <div className="ui-table-container" data-variant={variant}>
      <table className={join("ui-table", className)} data-variant={variant} {...props} />
    </div>
  );
}

function Header({ className, ...props }: ComponentProps<"thead">) {
  return <thead className={join("ui-table-header", className)} {...props} />;
}

function Body({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody className={join("ui-table-body", className)} {...props} />;
}

function Row({ className, ...props }: ComponentProps<"tr">) {
  return <tr className={join("ui-table-row", className)} {...props} />;
}

function Head({ className, ...props }: ComponentProps<"th">) {
  return <th className={join("ui-table-head", className)} {...props} />;
}

function Cell({ className, ...props }: ComponentProps<"td">) {
  return <td className={join("ui-table-cell", className)} {...props} />;
}

function Caption({ className, ...props }: ComponentProps<"caption">) {
  return <caption className={join("ui-table-caption", className)} {...props} />;
}

export const Table = { Root, Header, Body, Row, Head, Cell, Caption };
