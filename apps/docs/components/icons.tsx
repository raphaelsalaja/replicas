const icon = { viewBox: "0 0 16 16", fill: "none", "aria-hidden": true } as const;
const stroke = { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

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
      <path d="M5.5 7L8 9.5L10.5 7" {...stroke} />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg {...icon}>
      <path d="M8 2.5V13.5M2.5 8H13.5" {...stroke} />
    </svg>
  );
}

export function MinusIcon() {
  return (
    <svg {...icon}>
      <path d="M2.5 8H13.5" {...stroke} />
    </svg>
  );
}

export function FitIcon() {
  return (
    <svg {...icon}>
      <path d="M2.5 5.5V2.5H5.5M10.5 2.5H13.5V5.5M13.5 10.5V13.5H10.5M5.5 13.5H2.5V10.5" {...stroke} />
      <path d="M5.5 5.5H10.5V10.5H5.5Z" {...stroke} />
    </svg>
  );
}

export function AllIcon() {
  return (
    <svg {...icon}>
      <path d="M2.5 2.5H6.5V6.5H2.5ZM9.5 2.5H13.5V6.5H9.5ZM2.5 9.5H6.5V13.5H2.5ZM9.5 9.5H13.5V13.5H9.5Z" {...stroke} />
    </svg>
  );
}

export function ComponentIcon() {
  return (
    <svg {...icon}>
      <path d="M8 2.75L13.25 8L8 13.25L2.75 8Z" {...stroke} />
    </svg>
  );
}

// Dashed, because the app has none to copy.
export function ConceptIcon() {
  return (
    <svg {...icon}>
      <path d="M8 2.75L13.25 8L8 13.25L2.75 8Z" pathLength={16} strokeDasharray="2.4 1.6" strokeDashoffset={1.2} {...stroke} />
    </svg>
  );
}

export function FrameIcon() {
  return (
    <svg {...icon}>
      <path d="M5 2.5V13.5M11 2.5V13.5M2.5 5H13.5M2.5 11H13.5" {...stroke} />
    </svg>
  );
}

export function SystemIcon() {
  return (
    <svg {...icon}>
      <path d="M2.5 3.5H13.5V10.5H2.5ZM6 13.5H10M8 10.5V13.5" {...stroke} />
    </svg>
  );
}

export function LightIcon() {
  return (
    <svg {...icon}>
      <circle cx="8" cy="8" r="2.5" {...stroke} />
      <path
        d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.46 4.46M11.54 11.54L12.6 12.6M12.6 3.4L11.54 4.46M4.46 11.54L3.4 12.6"
        {...stroke}
      />
    </svg>
  );
}

export function DarkIcon() {
  return (
    <svg {...icon}>
      <path d="M13 9.5A5.5 5.5 0 0 1 6.5 3A5.5 5.5 0 1 0 13 9.5Z" {...stroke} />
    </svg>
  );
}
