"use client";

import { InputGroup } from "@replicas/ui";

export default function InputGroupDemo() {
  return (
    <InputGroup.Root style={{ width: 280 }}>
      <InputGroup.Addon>
        <svg viewBox="0 0 16 16" fill="none" width="16" height="16" aria-hidden>
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </InputGroup.Addon>
      <InputGroup.Input placeholder="Search issues" aria-label="Search issues" />
      <InputGroup.Addon>⌘F</InputGroup.Addon>
    </InputGroup.Root>
  );
}
