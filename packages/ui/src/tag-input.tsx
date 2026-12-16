"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxInput,
  ComboboxValue,
} from "@ui-sdk/react/combobox";
import { Combobox as ComboboxParts } from "./combobox";
import { ItemsProvider } from "./items";
import { join } from "./utils";

export type TagInputProps = {
  items: string[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  /** Keeps the placeholder beside the chosen tags instead of hiding it once there is one. */
  keepPlaceholder?: boolean;
  emptyLabel?: string;
  size?: string;
  className?: string;
  "aria-label"?: string;
};

export function TagInput({
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  keepPlaceholder = false,
  emptyLabel = "No results",
  size,
  className,
  "aria-label": ariaLabel,
}: TagInputProps) {
  return (
    <ItemsProvider items={items}>
    <Combobox
      items={items}
      multiple
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next as string[]) : undefined}
    >
      <div className={join("ui-tag-input", className)} data-size={size}>
      <ComboboxChips className="ui-tag-input-chips">
        <ComboboxValue>
          {(state) => {
            const selected = Array.isArray(state.value) ? state.value : [];
            return (
            <>
            {selected.map((item, index) => {
              const value = String(item);
              const label = state.labels[index] ?? value;
              return (
              <ComboboxChip key={value} className="ui-tag-input-chip" value={item} aria-description="Press Backspace or Delete to remove">
                <span className="ui-tag-input-chip-label">{label}</span>
                <ComboboxChipRemove className="ui-tag-input-chip-remove" aria-label={`Remove ${label}`}>
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M5 5l6 6m0-6l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </ComboboxChipRemove>
              </ComboboxChip>
              );
            })}
            <ComboboxInput className="ui-tag-input-input" aria-label={ariaLabel} placeholder={selected.length > 0 && !keepPlaceholder ? "" : placeholder} />
            </>
            );
          }}
        </ComboboxValue>
      </ComboboxChips>
      </div>
      <ComboboxParts.Popup>
        <ComboboxParts.Empty>{emptyLabel}</ComboboxParts.Empty>
        <ComboboxParts.List>
          {(item) => (
            <ComboboxParts.Item key={String(item)} value={String(item)}>
              {String(item)}
            </ComboboxParts.Item>
          )}
        </ComboboxParts.List>
      </ComboboxParts.Popup>
    </Combobox>
    </ItemsProvider>
  );
}
