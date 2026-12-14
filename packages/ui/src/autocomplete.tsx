"use client";

import {
  Autocomplete as SdkAutocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteSeparator,
} from "@ui-sdk/react/autocomplete";
import type { ComponentProps, ReactNode } from "react";
import { ItemsProvider, ListItems } from "./items";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ items, children, ...props }: ComponentProps<typeof SdkAutocomplete>) {
  return (
    <SdkAutocomplete container={usePopupContainer()} items={items} {...props}>
      <ItemsProvider items={items as readonly unknown[] | undefined}>{children}</ItemsProvider>
    </SdkAutocomplete>
  );
}

function Input({ className, ...props }: Omit<ComponentProps<typeof AutocompleteInput>, "className"> & { className?: string }) {
  return <AutocompleteInput className={join("ui-autocomplete-input", className)} {...props} />;
}

type PopupProps = Omit<ComponentProps<typeof AutocompleteContent>, "className"> & { className?: string };

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <AutocompleteContent className={join("ui-autocomplete-popup", className)} side={side} align={align} sideOffset={sideOffset} {...props} />
  );
}

function List({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof AutocompleteList>, "className" | "children"> & {
  className?: string;
  children?: ReactNode | ((item: any) => ReactNode);
}) {
  return (
    <AutocompleteList className={join("ui-autocomplete-list", className)} {...props}>
      <ListItems>{children}</ListItems>
    </AutocompleteList>
  );
}

type ItemProps = Omit<ComponentProps<typeof AutocompleteItem>, "className"> & {
  className?: string;
  shortcut?: ReactNode;
};

function Item({ className, shortcut, children, ...props }: ItemProps) {
  return (
    <AutocompleteItem className={join("ui-autocomplete-item", className)} {...props}>
      <span className="ui-autocomplete-label">{children as ReactNode}</span>
      {shortcut !== undefined ? <span className="ui-autocomplete-shortcut">{shortcut}</span> : null}
    </AutocompleteItem>
  );
}

function Empty({ className, ...props }: Omit<ComponentProps<typeof AutocompleteEmpty>, "className"> & { className?: string }) {
  return <AutocompleteEmpty className={join("ui-autocomplete-empty", className)} {...props} />;
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof AutocompleteSeparator>, "className"> & { className?: string }) {
  return <AutocompleteSeparator className={join("ui-autocomplete-separator", className)} {...props} />;
}

export const Autocomplete = {
  Root,
  Input,
  Popup,
  List,
  Item,
  Empty,
  Separator,
};
