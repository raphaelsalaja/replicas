import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { join } from "./utils";

type RootProps = ComponentProps<"article"> & { status?: "ordered" | "shipped" | "out-for-delivery" | "delivered" | "delayed" };

function Root({ className, status, ...props }: RootProps) {
  return <article className={join("ui-shipment", className)} data-status={status} {...props} />;
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(`ui-shipment-${name}`, className)} {...props} />;
  };

const text = (name: string) =>
  function Text({ className, ...props }: ComponentProps<"span">) {
    return <span className={join(`ui-shipment-${name}`, className)} {...props} />;
  };

type ProgressProps = Omit<ComponentProps<"div">, "children"> & { steps: ReactNode[]; current: number };

function Progress({ className, steps, current, style, ...props }: ProgressProps) {
  const last = Math.max(steps.length - 1, 1);
  return (
    <div
      className={join("ui-shipment-progress", className)}
      style={{ "--progress": Math.min(Math.max(current, 0), last) / last, ...style } as CSSProperties}
      {...props}
    >
      <span className="ui-shipment-track" aria-hidden>
        <span className="ui-shipment-fill" />
      </span>
      <ol className="ui-shipment-steps">
        {steps.map((step, index) => (
          <li
            key={`step-${index}`}
            className="ui-shipment-step"
            data-state={index < current ? "complete" : index === current ? "current" : "upcoming"}
            aria-current={index === current ? "step" : undefined}
          >
            <span className="ui-shipment-node" aria-hidden />
            <span className="ui-shipment-step-label">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const Shipment = {
  Root,
  Header: part("header"),
  Logo: text("logo"),
  Merchant: part("merchant"),
  Name: text("name"),
  Meta: text("meta"),
  Status: text("status"),
  Arrival: text("arrival"),
  Item: text("item"),
  Progress,
  Actions: part("actions"),
};
