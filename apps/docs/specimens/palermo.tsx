import {
  AlertDialog,
  Avatar,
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
  ContextMenu,
  Dialog,
  Drawer,
  Empty,
  Field,
  FileTree,
  Input,
  InputGroup,
  Kbd,
  Menu,
  Popover,
  PreviewCard,
  Progress,
  RadioGroup,
  ScrollArea,
  Select,
  Textarea,
  Toast,
  Toggle,
  ToggleGroup,
  Toolbar,
  Tooltip,
} from "@replicas/ui";
import type { CSSProperties, ReactNode } from "react";

// What each palermo.tryprofound.com example holds, rebuilt from the replicas' own parts.

const icons = {
  edit: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 4H8.8C7.11984 4 6.27976 4 5.63803 4.32698C5.07354 4.6146 4.6146 5.07354 4.32698 5.63803C4 6.27976 4 7.11984 4 8.8V15.2C4 16.8802 4 17.7202 4.32698 18.362C4.6146 18.9265 5.07354 19.3854 5.63803 19.673C6.27976 20 7.11984 20 8.8 20H15.2C16.8802 20 17.7202 20 18.362 19.673C18.9265 19.3854 19.3854 18.9265 19.673 18.362C20 17.7202 20 16.8802 20 15.2V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 15V12.4142C9 12.149 9.10536 11.8946 9.29289 11.7071L17.25 3.74998C18.0784 2.92156 19.4216 2.92156 20.25 3.74998C21.0784 4.57841 21.0784 5.92155 20.25 6.74998L12.2929 14.7071C12.1054 14.8946 11.851 15 11.5858 15H9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="round"/>
    </svg>
  ),
  duplicate: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M15 9V5.25C15 4.00736 13.9926 3 12.75 3H5.25C4.00736 3 3 4.00736 3 5.25V12.75C3 13.9926 4.00736 15 5.25 15H9M11.25 9H18.75C19.9926 9 21 10.0074 21 11.25V18.75C21 19.9926 19.9926 21 18.75 21H11.25C10.0074 21 9 19.9926 9 18.75V11.25C9 10.0074 10.0074 9 11.25 9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  share: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M20 14.75V17C20 18.6569 18.6569 20 17 20H7C5.34315 20 4 18.6569 4 17V14.75M12 4V15.25M12 4L16.5 8.5M12 4L7.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 6.5L5.80734 18.2064C5.91582 19.7794 7.22348 21 8.80023 21H15.1998C16.7765 21 18.0842 19.7794 18.1927 18.2064L19 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 11V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14 11V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3.5 6H20.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.07092 5.74621C8.42348 3.89745 10.0485 2.5 12 2.5C13.9515 2.5 15.5765 3.89745 15.9291 5.74621" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  open: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M18 15V6M18 6H9M18 6L6.25 17.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  external: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 4H8.8C7.11984 4 6.27976 4 5.63803 4.32698C5.07354 4.6146 4.6146 5.07354 4.32698 5.63803C4 6.27976 4 7.11984 4 8.8V15.2C4 16.8802 4 17.7202 4.32698 18.362C4.6146 18.9265 5.07354 19.3854 5.63803 19.673C6.27976 20 7.11984 20 8.8 20H15.2C16.8802 20 17.7202 20 18.362 19.673C18.9265 19.3854 19.3854 18.9265 19.673 18.362C20 17.7202 20 16.8802 20 15.2V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14 4H20M20 4V10M20 4L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  pencil: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M13.5 5.99997L15.25 4.24997C16.4926 3.00733 18.5074 3.00733 19.75 4.24997C20.9926 5.49261 20.9926 7.50733 19.75 8.74997L18 10.5L7.79289 20.7071C7.60536 20.8946 7.351 21 7.08579 21H3V16.9142C3 16.649 3.10536 16.3946 3.29289 16.2071L13.5 5.99997Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13.5 6L18 10.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 18C14.866 18 18 14.866 18 11C18 7.13401 14.866 4 11 4C7.13401 4 4 7.13401 4 11C4 14.866 7.13401 18 11 18Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M20 20L16.05 16.05" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6.12946 12.4188L12.292 3.79125C12.9183 2.91443 14.2976 3.51201 14.0863 4.5686L13.1196 9.40194C13.0577 9.71134 13.2944 10 13.6099 10H17.0568C17.8702 10 18.3433 10.9194 17.8705 11.5812L11.708 20.2088C11.0817 21.0856 9.7024 20.488 9.91372 19.4314L10.8804 14.5981C10.9423 14.2887 10.7056 14 10.3901 14H6.94319C6.12982 14 5.65669 13.0806 6.12946 12.4188Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
      <path d="M12 21C10.067 21 8.5 16.9706 8.5 12C8.5 7.02944 10.067 3 12 3C13.933 3 15.5 7.02944 15.5 12C15.5 16.9706 13.933 21 12 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
      <path d="M21 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
    </svg>
  ),
  documents: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 3H13.7574C14.553 3 15.3161 3.31607 15.8787 3.87868L19.1213 7.12132C19.6839 7.68393 20 8.44699 20 9.24264V15C20 16.6569 18.6569 18 17 18H11C9.34315 18 8 16.6569 8 15V6C8 4.34315 9.34315 3 11 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 18C17 19.6569 15.6569 21 14 21H8C6.34315 21 5 19.6569 5 18V9C5 7.34315 6.34315 6 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15 3V6C15 7.10457 15.8954 8 17 8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 5.5V12M12 12V18.5M12 12H5.5M12 12H18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  userPlus: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 20H7.75C6.09315 20 4.69455 18.6232 5.20302 17.0463C6.12257 14.1946 8.42872 12 12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="7.75" r="4.25" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M18 14V20M21 17H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M15 9V5.25C15 4.00736 13.9926 3 12.75 3H5.25C4.00736 3 3 4.00736 3 5.25V12.75C3 13.9926 4.00736 15 5.25 15H9M11.25 9H18.75C19.9926 9 21 10.0074 21 11.25V18.75C21 19.9926 19.9926 21 18.75 21H11.25C10.0074 21 9 19.9926 9 18.75V11.25C9 10.0074 10.0074 9 11.25 9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  bold: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M4 7.33268C4 7.70088 4.29848 7.99935 4.66667 7.99935H8.66667C10.1394 7.99935 11.3333 6.80542 11.3333 5.33268C11.3333 3.85992 10.1394 2.66602 8.66667 2.66602H4.66667C4.29848 2.66602 4 2.9645 4 3.33268V7.33268Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="square" strokeLinejoin="round"/>
      <path d="M8.66667 8H9.33333C10.8061 8 12 9.19393 12 10.6667C12 12.1394 10.8061 13.3333 9.33333 13.3333H4.66667C4.29848 13.3333 4 13.0349 4 12.6667V8" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="square" strokeLinejoin="round"/>
    </svg>
  ),
  italic: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M10 4L14.5 4L19 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14.5 4L9.5 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 20H9.5L14 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  underline: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 21H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M6 4V12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  alignLeft: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 5H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 12H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 19H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  alignCenter: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 5H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 19H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  alignRight: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 5H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 19H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  link: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M10 19.0004L9.82843 19.1719C8.26634 20.734 5.73368 20.734 4.17158 19.1719L3.82843 18.8288C2.26634 17.2667 2.26633 14.734 3.82843 13.1719L7.17158 9.8288C8.73368 8.2667 11.2663 8.2667 12.8284 9.8288L13.1716 10.1719C13.8252 10.8256 14.2053 11.6491 14.312 12.5004" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.68799 12.5004C9.79463 13.3516 10.1748 14.1752 10.8284 14.8288L11.1715 15.1719C12.7336 16.734 15.2663 16.734 16.8284 15.1719L20.1715 11.8288C21.7336 10.2667 21.7336 7.73404 20.1715 6.17194L19.8284 5.8288C18.2663 4.2667 15.7336 4.2667 14.1715 5.8288L14 6.00037" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  comment: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M14.9998 8.99999H8.99976M14.9998 13H8.99976M11.9977 20.5358L14.7377 18.2657C14.9171 18.1171 15.1427 18.0358 15.3757 18.0358L17.002 18.0358C18.6588 18.0358 20.002 16.6926 20.002 15.0358V7C20.002 5.34314 18.6588 4 17.0019 4L7.00195 4.00002C5.3451 4.00002 4.00195 5.34317 4.00195 7.00002V15.0358C4.00195 16.6926 5.3451 18.0358 7.00195 18.0358H8.65157C8.8865 18.0358 9.11393 18.1185 9.29398 18.2694L11.9977 20.5358Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  info: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 11H12V16M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 7.25C11.5858 7.25 11.25 7.58579 11.25 8C11.25 8.41421 11.5858 8.75 12 8.75C12.4142 8.75 12.75 8.41421 12.75 8C12.75 7.58579 12.4142 7.25 12 7.25Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5"/>
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 8.8846V11.9192M12 15H12.01M9.48223 4.43254L3.45153 14.3633C2.22395 16.3848 3.64405 19 5.9693 19H18.0307C20.3559 19 21.7761 16.3848 20.5485 14.3633L14.5178 4.43254C13.3578 2.52249 10.6422 2.52249 9.48223 4.43254ZM12.25 15C12.25 15.1381 12.1381 15.25 12 15.25C11.8619 15.25 11.75 15.1381 11.75 15C11.75 14.8619 11.8619 14.75 12 14.75C12.1381 14.75 12.25 14.8619 12.25 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  chevronDown: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 9.5L12 15.5L18 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  folder: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8.75736 4H6C4.34315 4 3 5.34315 3 7V16C3 17.6569 4.34315 19 6 19H18C19.6569 19 21 17.6569 21 16V9C21 7.34315 19.6569 6 18 6H13.2426C12.447 6 11.6839 5.68393 11.1213 5.12132L10.8787 4.87868C10.3161 4.31607 9.55301 4 8.75736 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M21 13C21 11.3431 19.6569 10 18 10H6C4.34315 10 3 11.3431 3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  folderOpen: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 8.5V7C3 5.34315 4.34315 4 6 4H8.75736C9.55301 4 10.3161 4.31607 10.8787 4.87868L11.1213 5.12132C11.6839 5.68393 12.447 6 13.2426 6H18.5C19.8807 6 21 7.11929 21 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M1.45453 14.6727C0.989352 13.3702 1.95495 12 3.33801 12H20.662C22.0451 12 23.0106 13.3702 22.5455 14.6727L21.474 17.6727C21.1898 18.4687 20.4358 19 19.5906 19H4.40944C3.56421 19 2.81024 18.4687 2.52595 17.6727L1.45453 14.6727Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  file: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12.1716 3H8C6.34315 3 5 4.34315 5 6V18C5 19.6569 6.34315 21 8 21H16C17.6569 21 19 19.6569 19 18V9.82843C19 9.29799 18.7893 8.78929 18.4142 8.41421L13.5858 3.58579C13.2107 3.21071 12.702 3 12.1716 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M13 3.5V7C13 8.10457 13.8954 9 15 9H18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M9 13H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M9 17H15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
};

