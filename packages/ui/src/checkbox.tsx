import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

export function Checkbox({ className, ...props }: Omit<BaseCheckbox.Root.Props, "className"> & { className?: string }) {
  return (
    <BaseCheckbox.Root className={className ? `${"ui-checkbox"} ${className}` : "ui-checkbox"} {...props}>
      <BaseCheckbox.Indicator
        className="ui-checkbox-indicator"
        render={(indicatorProps, state) => (
          <span {...indicatorProps}>
            {state.indeterminate ? (
              <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M2.5 5h5" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m2 5.25 2 2 4-4.5" />
              </svg>
            )}
          </span>
        )}
      />
    </BaseCheckbox.Root>
  );
}
