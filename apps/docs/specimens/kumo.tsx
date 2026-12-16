"use client";

import {
  Autocomplete,
  Banner,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  CheckboxGroup,
  Collapsible,
  Combobox,
  CommandPalette,
  DataTable,
  Dialog,
  Empty,
  Fieldset,
  InputGroup,
  Kbd,
  Menu,
  Pagination,
  Popover,
  Select,
  SettingsLayout,
  Table,
  Tabs,
  TagInput,
  Toast,
  Toolbar,
  Tooltip,
} from "@replicas/ui";
import { type CSSProperties, type ReactNode, useState } from "react";

// What each kumo-ui.com example holds, rebuilt from the replicas' own parts.

const phosphor = (d: string) => (
  <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden>
    <path d={d} />
  </svg>
);

const icons = {
  info: phosphor("M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z"),
  caret: phosphor("M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"),
  check: phosphor("M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"),
  gear: phosphor("M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z"),
  gearSix: phosphor("M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"),
  folder: phosphor("M216,72H131.31L104,44.69A15.86,15.86,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.4,15.4,0,0,0,39.38,216H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72ZM40,56H92.69l16,16H40ZM216,200H40V88H216Z"),
  search: phosphor("M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"),
  house: phosphor("M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"),
  chart: phosphor("M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z"),
  users: phosphor("M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"),
  x: phosphor("M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"),
  updown: phosphor("M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z"),
  bars: phosphor("M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"),
  cube: (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden>
      <path opacity="0.2" d="M128,129.09V232a8,8,0,0,1-3.84-1l-88-48.16a8,8,0,0,1-4.16-7V80.2a8,8,0,0,1,.7-3.27Z" />
      <path d="M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" />
    </svg>
  ),
  globe: phosphor("M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"),
  code: phosphor("M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"),
  rightBold: phosphor("M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"),
  database: phosphor("M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z"),
  shield: phosphor("M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"),
  lock: phosphor("M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Zm-68-56a12,12,0,1,1-12-12A12,12,0,0,1,140,152Z"),
  filter: phosphor("M200,136a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,136Zm32-56H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16Zm-80,96H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16Z"),
};

const sized = (icon: ReactNode, size: number, style?: CSSProperties) => (
  <span style={{ display: "flex", flexShrink: 0, width: size, height: size, ...style }}>{icon}</span>
);

export const BannerSpecimen = () => (
  <div style={{ width: 519.25 }}>
    <Banner.Root variant="info">
      <Banner.Icon>{icons.info}</Banner.Icon>
      <Banner.Content>
        <Banner.Title>Update available</Banner.Title>
        <Banner.Description>A new version is ready to install.</Banner.Description>
      </Banner.Content>
    </Banner.Root>
  </div>
);

export const ButtonGroupSpecimen = () => (
  <ButtonGroup>
    <Button variant="primary">Deploy</Button>
    <Button variant="primary" iconOnly aria-label="More deploy options">
      {icons.caret}
    </Button>
  </ButtonGroup>
);

export const CardSpecimen = () => (
  <Card.Root style={{ width: 250 }}>
    <Card.Header>
      <Card.Title>Getting Started</Card.Title>
    </Card.Header>
    <Card.Content>
      <Card.Description>Quick start guide for new users</Card.Description>
    </Card.Content>
  </Card.Root>
);

export const CollapsibleSpecimen = () => (
  <Collapsible.Root>
    <Collapsible.Trigger>What is Kumo?</Collapsible.Trigger>
    <Collapsible.Panel>Kumo is Cloudflare's new design system.</Collapsible.Panel>
  </Collapsible.Root>
);

export const BreadcrumbsSpecimen = () => (
  <Breadcrumbs.Root style={{ width: 503.25 }}>
    <Breadcrumbs.Item>
      <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
    </Breadcrumbs.Item>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Item>
      <Breadcrumbs.Link href="#">Docs</Breadcrumbs.Link>
    </Breadcrumbs.Item>
    <Breadcrumbs.Separator />
    <Breadcrumbs.Item>
      <Breadcrumbs.Page>Breadcrumbs</Breadcrumbs.Page>
    </Breadcrumbs.Item>
  </Breadcrumbs.Root>
);

export const PaginationSpecimen = () => {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={10} onPageChange={setPage} />;
};

const fruits = ["Apple", "Banana", "Cherry"];

