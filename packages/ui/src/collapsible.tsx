import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Trigger({
  className,
  children,
  ...props
}: Omit<BaseCollapsible.Trigger.Props, "className"> & { className?: string }) {
  return (
    <BaseCollapsible.Trigger className={join("ui-collapsible-trigger", className)} {...props}>
      {children}
      <svg className="ui-collapsible-caret" viewBox="0 0 8 8" fill="currentColor" aria-hidden>
        <path d="M1 2.5h6L4 6z" />
      </svg>
    </BaseCollapsible.Trigger>
  );
}

function Panel({ className, ...props }: Omit<BaseCollapsible.Panel.Props, "className"> & { className?: string }) {
  return <BaseCollapsible.Panel className={join("ui-collapsible-panel", className)} {...props} />;
}

export const Collapsible = {
  Root: BaseCollapsible.Root,
  Trigger,
  Panel,
};