const text: CSSProperties = { margin: 0, fontSize: "var(--font-size-small)", fontWeight: "var(--font-weight-normal)", lineHeight: "18px" };
const muted: CSSProperties = { ...text, color: "var(--text-secondary)" };
const line = "1px solid var(--color-fill-quaternary)";
const row: CSSProperties = { display: "flex", alignItems: "center", gap: 8 };
const column = (gap: number): CSSProperties => ({ display: "flex", flexDirection: "column", gap });
const sized = (icon: ReactNode, size: number, style?: CSSProperties) => (
  <span style={{ display: "flex", flexShrink: 0, width: size, height: size, ...style }}>{icon}</span>
);

const closer: CSSProperties = {
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  width: 24,
  height: 24,
  padding: 0,
  border: 0,
  borderRadius: 8,
  background: "none",
  color: "var(--color-fill-secondary)",
};
const closeIcon = sized(icons.close, 16);

export const AlertDialogSpecimen = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger render={<Button>Publish</Button>} />
    <AlertDialog.Popup>
      <div style={{ ...column(8), padding: 20 }}>
        <div style={{ ...row, justifyContent: "space-between" }}>
          <AlertDialog.Title>Publish this report?</AlertDialog.Title>
          <AlertDialog.Close aria-label="Close" style={closer}>
            {closeIcon}
          </AlertDialog.Close>
        </div>
        <AlertDialog.Description style={{ width: "calc(100% - 24px)" }}>
          Everyone in Northwind Coffee can see the weekly visibility report once it is published. You can unpublish it later.
        </AlertDialog.Description>
      </div>
      <div style={{ ...row, justifyContent: "flex-end", padding: 20, borderTop: line }}>
        <AlertDialog.Close render={<Button variant="secondary" />}>Cancel</AlertDialog.Close>
        <AlertDialog.Close render={<Button variant="primary" />}>Publish</AlertDialog.Close>
      </div>
    </AlertDialog.Popup>
  </AlertDialog.Root>
);

