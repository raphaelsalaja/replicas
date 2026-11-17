import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Combobox } from "./combobox";
import { join } from "./utils";

export type TagInputProps = {
  items: string[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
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
  emptyLabel = "No results",
  size,
  className,
  "aria-label": ariaLabel,
}: TagInputProps) {
  return (
    <BaseCombobox.Root
      items={items}
      multiple
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next as string[]) : undefined}
    >
      <BaseCombobox.InputGroup className={join("ui-tag-input", className)} data-size={size}>
        <BaseCombobox.Value>
          {(selected: string[]) => (
            <BaseCombobox.Chips className="ui-tag-input-chips" aria-label={selected.length > 0 ? "Selected" : undefined}>
              {selected.map((item) => (
                <BaseCombobox.Chip
                  key={item}
                  className="ui-tag-input-chip"
                  aria-description="Press Backspace or Delete to remove"
                >
                  <span className="ui-tag-input-chip-label">{item}</span>
                  <BaseCombobox.ChipRemove className="ui-tag-input-chip-remove" aria-label={`Remove ${item}`}>
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path d="M5 5l6 6m0-6l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </BaseCombobox.ChipRemove>
                </BaseCombobox.Chip>
              ))}
              <BaseCombobox.Input
                className="ui-tag-input-input"
                aria-label={ariaLabel}
                placeholder={selected.length > 0 ? "" : placeholder}
              />
            </BaseCombobox.Chips>
          )}
        </BaseCombobox.Value>
      </BaseCombobox.InputGroup>
      <Combobox.Popup>
        <Combobox.Empty>{emptyLabel}</Combobox.Empty>
        <Combobox.List>
          {(item: string) => (
            <Combobox.Item key={item} value={item}>
              {item}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Popup>
    </BaseCombobox.Root>
  );
}
