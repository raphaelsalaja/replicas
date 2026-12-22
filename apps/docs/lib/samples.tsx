"use client";

import {
  Avatar,
  Badge,
  Button,
  Dialog,
  Input,
  Meter,
  Progress,
  Select,
  Switch,
  Tabs,
  Toggle,
  ToggleGroup,
} from "@replicas/ui";
import type { ReactNode } from "react";

type Props = Record<string, string>;
type Sample = { render: (props: Props) => ReactNode; code: (props: Props) => string; stack?: boolean };

const attrs = (props: Props) =>
  Object.entries(props)
    .map(([key, value]) => ` ${key}="${value}"`)
    .join("");

const label = (props: Props) => {
  const value = (Object.values(props)[0] ?? "").replace(/-/g, " ");
  return value[0]?.toUpperCase() + value.slice(1);
};

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
];

export const samples: Record<string, Sample> = {
  avatar: {
    render: (props) => (
      <Avatar.Root {...props}>
        <Avatar.Fallback>RS</Avatar.Fallback>
      </Avatar.Root>
    ),
    code: (props) => `<Avatar.Root${attrs(props)}>\n  <Avatar.Fallback>RS</Avatar.Fallback>\n</Avatar.Root>`,
  },
  badge: {
    render: (props) => <Badge {...props}>{label(props)}</Badge>,
    code: (props) => `<Badge${attrs(props)}>${label(props)}</Badge>`,
  },
  button: {
    render: (props) => <Button {...props}>{label(props)}</Button>,
    code: (props) => `<Button${attrs(props)}>${label(props)}</Button>`,
  },
  dialog: {
    render: (props) => (
      <Dialog.Root>
        <Dialog.Trigger render={<Button />}>{label(props)}</Dialog.Trigger>
        <Dialog.Popup {...props}>
          <Dialog.Title>{label(props)} dialog</Dialog.Title>
          <Dialog.Description>Dialogs come in several widths.</Dialog.Description>
          <Dialog.Close render={<Button />}>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Root>
    ),
    code: (props) =>
      `<Dialog.Root>\n  <Dialog.Trigger render={<Button />}>Open</Dialog.Trigger>\n  <Dialog.Popup${attrs(props)}>\n    <Dialog.Title>${label(props)} dialog</Dialog.Title>\n  </Dialog.Popup>\n</Dialog.Root>`,
  },
  input: {
    render: (props) => <Input {...props} placeholder={label(props)} />,
    code: (props) => `<Input${attrs(props)} placeholder="${label(props)}" />`,
  },
  meter: {
    stack: true,
    render: (props) => (
      <Meter.Root {...props} value={64} style={{ width: 240 }}>
        <Meter.Label>{label(props)}</Meter.Label>
        <Meter.Value />
        <Meter.Track />
      </Meter.Root>
    ),
    code: (props) =>
      `<Meter.Root${attrs(props)} value={64}>\n  <Meter.Label>${label(props)}</Meter.Label>\n  <Meter.Value />\n  <Meter.Track />\n</Meter.Root>`,
  },
  progress: {
    stack: true,
    render: (props) => (
      <Progress.Root {...props} value={48} style={{ width: 240 }}>
        <Progress.Label>{label(props)}</Progress.Label>
        <Progress.Value />
        <Progress.Track />
      </Progress.Root>
    ),
    code: (props) =>
      `<Progress.Root${attrs(props)} value={48}>\n  <Progress.Label>${label(props)}</Progress.Label>\n  <Progress.Value />\n  <Progress.Track />\n</Progress.Root>`,
  },
  select: {
    render: (props) => (
      <Select.Root items={fruits} defaultValue="apple">
        <Select.Trigger {...props}>
          <Select.Value />
        </Select.Trigger>
        <Select.Popup>
          {fruits.map((fruit) => (
            <Select.Item key={fruit.value} value={fruit.value}>
              {fruit.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    ),
    code: (props) =>
      `<Select.Root items={fruits} defaultValue="apple">\n  <Select.Trigger${attrs(props)}>\n    <Select.Value />\n  </Select.Trigger>\n  <Select.Popup>…</Select.Popup>\n</Select.Root>`,
  },
  switch: {
    render: (props) => <Switch {...props} defaultChecked aria-label={label(props)} />,
    code: (props) => `<Switch${attrs(props)} defaultChecked />`,
  },
  tabs: {
    stack: true,
    render: (props) => (
      <Tabs.Root defaultValue="overview">
        <Tabs.List {...props}>
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="activity">Activity</Tabs.Tab>
          <Tabs.Tab value="settings">Settings</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ),
    code: (props) =>
      `<Tabs.Root defaultValue="overview">\n  <Tabs.List${attrs(props)}>\n    <Tabs.Tab value="overview">Overview</Tabs.Tab>\n    <Tabs.Tab value="activity">Activity</Tabs.Tab>\n  </Tabs.List>\n</Tabs.Root>`,
  },
  toggle: {
    render: (props) => <Toggle {...props}>{label(props)}</Toggle>,
    code: (props) => `<Toggle${attrs(props)}>${label(props)}</Toggle>`,
  },
  "toggle-group": {
    render: (props) => (
      <ToggleGroup {...props} defaultValue={["list"]}>
        <Toggle value="list">List</Toggle>
        <Toggle value="board">Board</Toggle>
      </ToggleGroup>
    ),
    code: (props) =>
      `<ToggleGroup${attrs(props)} defaultValue={["list"]}>\n  <Toggle value="list">List</Toggle>\n  <Toggle value="board">Board</Toggle>\n</ToggleGroup>`,
  },
};