export const SelectSpecimen = () => (
  <Select.Root items={fruits.map((fruit) => ({ value: fruit, label: fruit }))} defaultValue="Apple">
    <Select.Trigger aria-label="Favorite fruit" style={{ width: 200 }}>
      <Select.Value />
    </Select.Trigger>
    <Select.Popup>
      {fruits.map((fruit) => (
        <Select.Item key={fruit} value={fruit}>
          {fruit}
        </Select.Item>
      ))}
    </Select.Popup>
  </Select.Root>
);

const orchard =
  "Apple Apricot Avocado Banana Blackberry Blueberry Cantaloupe Cherry Coconut Cranberry Date Dragon_Fruit Fig Grape Grapefruit Guava Honeydew Kiwi Lemon Lime Lychee Mango Nectarine Orange Papaya Passion_Fruit Peach Pear Persimmon Pineapple Plum Pomegranate Raspberry Starfruit Strawberry Tangerine Watermelon"
    .split(" ")
    .map((fruit) => fruit.replace("_", " "));

export const ComboboxSpecimen = () => (
  <Combobox.Root items={orchard} defaultValue="Apple" autoHighlight="always">
    <Combobox.Input aria-label="Fruit" placeholder="Select a fruit…" style={{ position: "fixed", top: 308, left: 40, width: 519.5, margin: 0, borderRadius: 8 }} />
    <Combobox.Popup aria-label="Fruit">
      <Combobox.List>
        {(fruit: string) => (
          <Combobox.Item key={fruit} value={fruit}>
            {fruit}
          </Combobox.Item>
        )}
      </Combobox.List>
    </Combobox.Popup>
  </Combobox.Root>
);

export const TagInputSpecimen = () => (
  <div style={{ width: 359.11 }}>
    <TagInput aria-label="Recipients" items={["ava@cloudflare.com"]} defaultValue={["ava@cloudflare.com"]} placeholder="name@example.com" keepPlaceholder />
  </div>
);

const mails = [
  { id: "1", subject: "Kumo v1.0.0 released", from: "Visal In", date: "5 seconds ago" },
  { id: "2", subject: "New Job Offer", from: "Cloudflare", date: "10 minutes ago" },
  { id: "3", subject: "Daily Email Digest", from: "Cloudflare", date: "1 hour ago" },
];

export const TableSpecimen = () => (
  <div style={{ width: "max-content" }}>
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head>Subject</Table.Head>
          <Table.Head>From</Table.Head>
          <Table.Head>Date</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {mails.map((mail) => (
          <Table.Row key={mail.id}>
            <Table.Cell>{mail.subject}</Table.Cell>
            <Table.Cell>{mail.from}</Table.Cell>
            <Table.Cell>{mail.date}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  </div>
);

export const DataTableSpecimen = () => (
  <div style={{ width: "max-content" }}>
    <DataTable
      aria-label="Inbox"
      data={mails}
      getRowId={(mail) => mail.id}
      columns={[
        { id: "subject", header: "Subject", value: (mail) => mail.subject },
        { id: "from", header: "From", value: (mail) => mail.from },
        { id: "date", header: "Date", value: (mail) => mail.date },
      ]}
    />
  </div>
);

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button>Open Dialog</Button>} />
    <Dialog.Popup>
      <div style={{ padding: 32 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 16 }}>
          <Dialog.Title>Modal Title</Dialog.Title>
          <Dialog.Close
            render={
              <Button variant="ghost" iconOnly aria-label="Close">
                {icons.x}
              </Button>
            }
          />
        </div>
        <Dialog.Description>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
          aliqua.
        </Dialog.Description>
      </div>
    </Dialog.Popup>
  </Dialog.Root>
);

export const EmptySpecimen = () => (
  <div style={{ width: 519.25 }}>
    <Empty.Root>
      <Empty.Title>No results found</Empty.Title>
      <Empty.Description>Try adjusting your search or filter to find what you're looking for.</Empty.Description>
    </Empty.Root>
  </div>
);

const channels = ["Email notifications", "SMS notifications", "Push notifications"];
const row: CSSProperties = { display: "flex", alignItems: "flex-start", gap: 8, fontSize: 14, lineHeight: 1.5 };

export const FieldsetSpecimen = () => (
  <Fieldset.Root style={{ width: "max-content" }}>
    <Fieldset.Legend>Email preferences</Fieldset.Legend>
    <CheckboxGroup defaultValue={[channels[0]]}>
      {channels.map((channel) => (
        <label key={channel} style={row}>
          <Checkbox value={channel} style={{ marginTop: 2 }} />
          <span>{channel}</span>
        </label>
      ))}
    </CheckboxGroup>
    <p style={{ margin: 0, color: "var(--text-color-kumo-subtle)", fontSize: 13, lineHeight: 1.375 }}>
      Choose how you'd like to receive updates
    </p>
  </Fieldset.Root>
);

const available = (
  <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden>
    <path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2" />
    <path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" />
  </svg>
);

export const InputGroupSpecimen = () => (
  <InputGroup.Root style={{ width: 288 }}>
    <InputGroup.Input aria-label="Subdomain" defaultValue="kumo" style={{ flex: "none", width: 48.63, paddingRight: 0 }} />
    <span style={{ color: "var(--text-color-kumo-subtle)" }}>.workers.dev</span>
    {sized(available, 18, { marginLeft: "auto", marginRight: 8, color: "var(--text-color-kumo-success)" })}
  </InputGroup.Root>
);

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Add</Button>} />
    <Menu.Popup>
      <Menu.Item>Worker</Menu.Item>
      <Menu.Item>Pages</Menu.Item>
      <Menu.Item>KV Namespace</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

