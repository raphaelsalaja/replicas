"use client";

import {
  Avatar,
  Badge,
  Banner,
  Button,
  ButtonGroup,
  Card,
  DataTable,
  type DataTableColumn,
  Dialog,
  Input,
  InputGroup,
  Kbd,
  Label,
  Link,
  Meter,
  Progress,
  Select,
  Skeleton,
  Spinner,
  Switch,
  Table,
  Tabs,
  Tag,
  TagInput,
  Text,
  Textarea,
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

type Row = { id: string; status: string };
const rows: Row[] = [
  { id: "INV-1042", status: "Paid" },
  { id: "INV-1041", status: "Pending" },
];
const rowColumns: DataTableColumn<Row>[] = [
  { id: "id", header: "Invoice", value: (row) => row.id, sortable: true },
  { id: "status", header: "Status", value: (row) => row.status, sortable: true },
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
  banner: {
    stack: true,
    render: (props) => (
      <Banner.Root {...props} style={{ width: "100%" }}>
        <Banner.Content>
          <Banner.Title>{label(props)}</Banner.Title>
          <Banner.Description>Your workspace settings were updated.</Banner.Description>
        </Banner.Content>
      </Banner.Root>
    ),
    code: (props) =>
      `<Banner.Root${attrs(props)}>\n  <Banner.Content>\n    <Banner.Title>${label(props)}</Banner.Title>\n    <Banner.Description>Your workspace settings were updated.</Banner.Description>\n  </Banner.Content>\n</Banner.Root>`,
  },
  button: {
    render: (props) => <Button {...props}>{label(props)}</Button>,
    code: (props) => `<Button${attrs(props)}>${label(props)}</Button>`,
  },
  "button-group": {
    render: (props) => (
      <ButtonGroup {...props}>
        <Button>Day</Button>
        <Button>Week</Button>
        <Button>Month</Button>
      </ButtonGroup>
    ),
    code: (props) =>
      `<ButtonGroup${attrs(props)}>\n  <Button>Day</Button>\n  <Button>Week</Button>\n  <Button>Month</Button>\n</ButtonGroup>`,
  },
  card: {
    render: (props) => (
      <Card.Root {...props} style={{ width: 220 }}>
        <Card.Header>
          <Card.Title>{label(props)}</Card.Title>
          <Card.Description>Grouped content.</Card.Description>
        </Card.Header>
      </Card.Root>
    ),
    code: (props) =>
      `<Card.Root${attrs(props)}>\n  <Card.Header>\n    <Card.Title>${label(props)}</Card.Title>\n    <Card.Description>Grouped content.</Card.Description>\n  </Card.Header>\n</Card.Root>`,
  },
  "data-table": {
    stack: true,
    render: (props) => <DataTable {...props} aria-label="Invoices" columns={rowColumns} data={rows} getRowId={(row) => row.id} />,
    code: (props) => `<DataTable${attrs(props)} columns={columns} data={rows} getRowId={(row) => row.id} />`,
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
  "input-group": {
    render: (props) => (
      <InputGroup.Root {...props}>
        <InputGroup.Addon>https://</InputGroup.Addon>
        <InputGroup.Input placeholder={label(props)} />
      </InputGroup.Root>
    ),
    code: (props) =>
      `<InputGroup.Root${attrs(props)}>\n  <InputGroup.Addon>https://</InputGroup.Addon>\n  <InputGroup.Input placeholder="${label(props)}" />\n</InputGroup.Root>`,
  },
  kbd: {
    render: (props) => <Kbd {...props}>⌘K</Kbd>,
    code: (props) => `<Kbd${attrs(props)}>⌘K</Kbd>`,
  },
  label: {
    render: (props) => <Label {...props}>{label(props)}</Label>,
    code: (props) => `<Label${attrs(props)}>${label(props)}</Label>`,
  },
  link: {
    render: (props) => (
      <Link {...props} href="#">
        {label(props)}
      </Link>
    ),
    code: (props) => `<Link${attrs(props)} href="#">${label(props)}</Link>`,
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
  skeleton: {
    render: (props) => <Skeleton {...props} width={props.variant === "circle" ? 32 : 120} height={32} />,
    code: (props) => `<Skeleton${attrs(props)} />`,
  },
  spinner: {
    render: (props) => <Spinner {...props} />,
    code: (props) => `<Spinner${attrs(props)} />`,
  },
  switch: {
    render: (props) => <Switch {...props} defaultChecked aria-label={label(props)} />,
    code: (props) => `<Switch${attrs(props)} defaultChecked />`,
  },
  table: {
    stack: true,
    render: (props) => (
      <Table.Root {...props}>
        <Table.Header>
          <Table.Row>
            <Table.Head>Invoice</Table.Head>
            <Table.Head>Status</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>INV-1042</Table.Cell>
            <Table.Cell>Paid</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    ),
    code: (props) => `<Table.Root${attrs(props)}>…</Table.Root>`,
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
  tag: {
    render: (props) => <Tag {...props}>{label(props)}</Tag>,
    code: (props) => `<Tag${attrs(props)}>${label(props)}</Tag>`,
  },
  "tag-input": {
    stack: true,
    render: (props) => (
      <TagInput {...props} items={["Design", "Marketing", "Research"]} defaultValue={["Design"]} aria-label="Tags" />
    ),
    code: (props) => `<TagInput${attrs(props)} items={tags} defaultValue={["Design"]} />`,
  },
  text: {
    stack: true,
    render: (props) => <Text {...props}>{label(props)} text</Text>,
    code: (props) => `<Text${attrs(props)}>${label(props)} text</Text>`,
  },
  textarea: {
    render: (props) => <Textarea {...props} placeholder={label(props)} rows={3} />,
    code: (props) => `<Textarea${attrs(props)} placeholder="${label(props)}" />`,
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
