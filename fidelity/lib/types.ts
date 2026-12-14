export type Theme = "light" | "dark";

export type PseudoState = "hover" | "focus" | "focus-visible" | "focus-within" | "active";

export type Step =
  | { goto: string }
  | { click: string }
  | { hover: string }
  | { mouse: [number, number] }
  | { focus: string }
  | { tabTo: string }
  | { press: string }
  | { wait: number }
  | { waitFor: string }
  | { evaluate: string };

export type Part = {
  name: string;
  reference: string;
  replica: string;
  compareWidth?: boolean;
  ignore?: string[];
};

export type Side = {
  url?: string;
  setup?: Step[];
};

export type Motion = {
  part: string;
  reference: Step[];
  replica: Step[];
  ignore?: string[];
};

export type Target = {
  slug: string;
  state: string;
  reference: Side;
  replica?: Side;
  force?: PseudoState[];
  parts: Part[];
  motion?: Motion;
  themes?: Theme[];
  /** Keep the replica's own text instead of borrowing the reference's before capture. */
  keepText?: boolean;
};

export type ThemeSwitch =
  | { mode: "media" }
  | { mode: "steps"; light: Step[]; dark: Step[] }
  | { mode: "storage"; key: string; light: string; dark: string };

export type StyleTargets = {
  style: string;
  source: string;
  platform: "web" | "desktop";
  auth?: boolean;
  login?: string;
  env?: string[];
  proprietaryFonts?: string[];
  theme: ThemeSwitch;
  desktop?: { app: string; executable: string; args?: string[]; page?: string };
  targets: Target[];
};

export type Box = { width: number; height: number };

export type Mark = {
  kind: "text" | "icon" | "box";
  tag: string;
  text?: string;
  lines?: number;
  x: number | null;
  y: number | null;
  width: number;
  height: number;
  styles: Record<string, string>;
};

export type Fingerprint = {
  box: Box;
  styles: Record<string, string>;
  pseudo: Record<string, Record<string, string>>;
  layout?: { children: number; text: boolean };
  fonts: string[];
  marks?: Mark[];
};

export type Animation = {
  property: string;
  duration: number;
  delay: number;
  easing: string;
  from: string;
  to: string;
};

export type Capture = {
  style: string;
  slug: string;
  state: string;
  theme: Theme;
  source: string;
  capturedAt: string;
  parts: Record<string, Fingerprint | null>;
  motion?: Animation[];
  borrowed?: { borrowed: boolean; replica: number; reference: number };
};

export type Status = "Match" | "Differs" | "Not Verified";

export type Value = { property: string; reference: string; rebuild: string; status: Status };

export type Result = {
  style: string;
  slug: string;
  state: string;
  theme: Theme;
  status: "pass" | "differs" | "missing";
  values: Value[];
  pixels?: { ratio: number; size: string };
};