export const PopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button>Open Popover</Button>} />
    <Popover.Popup align="center" sideOffset={8}>
      <Popover.Title>Popover Title</Popover.Title>
      <Popover.Description>This is a basic popover with a title and description.</Popover.Description>
    </Popover.Popup>
  </Popover.Root>
);

export const TooltipSpecimen = () => (
  <Tooltip content="Add" side="top">
    <Button>Add</Button>
  </Tooltip>
);

export const TabsSpecimen = () => (
  <Tabs.Root defaultValue="tab1">
    <Tabs.List aria-label="Example">
      <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
      <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
      <Tabs.Tab value="tab3">Tab 3</Tabs.Tab>
    </Tabs.List>
  </Tabs.Root>
);

function Notify() {
  const manager = Toast.useToastManager();
  return (
    <Button onClick={() => manager.add({ title: "Toast created", description: "This is a toast notification." })}>Give me a toast</Button>
  );
}

export const ToastSpecimen = () => (
  <Toast.Provider>
    <Notify />
  </Toast.Provider>
);

export const ToolbarSpecimen = () => (
  <Toolbar.Root aria-label="DNS records" style={{ width: 448 }}>
    <InputGroup.Root>
      <InputGroup.Addon>{icons.search}</InputGroup.Addon>
      <Toolbar.Input aria-label="Search DNS records" placeholder="Search DNS records" />
    </InputGroup.Root>
    <Toolbar.Button data-icon-only aria-label="Filter">
      {icons.filter}
    </Toolbar.Button>
    <Toolbar.Button data-icon-only aria-label="Settings">
      {icons.gearSix}
    </Toolbar.Button>
  </Toolbar.Root>
);

export const AutocompleteSpecimen = () => (
  <Autocomplete.Root items={orchard}>
    <Autocomplete.Input aria-label="Fruit" placeholder="Search fruits…" style={{ width: 519.25 }} />
  </Autocomplete.Root>
);

type Entry = { value: string; label: string; icon: ReactNode };
type Group = { value: string; items: Entry[] };
const groups: Group[] = [
  {
    value: "Commands",
    items: [
      { value: "create", label: "Create New Project", icon: icons.folder },
      { value: "settings", label: "Open Settings", icon: icons.gear },
      { value: "search", label: "Search Files", icon: icons.search },
    ],
  },
  {
    value: "Pages",
    items: [
      { value: "home", label: "Home", icon: icons.house },
      { value: "dashboard", label: "Dashboard", icon: icons.chart },
      { value: "users", label: "Users", icon: icons.users },
    ],
  },
];
const hint: CSSProperties = { display: "flex", alignItems: "center", gap: 8 };

export const CommandPaletteSpecimen = () => (
  <CommandPalette.Root>
    <CommandPalette.Trigger render={<Button />}>Open Command Palette</CommandPalette.Trigger>
    <CommandPalette.Popup items={groups}>
      <CommandPalette.Input placeholder="Type a command or search..." />
      <CommandPalette.List>
        {(group: Group) => (
          <CommandPalette.Group key={group.value} items={group.items}>
            <CommandPalette.GroupLabel>{group.value}</CommandPalette.GroupLabel>
            <CommandPalette.Collection>
              {(item: Entry) => (
                <CommandPalette.Item key={item.value} value={item} icon={item.icon}>
                  {item.label}
                </CommandPalette.Item>
              )}
            </CommandPalette.Collection>
          </CommandPalette.Group>
        )}
      </CommandPalette.List>
      <CommandPalette.Footer>
        <span style={hint}>
          <Kbd>↑↓</Kbd>
          <span>Navigate</span>
        </span>
        <span style={hint}>
          <Kbd>↵</Kbd>
          <span>Select</span>
        </span>
      </CommandPalette.Footer>
    </CommandPalette.Popup>
  </CommandPalette.Root>
);

