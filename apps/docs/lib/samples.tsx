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

export const plus = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden>
    <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Some styles have variants and sizes shaped for an icon alone.
export const isSquare = (value: unknown) => /^(icon|circle)/.test(String(value));

type Props = Record<string, string>;
// `named` samples already show which value they are.
type Sample = { render: (props: Props) => ReactNode; stack?: boolean; named?: boolean };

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
  },
  badge: {
    named: true,
    render: (props) => <Badge {...props}>{label(props)}</Badge>,
  },
  button: {
    render: (props) =>
      isSquare(Object.values(props)[0]) ? (
        <Button {...props} aria-label={label(props)}>
          {plus}
        </Button>
      ) : (
        <Button {...props}>{label(props)}</Button>
      ),
  },
  dialog: {
    named: true,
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
  },
  input: {
    named: true,
    render: (props) => <Input {...props} placeholder={label(props)} />,
  },
  meter: {
    named: true,
    stack: true,
    render: (props) => (
      <Meter.Root {...props} value={64} style={{ width: 240 }}>
        <Meter.Label>{label(props)}</Meter.Label>
        <Meter.Value />
        <Meter.Track />
      </Meter.Root>
    ),
  },
  progress: {
    named: true,
    stack: true,
    render: (props) => (
      <Progress.Root {...props} value={48} style={{ width: 240 }}>
        <Progress.Label>{label(props)}</Progress.Label>
        <Progress.Value />
        <Progress.Track />
      </Progress.Root>
    ),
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
  },
  switch: {
    render: (props) => <Switch {...props} defaultChecked aria-label={label(props)} />,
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
  },
  toggle: {
    named: true,
    render: (props) => <Toggle {...props}>{label(props)}</Toggle>,
  },
  "toggle-group": {
    render: (props) => (
      <ToggleGroup {...props} defaultValue={["list"]}>
        <Toggle value="list">List</Toggle>
        <Toggle value="board">Board</Toggle>
      </ToggleGroup>
    ),
  },
};
