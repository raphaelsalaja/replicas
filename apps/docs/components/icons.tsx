const icon = { viewBox: "0 0 16 16", fill: "none", "aria-hidden": true } as const;
const stroke = { stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function SearchIcon() {
  return (
    <svg {...icon}>
      <circle cx="7" cy="7" r="4.5" {...stroke} />
      <path d="M10.5 10.5L13.5 13.5" {...stroke} />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg {...icon}>
      <path d="M2.5 5.5H13.5M2.5 10.5H13.5" {...stroke} />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg {...icon}>
      <path d="M4 4L12 12M12 4L4 12" {...stroke} />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg {...icon}>
      <path d="M4.5 6.5L8 10L11.5 6.5" {...stroke} />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg {...icon}>
      <path d="M3.5 8.5L6.5 11.5L12.5 4.5" {...stroke} />
    </svg>
  );
}

export function ChevronLeftIcon() {
  return (
    <svg {...icon}>
      <path d="M9.5 4.5L6 8L9.5 11.5" {...stroke} />
    </svg>
  );
}

export function ChevronRightIcon() {
  return (
    <svg {...icon}>
      <path d="M6.5 4.5L10 8L6.5 11.5" {...stroke} />
    </svg>
  );
}

export function ChevronUpDownIcon() {
  return (
    <svg {...icon}>
      <path d="M5.5 6L8 3.5L10.5 6M5.5 10L8 12.5L10.5 10" {...stroke} />
    </svg>
  );
}

export function GridIcon() {
  return (
    <svg {...icon}>
      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" {...stroke} />
      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" {...stroke} />
      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" {...stroke} />
      <rect x="9" y="9" width="4.5" height="4.5" rx="1" {...stroke} />
    </svg>
  );
}

export function BookIcon() {
  return (
    <svg {...icon}>
      <path d="M8 4.5C6.5 3.3 4.5 3 2.5 3.5V12.5C4.5 12 6.5 12.3 8 13.5M8 4.5C9.5 3.3 11.5 3 13.5 3.5V12.5C11.5 12 9.5 12.3 8 13.5M8 4.5V13.5" {...stroke} />
    </svg>
  );
}

export function InfoIcon() {
  return (
    <svg {...icon}>
      <circle cx="8" cy="8" r="5.5" {...stroke} />
      <path d="M8 7.5V10.5M8 5.5V5.6" {...stroke} />
    </svg>
  );
}

export function ArrowLeftIcon() {
  return (
    <svg {...icon}>
      <path d="M12.5 8H3.5M7 4.5L3.5 8L7 11.5" {...stroke} />
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg {...icon}>
      <path d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5" {...stroke} />
    </svg>
  );
}
