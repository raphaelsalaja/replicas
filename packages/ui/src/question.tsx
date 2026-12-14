import { Radio, RadioGroup as SdkRadioGroup, RadioIndicator } from "@ui-sdk/react/radio";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div role="group" className={join("ui-question", className)} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-question-header", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-question-title", className)} {...props} />;
}

function Step({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-question-step", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-question-description", className)} {...props} />;
}

function Options({ className, ...props }: Omit<ComponentProps<typeof SdkRadioGroup>, "className"> & { className?: string }) {
  return <SdkRadioGroup className={join("ui-question-options", className)} {...props} />;
}

type OptionProps = Omit<ComponentProps<typeof Radio>, "className"> & {
  className?: string;
  description?: ReactNode;
  shortcut?: ReactNode;
};

function Option({ className, description, shortcut, children, ...props }: OptionProps) {
  return (
    <label className={join("ui-question-option", className)}>
      <Radio className="ui-question-radio" {...props}>
        <RadioIndicator className="ui-question-indicator" />
      </Radio>
      <span className="ui-question-option-body">
        <span className="ui-question-option-label">{children as ReactNode}</span>
        {description ? <span className="ui-question-option-description">{description}</span> : null}
      </span>
      {shortcut ? <kbd className="ui-question-shortcut">{shortcut}</kbd> : null}
    </label>
  );
}

function Other({ className, ...props }: ComponentProps<"input">) {
  return <input type="text" className={join("ui-question-other", className)} {...props} />;
}

function Footer({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-question-footer", className)} {...props} />;
}

type ProgressProps = Omit<ComponentProps<"span">, "children"> & { value: number; total: number };

function Progress({ className, value, total, ...props }: ProgressProps) {
  return (
    <span role="img" aria-label={`Step ${value + 1} of ${total}`} className={join("ui-question-progress", className)} {...props}>
      {Array.from({ length: total }, (_, index) => (
        <span
          key={`dot-${index}`}
          className="ui-question-dot"
          data-state={index < value ? "complete" : index === value ? "current" : "upcoming"}
        />
      ))}
    </span>
  );
}

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-question-actions", className)} {...props} />;
}

export const Question = {
  Root,
  Header,
  Title,
  Step,
  Description,
  Options,
  Option,
  Other,
  Footer,
  Progress,
  Actions,
};
