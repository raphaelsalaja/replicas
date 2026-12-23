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

export function ChevronDownIcon() {
  return (
    <svg {...icon}>
      <path d="M4.5 6.5L8 10L11.5 6.5" {...stroke} />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg {...icon}>
      <path d="M8 3.5V12.5M3.5 8H12.5" {...stroke} />
    </svg>
  );
}

export function MinusIcon() {
  return (
    <svg {...icon}>
      <path d="M3.5 8H12.5" {...stroke} />
    </svg>
  );
}

export function ComponentIcon() {
  return (
    <svg {...icon}>
      <path d="M8 2.75L13.25 8L8 13.25L2.75 8Z" {...stroke} strokeWidth={1.25} />
    </svg>
  );
}

export function FrameIcon() {
  return (
    <svg {...icon}>
      <path d="M5 2.5V13.5M11 2.5V13.5M2.5 5H13.5M2.5 11H13.5" {...stroke} strokeWidth={1.25} />
    </svg>
  );
}
