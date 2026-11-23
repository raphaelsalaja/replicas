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

export function ChevronRightIcon() {
  return (
    <svg {...icon}>
      <path d="M6.5 4.5L10 8L6.5 11.5" {...stroke} />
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