const banner = (variant: string, icon: ReactNode, title: string, description: string) => (
  <Banner.Root variant={variant} style={{ width: 576 }}>
    <Banner.Icon>{icon}</Banner.Icon>
    <Banner.Content>
      <Banner.Title>{title}</Banner.Title>
      <Banner.Description>{description}</Banner.Description>
    </Banner.Content>
  </Banner.Root>
);

export const BannerWarningSpecimen = () =>
  banner("warning", icons.warning, "Shopify is not enabled for this organization", "Switch to an organization with Shopify enabled, or contact your administrator.");

export const BannerNeutralSpecimen = () =>
  banner("neutral", icons.info, "Migrated from Projects v1", "Tasks became suggestions, chats were moved over read-only, and the report was added as context.");

export const ButtonGroupSpecimen = () => (
  <ButtonGroup variant="primary">
    <Button>
      {icons.plus}
      Create
    </Button>
    <Button aria-label="More">{icons.chevronDown}</Button>
  </ButtonGroup>
);

export const CardSpecimen = () => (
  <Card.Root style={{ width: 384 }}>
    <Card.Header>
      <Card.Title>Share of voice</Card.Title>
      <Card.Description>Your brand appeared in 38% of ChatGPT answers about project management tools this week.</Card.Description>
    </Card.Header>
  </Card.Root>
);

