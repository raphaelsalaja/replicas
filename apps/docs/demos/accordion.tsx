"use client";

import { Accordion } from "@replicas/ui";

const items = [
  {
    value: "plans",
    title: "Can I change plans later?",
    body: "Yes. Upgrades apply right away and downgrades take effect at the end of the billing period.",
  },
  {
    value: "refunds",
    title: "Do you offer refunds?",
    body: "Annual plans can be refunded in full within 30 days of purchase.",
  },
  {
    value: "export",
    title: "Can I export my data?",
    body: "Export everything as CSV or JSON from Settings at any time.",
  },
];

export default function AccordionDemo() {
  return (
    <Accordion.Root defaultValue={["plans"]} style={{ width: 320 }}>
      {items.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Header>
            <Accordion.Trigger>{item.title}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{item.body}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
