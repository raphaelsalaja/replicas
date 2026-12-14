"use client";

import {
  Combobox as SdkCombobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  type ComboboxProps,
} from "@ui-sdk/react/combobox";
import { type ComponentProps, createContext, type ReactNode, type Ref, use, useCallback, useEffect, useState } from "react";
import { ItemsProvider, useListChildren } from "./items";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

// When the input sits inside the popup, ui-sdk needs the popup anchored to the trigger, the input focused on
// open and focus handed back to the trigger on close. The trigger and the input register here so the popup knows.
type Shared = { trigger: HTMLElement | null; setTrigger: (el: HTMLElement | null) => void; setInside: (inside: boolean) => void };
const SharedContext = createContext<Shared | null>(null);
const InPopupContext = createContext(false);
const AnchorContext = createContext<HTMLElement | null>(null);

const merge =
  <T,>(...refs: (Ref<T> | undefined)[]) =>
  (value: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(value);
      else if (ref) (ref as { current: T | null }).current = value;
    }
  };

function Root<T = string>({ items, children, onOpenChangeComplete, onOpenChange, onQueryChange, ...props }: ComboboxProps<T>) {
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const [inside, setInside] = useState(false);
  // A search field inside the popup starts empty on every open, rather than holding the chosen label.
  const [search, setSearch] = useState("");
  const searching = inside && props.query === undefined;
  return (
    <SdkCombobox
      container={usePopupContainer()}
      items={items}
      {...(searching ? { query: search } : {})}
      onQueryChange={(query, details) => {
        setSearch(query);
        onQueryChange?.(query, details);
      }}
      onOpenChange={(open, details) => {
        if (open) setSearch("");
        onOpenChange?.(open, details);
      }}
      onOpenChangeComplete={(open: boolean) => {
        if (!open && inside) trigger?.focus();
        onOpenChangeComplete?.(open);
      }}
      {...props}
    >
      <SharedContext value={{ trigger, setTrigger, setInside }}>
        <AnchorContext value={inside ? trigger : null}>
          <ItemsProvider items={items as readonly unknown[] | undefined}>{children}</ItemsProvider>
        </AnchorContext>
      </SharedContext>
    </SdkCombobox>
  );
}

function Trigger({ className, ref, ...props }: Omit<ComponentProps<typeof ComboboxTrigger>, "className"> & { className?: string }) {
  const shared = use(SharedContext);
  const setTrigger = shared?.setTrigger;
  const register = useCallback((el: HTMLElement | null) => setTrigger?.(el), [setTrigger]);
  return <ComboboxTrigger ref={merge(ref, register)} className={join("ui-combobox-trigger", className)} {...props} />;
}

type PopupProps = Omit<ComponentProps<typeof ComboboxContent>, "className"> & { className?: string };

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, anchor, ...props }: PopupProps) {
  const trigger = use(AnchorContext);
  return (
    <InPopupContext value>
      <ComboboxContent
        className={join("ui-combobox-popup", className)}
        side={side}
        align={align}
        sideOffset={sideOffset}
        anchor={anchor ?? trigger ?? undefined}
        {...props}
      />
    </InPopupContext>
  );
}

function Input({ className, autoFocus, ...props }: Omit<ComponentProps<typeof ComboboxInput>, "className"> & { className?: string }) {
  const inPopup = use(InPopupContext);
  const setInside = use(SharedContext)?.setInside;
  useEffect(() => {
    if (!inPopup || !setInside) return;
    setInside(true);
    return () => setInside(false);
  }, [inPopup, setInside]);
  return <ComboboxInput className={join("ui-combobox-input", className)} autoFocus={autoFocus ?? inPopup} {...props} />;
}

function List({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof ComboboxList>, "className" | "children"> & {
  className?: string;
  children?: ReactNode | ((item: any) => ReactNode);
}) {
  return (
    <ComboboxList className={join("ui-combobox-list", className)} {...props}>
      {useListChildren(children)}
    </ComboboxList>
  );
}

type ItemProps = Omit<ComponentProps<typeof ComboboxItem>, "className"> & {
  className?: string;
  shortcut?: ReactNode;
};

function Item({ className, shortcut, children, ...props }: ItemProps) {
  return (
    <ComboboxItem className={join("ui-combobox-item", className)} {...props}>
      <span className="ui-combobox-label">{children as ReactNode}</span>
      <ComboboxItemIndicator className="ui-combobox-indicator">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </ComboboxItemIndicator>
      {shortcut !== undefined ? <span className="ui-combobox-shortcut">{shortcut}</span> : null}
    </ComboboxItem>
  );
}

function Empty({ className, ...props }: Omit<ComponentProps<typeof ComboboxEmpty>, "className"> & { className?: string }) {
  return <ComboboxEmpty className={join("ui-combobox-empty", className)} {...props} />;
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof ComboboxSeparator>, "className"> & { className?: string }) {
  return <ComboboxSeparator className={join("ui-combobox-separator", className)} {...props} />;
}

export const Combobox = {
  Root,
  Trigger,
  Value: ComboboxValue,
  Popup,
  Input,
  List,
  Item,
  Empty,
  Separator,
};