const engines = ["ChatGPT", "Perplexity", "Google AI Overviews", "Gemini", "Claude"];

export const CheckboxGroupSpecimen = () => (
  <CheckboxGroup aria-label="Answer engines" defaultValue={["ChatGPT", "Perplexity"]} style={{ width: 256, paddingLeft: 20 }}>
    {engines.map((name) => (
      <label key={name} style={{ ...row, height: 24, padding: "0 6px", color: "var(--text-primary)", fontSize: 13, fontWeight: 500, lineHeight: "18px" }}>
        <Checkbox value={name} />
        {name}
      </label>
    ))}
  </CheckboxGroup>
);

export const CollapsibleSpecimen = () => (
  <Collapsible.Root defaultOpen>
    <Collapsible.Trigger>3 sources cited</Collapsible.Trigger>
    <Collapsible.Panel>nytimes.com</Collapsible.Panel>
  </Collapsible.Root>
);

const people = [
  { value: "maya", label: "Maya Chen", initials: "MC" },
  { value: "jordan", label: "Jordan Ellis", initials: "JE" },
  { value: "priya", label: "Priya Raman", initials: "PR" },
  { value: "samuel", label: "Samuel Ortiz", initials: "SO" },
];

export const ComboboxSpecimen = () => (
  <Combobox.Root items={people}>
    <Combobox.Trigger aria-label="Approver">Add approver</Combobox.Trigger>
    <Combobox.Popup style={{ width: 280 }}>
      <Combobox.Input placeholder="Search people" />
      <Combobox.List>
        {({ value, label: name, initials }: (typeof people)[number]) => (
          <Combobox.Item key={value} value={value}>
            <span style={row}>
              <Avatar.Root style={{ width: 20, height: 20 }}>
                <Avatar.Fallback style={{ fontSize: 7 }}>{initials}</Avatar.Fallback>
              </Avatar.Root>
              {name}
            </span>
          </Combobox.Item>
        )}
      </Combobox.List>
    </Combobox.Popup>
  </Combobox.Root>
);

