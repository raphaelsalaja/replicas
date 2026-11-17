import { Accordion as BaseAccordion } from "@base-ui/react/accordion";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseAccordion.Root.Props, "className"> & { className?: string }) {
  return <BaseAccordion.Root className={join("ui-accordion", className)} {...props} />;
}

function Header({ className, ...props }: Omit<BaseAccordion.Header.Props, "className"> & { className?: string }) {
  return <BaseAccordion.Header className={join("ui-accordion-header", className)} {...props} />;
}

function Trigger({
  className,
  children,
  ...props
}: Omit<BaseAccordion.Trigger.Props, "className"> & { className?: string }) {
  return (
    <BaseAccordion.Trigger className={join("ui-accordion-trigger", className)} {...props}>
      <span className="ui-accordion-label">{children}</span>
      <svg className="ui-accordion-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </BaseAccordion.Trigger>
  );
}

function Panel({
  className,
  children,
  ...props
}: Omit<BaseAccordion.Panel.Props, "className"> & { className?: string }) {
  return (
    <BaseAccordion.Panel className={join("ui-accordion-panel", className)} {...props}>
      <div className="ui-accordion-content">{children}</div>
    </BaseAccordion.Panel>
  );
}

export const Accordion = {
  Root,
  Item: BaseAccordion.Item,
  Header,
  Trigger,
  Panel,
};
