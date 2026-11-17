"use client";

import { Accordion } from "@replicas/ui";

const items = [
  {
    value: "triage",
    title: "Triage",
    body: "New issues from integrations and other teams land here before they reach the backlog.",
  },
  {
    value: "cycles",
    title: "Cycles",
    body: "Two-week cycles start every Monday. Unfinished issues roll over automatically.",
  },
  {
    value: "estimates",
    title: "Estimates",
    body: "Use the Fibonacci scale to estimate issues from 1 to 8 points.",
  },
];

export default function AccordionDemo() {
  return (
    <Accordion.Root defaultValue={["triage"]} style={{ width: 320 }}>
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