type Entry = { value: string; label: string; icon: ReactNode };
type Group = { value: string; items: Entry[] };
const commands: Group[] = [
  {
    value: "Go to",
    items: [
      { value: "insights", label: "Answer engine insights", icon: icons.bolt },
      { value: "analytics", label: "Agent analytics", icon: icons.globe },
      { value: "reports", label: "Reports", icon: icons.documents },
    ],
  },
  {
    value: "Actions",
    items: [
      { value: "track", label: "Track a new prompt", icon: icons.plus },
      { value: "invite", label: "Invite a teammate", icon: icons.userPlus },
      { value: "export", label: "Export citations as CSV", icon: icons.share },
    ],
  },
];

const hint = (keys: ReactNode, label: string) => (
  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
    <span style={{ display: "flex", gap: 4 }}>{keys}</span>
    {label}
  </span>
);

export const CommandPaletteSpecimen = () => (
  <CommandPalette.Root>
    <CommandPalette.Trigger render={<Button />}>Search</CommandPalette.Trigger>
    <CommandPalette.Popup items={commands}>
      <CommandPalette.Input placeholder="Search pages and actions" />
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
        {hint([<Kbd key="up">↑</Kbd>, <Kbd key="down">↓</Kbd>], "navigate")}
        {hint(<Kbd>↵</Kbd>, "open")}
        {hint(<Kbd>esc</Kbd>, "close")}
      </CommandPalette.Footer>
    </CommandPalette.Popup>
  </CommandPalette.Root>
);

const entry = (icon: ReactNode, name: string) => (
  <span style={row}>
    {icon}
    {name}
  </span>
);
const danger = { color: "var(--color-fill-red)" };

export const ContextMenuSpecimen = () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger style={{ padding: 40 }}>Right-click</ContextMenu.Trigger>
    <ContextMenu.Popup>
      <ContextMenu.Item>{entry(icons.open, "Open")}</ContextMenu.Item>
      <ContextMenu.Item>{entry(icons.external, "Open in new tab")}</ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item>{entry(icons.pencil, "Rename")}</ContextMenu.Item>
      <ContextMenu.Item>{entry(icons.duplicate, "Duplicate")}</ContextMenu.Item>
      <ContextMenu.Item>{entry(icons.share, "Share")}</ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item style={danger}>{entry(icons.trash, "Delete")}</ContextMenu.Item>
    </ContextMenu.Popup>
  </ContextMenu.Root>
);

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Account</Button>} />
    <Menu.Popup>
      <Menu.Item>{entry(icons.edit, "Rename")}</Menu.Item>
      <Menu.Item>{entry(icons.duplicate, "Duplicate")}</Menu.Item>
      <Menu.Item>{entry(icons.share, "Share")}</Menu.Item>
      <Menu.Separator />
      <Menu.Item style={danger}>{entry(icons.trash, "Delete")}</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

const label: CSSProperties = { color: "var(--popup-text)", fontSize: 13, fontWeight: 500, lineHeight: "18px" };

