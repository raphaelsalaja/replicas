import { Accordion as SdkAccordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ui-sdk/react/accordion";
import type { ComponentProps, ReactNode } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof SdkAccordion>, "className"> & { className?: string }) {
  return <SdkAccordion className={join("ui-accordion", className)} {...props} />;
}

function Header({ className, ...props }: Omit<ComponentProps<typeof AccordionHeader>, "className"> & { className?: string }) {
  return <AccordionHeader className={join("ui-accordion-header", className)} {...props} />;
}

function Trigger({ className, children, ...props }: Omit<ComponentProps<typeof AccordionTrigger>, "className"> & { className?: string }) {
  return (
    <AccordionTrigger className={join("ui-accordion-trigger", className)} {...props}>
      <span className="ui-accordion-label">{children as ReactNode}</span>
      <svg className="ui-accordion-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </AccordionTrigger>
  );
}

function Panel({ className, children, ...props }: Omit<ComponentProps<typeof AccordionPanel>, "className"> & { className?: string }) {
  return (
    <AccordionPanel className={join("ui-accordion-panel", className)} {...props}>
      <div className="ui-accordion-content">{children as ReactNode}</div>
    </AccordionPanel>
  );
}

export const Accordion = {
  Root,
  Item: AccordionItem,
  Header,
  Trigger,
  Panel,
};
