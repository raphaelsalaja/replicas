"use client";

import { OtpField } from "@replicas/ui";
import { Fragment, useId } from "react";

const LENGTH = 6;

export default function OtpFieldDemo() {
  const id = useId();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label htmlFor={id} style={{ fontSize: "var(--font-size-small)", color: "var(--text-secondary)" }}>
        Verification code
      </label>
      <OtpField.Root id={id} length={LENGTH} aria-describedby={`${id}-description`}>
        {Array.from({ length: LENGTH }, (_, index) => (
          <Fragment key={index}>
            {index === LENGTH / 2 ? <OtpField.Separator /> : null}
            <OtpField.Input aria-label={index === 0 ? undefined : `Character ${index + 1} of ${LENGTH}`} />
          </Fragment>
        ))}
      </OtpField.Root>
      <p
        id={`${id}-description`}
        style={{ margin: 0, fontSize: "var(--font-size-mini)", color: "var(--text-tertiary)" }}
      >
        Enter the code we sent to raphael@example.com
      </p>
    </div>
  );
}