const cadence = (value: string, name: string, detail: string) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 8, width: "100%", boxSizing: "border-box", padding: "8px 6px" }}>
    <RadioGroup.Item value={value} aria-label={name} />
    <div style={column(4)}>
      <span style={{ ...label, color: "var(--text-primary)" }}>{name}</span>
      <span style={muted}>{detail}</span>
    </div>
  </div>
);

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button>Create report</Button>} />
    <Dialog.Popup>
      <div style={{ ...column(8), padding: 20, borderBottom: line }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <Dialog.Title>Create report</Dialog.Title>
          <Dialog.Close aria-label="Close" style={closer}>
            {closeIcon}
          </Dialog.Close>
        </div>
        <p style={muted}>Share visibility trends for your brand with your team.</p>
      </div>
      <div style={{ ...column(16), padding: 20 }}>
        <div style={column(8)}>
          <span style={label}>Report name</span>
          <Input size="small" style={{ color: "var(--popup-text)" }} aria-label="Report name" defaultValue="Q3 answer engine report" />
        </div>
        <RadioGroup.Root aria-label="Cadence" defaultValue="weekly">
          {cadence("weekly", "Weekly", "Sent every Monday morning.")}
          {cadence("monthly", "Monthly", "Sent on the first day of the month.")}
        </RadioGroup.Root>
      </div>
      <div style={{ ...row, justifyContent: "flex-end", padding: 20, borderTop: line }}>
        <Dialog.Close render={<Button variant="ghost" />}>Cancel</Dialog.Close>
        <Dialog.Close render={<Button variant="primary" />}>Create</Dialog.Close>
      </div>
    </Dialog.Popup>
  </Dialog.Root>
);

export const DrawerSpecimen = () => (
  <Drawer.Root swipeDirection="right">
    <Drawer.Trigger render={<Button>Edit segment</Button>} />
    <Drawer.Popup style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ ...row, boxSizing: "border-box", justifyContent: "space-between", height: 44, padding: "0 18px 0 16px", borderBottom: line, background: "var(--color-bg-primary)" }}>
        <Drawer.Title>Edit audience segment</Drawer.Title>
        <Drawer.Close aria-label="Close" style={closer}>
          {closeIcon}
        </Drawer.Close>
      </div>
      <div style={{ ...column(16), flex: 1, padding: "24px 32px" }}>
        <div style={column(8)}>
          <span style={label}>Segment name</span>
          <Input aria-label="Segment name" placeholder="Small business owners" />
        </div>
        <div style={column(8)}>
          <span style={label}>Region</span>
          <Input aria-label="Region" placeholder="United States" />
        </div>
        <div style={column(8)}>
          <span style={label}>Description</span>
          <Textarea aria-label="Description" placeholder="Founders and operators of companies with fewer than 50 employees." style={{ height: 88 }} />
        </div>
      </div>
      <div style={{ ...row, justifyContent: "flex-end", padding: 16, borderTop: line }}>
        <Drawer.Close render={<Button variant="ghost" />}>Cancel</Drawer.Close>
        <Drawer.Close render={<Button variant="primary" />}>Save</Drawer.Close>
      </div>
    </Drawer.Popup>
  </Drawer.Root>
);

export const EmptySpecimen = () => (
  <Empty.Root style={{ width: 310 }}>
    <Empty.Icon>{icons.documents}</Empty.Icon>
    <Empty.Title>No reports yet</Empty.Title>
    <Empty.Description>Reports appear here once you schedule your first one.</Empty.Description>
  </Empty.Root>
);

export const FieldSpecimen = () => (
  <Field.Root style={{ width: 384 }}>
    <Field.Label>Brand name</Field.Label>
    <Field.Control placeholder="Acme" />
  </Field.Root>
);

export const FileTreeSpecimen = () => (
  <FileTree.Root style={{ width: 384 }}>
    <FileTree.Folder name="Marketing" defaultOpen>
      <FileTree.Folder name="Campaigns" />
      <FileTree.File name="Brand guidelines.pdf" />
    </FileTree.Folder>
    <FileTree.Folder name="Research" />
  </FileTree.Root>
);

export const InputGroupSpecimen = () => (
  <InputGroup.Root style={{ width: 384 }}>
    <InputGroup.Addon>{icons.search}</InputGroup.Addon>
    <InputGroup.Input aria-label="Search" placeholder="Search prompts" />
  </InputGroup.Root>
);

