import type { ComponentProps, ReactNode } from "react";

// ui-sdk places a popup, moves focus into it and closes it again through its ref. Without one, an open popup is only
// its markup, so it can sit in the page like anything else.
function Still({ ref: _, hidden: __, ...props }: ComponentProps<"div">) {
  return <div data-side="bottom" {...props} data-still="" />;
}

export const still = { render: (props: object) => <Still {...props} /> };

/** A small page for a popup that covers one, with its backdrop. */
export const Stage = ({ children }: { children: ReactNode }) => (
  <div className="still-stage" inert>
    {children}
  </div>
);
