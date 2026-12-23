const icon = { viewBox: "0 0 16 16", fill: "none", "aria-hidden": true } as const;
const stroke = { stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function SunIcon() {
  return (
    <svg {...icon}>
      <circle cx="8" cy="8" r="2.75" {...stroke} />
      <path d="M8 1.75V2.75M8 13.25V14.25M1.75 8H2.75M13.25 8H14.25M3.58 3.58L4.29 4.29M11.71 11.71L12.42 12.42M3.58 12.42L4.29 11.71M11.71 4.29L12.42 3.58" {...stroke} />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg {...icon}>
      <path d="M13.5 9.6A5.75 5.75 0 1 1 6.4 2.5A4.6 4.6 0 0 0 13.5 9.6Z" {...stroke} />
    </svg>
  );
}

export function MoreIcon() {
  return (
    <svg {...icon}>
      <g fill="currentColor">
        <circle cx="8" cy="2" r="1.5" />
        <circle cx="8" cy="8" r="1.5" />
        <circle cx="8" cy="14" r="1.5" />
      </g>
    </svg>
  );
}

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

export function InfoIcon() {
  return (
    <svg {...icon}>
      <circle cx="8" cy="8" r="5.5" {...stroke} />
      <path d="M8 7.5V10.5M8 5.5V5.6" {...stroke} />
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

// A chevron whose line slides out on hover, see .pager-arrow.
export function PagerArrow() {
  return (
    <svg className="pager-arrow" viewBox="0 0 11 10" fill="none" aria-hidden>
      <rect y="4.25" width="10.5" height="1.5" rx="0.75" fill="currentColor" />
      <path d="M5.75 1L9.75 5L5.75 9" {...stroke} />
    </svg>
  );
}