export const PopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button>Share</Button>} />
    <Popover.Popup>
      <Popover.Title>Share report</Popover.Title>
      <Popover.Description>Anyone in your organization with the link can view this visibility report.</Popover.Description>
      <div style={{ ...row, justifyContent: "flex-end", marginTop: 12 }}>
        <Popover.Close render={<Button variant="ghost" size="small" />}>Cancel</Popover.Close>
        <Button variant="primary" size="small">
          {icons.copy}
          Copy link
        </Button>
      </div>
    </Popover.Popup>
  </Popover.Root>
);

export const PreviewCardSpecimen = () => (
  <PreviewCard.Root>
    <PreviewCard.Trigger href="#">Wirecutter</PreviewCard.Trigger>
    <PreviewCard.Popup>
      <span style={{ color: "var(--text-tertiary)", fontSize: 12, fontWeight: 500, lineHeight: "16px" }}>Wirecutter</span>
      <span style={{ color: "var(--text-primary)", fontSize: 14, fontWeight: 500, lineHeight: "20px" }}>
        The best coffee subscriptions, tested by our editors
      </span>
      <span style={muted}>
        We brewed beans from 14 roasters over three months. Northwind Coffee arrived freshest and had the most flexible delivery schedule.
      </span>
    </PreviewCard.Popup>
  </PreviewCard.Root>
);

export const ProgressSpecimen = () => (
  <Progress.Root value={25} aria-label="Progress" style={{ width: 384 }}>
    <Progress.Track />
  </Progress.Root>
);

export const ScrollAreaSpecimen = () => (
  <ScrollArea.Root style={{ width: 384, height: 200 }}>
    <ScrollArea.Viewport>
      <ScrollArea.Content>
        <div style={{ height: 467 }}>Best project management software for startups</div>
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical" />
  </ScrollArea.Root>
);

const statuses = [
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
];

export const SelectSpecimen = () => (
  <Select.Root items={statuses} defaultValue="active">
    <Select.Trigger aria-label="Status">
      <Select.Value />
    </Select.Trigger>
    <Select.Popup>
      {statuses.map(({ value, label: name }) => (
        <Select.Item key={value} value={value}>
          {name}
        </Select.Item>
      ))}
    </Select.Popup>
  </Select.Root>
);

function Save() {
  const manager = Toast.useToastManager();
  return <Button onClick={() => manager.add({ title: "Report saved", description: "Your visibility report is ready to share." })}>Save</Button>;
}

export const ToastSpecimen = () => (
  <Toast.Provider>
    <Save />
  </Toast.Provider>
);

export const ToggleGroupSpecimen = () => (
  <ToggleGroup defaultValue={["visibility"]} size="regular" aria-label="Metric">
    {["Visibility", "Citations", "Sentiment"].map((name) => (
      <Toggle key={name} value={name.toLowerCase()}>
        {name}
      </Toggle>
    ))}
  </ToggleGroup>
);

const tool = (name: string, icon: ReactNode, props?: { "data-pressed"?: ""; disabled?: boolean }) => (
  <Toolbar.Button aria-label={name} {...props}>
    {icon}
  </Toolbar.Button>
);

export const ToolbarSpecimen = () => (
  <Toolbar.Root aria-label="Formatting">
    {tool("Bold", icons.bold, { "data-pressed": "" })}
    {tool("Italic", icons.italic)}
    {tool("Underline", icons.underline)}
    <Toolbar.Separator />
    {tool("Align left", icons.alignLeft, { "data-pressed": "" })}
    {tool("Align center", icons.alignCenter)}
    {tool("Align right", icons.alignRight)}
    <Toolbar.Separator />
    {tool("Link", icons.link)}
    {tool("Comment", icons.comment, { disabled: true })}
  </Toolbar.Root>
);

export const TooltipSpecimen = () => (
  <Tooltip content="Copy link">
    <Button>Copy</Button>
  </Tooltip>
);