const line = "var(--color-kumo-line)";
const faded: CSSProperties = { opacity: 0.4 };
const subitem: CSSProperties = { gap: 8 };
const beta = (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "2px 6px",
      border: `1px dashed ${line}`,
      borderRadius: 9999,
      color: "var(--text-color-kumo-strong)",
      fontSize: 11,
      lineHeight: 1,
    }}
  >
    Beta
  </span>
);
const tail = (turned?: boolean) => sized(icons.rightBold, 12, { ...faded, marginLeft: "auto", rotate: turned ? "90deg" : undefined });
const entry = (label: string, icon: ReactNode, rest?: ReactNode, active?: boolean) => (
  <SettingsLayout.NavItem href="#" icon={icon} active={active}>
    <span>{label}</span>
    {rest}
  </SettingsLayout.NavItem>
);

export const SettingsLayoutSpecimen = () => (
  <SettingsLayout.Root style={{ height: 538, borderRadius: 0, boxShadow: "none" }}>
    <SettingsLayout.Nav style={{ position: "relative" }}>
      <div
        style={{
          boxSizing: "border-box",
          display: "flex",
          flexShrink: 0,
          alignItems: "center",
          height: 58,
          margin: "-12px -14px 12px",
          padding: "0 12px",
          borderBottom: `1px solid ${line}`,
        }}
      >
        <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 8, padding: "8px 12px", fontSize: 13, fontWeight: 500, lineHeight: 1.4286 }}>
          {sized(icons.cube, 16, { color: "var(--text-color-kumo-brand)" })}
          <span>Company</span>
          {sized(icons.updown, 16, { marginLeft: "auto", color: "var(--text-color-kumo-subtle)" })}
        </div>
      </div>
      <SettingsLayout.NavGroup style={{ paddingBottom: 12 }}>
        <SettingsLayout.NavItem
          href="#"
          icon={icons.search}
          style={{ boxShadow: "0 0 0 1px var(--color-kumo-line)", color: "var(--text-color-kumo-default)" }}
        >
          <span>Quick search…</span>
        </SettingsLayout.NavItem>
      </SettingsLayout.NavGroup>
      <SettingsLayout.NavGroup>
        {entry("Home", icons.house, null, true)}
        {entry("Analytics & Logs", icons.bars)}
        {entry("Domains", icons.globe)}
      </SettingsLayout.NavGroup>
      <SettingsLayout.NavGroup>
        <SettingsLayout.NavLabel>Build</SettingsLayout.NavLabel>
        {entry("Compute", icons.code, tail(true))}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", rowGap: 1, margin: "-1px 0 0", paddingLeft: 28 }}>
          <i style={{ position: "absolute", inset: "1px auto 1px 19px", width: 1, background: line }} />
          <SettingsLayout.NavItem href="#" style={subitem}>
            <span>Workers & Pages</span>
            {tail()}
          </SettingsLayout.NavItem>
          <SettingsLayout.NavItem href="#" style={subitem}>
            <span>Durable Objects</span>
          </SettingsLayout.NavItem>
          <SettingsLayout.NavItem href="#" style={subitem}>
            <span>Containers</span>
            {beta}
          </SettingsLayout.NavItem>
        </div>
        {entry("Storage", icons.database)}
      </SettingsLayout.NavGroup>
      <SettingsLayout.NavGroup>
        <SettingsLayout.NavLabel>Protect & Connect</SettingsLayout.NavLabel>
        {entry("Security", icons.shield)}
        {entry("Zero Trust", icons.lock, <span style={{ display: "flex", marginLeft: -2 }}>{beta}</span>)}
      </SettingsLayout.NavGroup>
      <div style={{ position: "absolute", inset: "auto -1px 0 0", boxSizing: "border-box", height: 48, borderTop: `1px solid ${line}`, background: "var(--color-kumo-base) padding-box" }}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-color-kumo-subtle)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: "absolute", left: 19, top: 14.5, width: 18, height: 18 }}
          aria-hidden
        >
          <path d="M21.25 6.72v10.56a2.97 2.97 0 0 1-2.97 2.97H5.72a2.97 2.97 0 0 1-2.97-2.97V6.72a2.97 2.97 0 0 1 2.97-2.97h12.56a2.97 2.97 0 0 1 2.97 2.97" />
          <path d="M6.25 7.25v9.5" />
        </svg>
      </div>
    </SettingsLayout.Nav>
  </SettingsLayout.Root>
);
