import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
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

function Options<Value>({ className, ...props }: Omit<BaseRadioGroup.Props<Value>, "className"> & { className?: string }) {
  return <BaseRadioGroup className={join("ui-question-options", className)} {...props} />;
}

type OptionProps<Value> = Omit<BaseRadio.Root.Props<Value>, "className"> & {
  className?: string;
  description?: ReactNode;
  shortcut?: ReactNode;
};

function Option<Value>({ className, description, shortcut, children, ...props }: OptionProps<Value>) {
  return (
    <label className={join("ui-question-option", className)}>
      <BaseRadio.Root className="ui-question-radio" {...props}>
        <BaseRadio.Indicator className="ui-question-indicator" />
      </BaseRadio.Root>
      <span className="ui-question-option-body">
        <span className="ui-question-option-label">{children}</span>
        {description ? <span className="ui-question-option-description">{description}</span> : null}
      </span>
      {shortcut ? <kbd className="ui-question-shortcut">{shortcut}</kbd> : null}
    </label>
  );
}

function Other({ className, ...props }: ComponentProps<"input">) {
  return <input type="text" className={join("ui-question-other", className)} {...props} />;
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
  Actions,
};
