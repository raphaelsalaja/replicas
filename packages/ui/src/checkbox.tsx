import { Checkbox as SdkCheckbox, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import type { ComponentProps } from "react";

export function Checkbox({ className, ...props }: Omit<ComponentProps<typeof SdkCheckbox>, "className"> & { className?: string }) {
  return (
    <SdkCheckbox className={className ? `ui-checkbox ${className}` : "ui-checkbox"} {...props}>
      <CheckboxIndicator className="ui-checkbox-indicator">
        {(state) =>
          state.indeterminate ? (
            <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M2.5 5h5" />
            </svg>
          ) : (
            <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m2 5.25 2 2 4-4.5" />
            </svg>
          )
        }
      </CheckboxIndicator>
    </SdkCheckbox>
  );
}
