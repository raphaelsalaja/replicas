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
  /** Where to look for text, icons and boxes when the part's own element doesn't hold them, such as the wrapper around a native select and its chevron. */
  frame?: { reference?: string; replica?: string };
  ignore?: string[];
};

export type Side = {
  url?: string;
  /** A page saved from a signed-in app, in .match/fidelity/pages/<style>/<page>-<theme>.json, opened instead of a url. */
  page?: string;
  /** The url needs no login, though the app does, such as a page on its public website. */
  public?: boolean;
  setup?: Step[];
};

export type Motion = {
  part: string;
  reference: Step[];
  replica: Step[];
  /** Closes the part again, so how it leaves is compared too. Only used with `recorded`. */
  close?: Step[];
  /** The name of a recording in fidelity/motion/<style>.json, made in the live app with `recordMotion`. Compared frame by frame. */
  recorded?: string;
  ignore?: string[];
};

/** One frame of a moving part: milliseconds, opacity, scale. */
export type Frame = [number, number, number];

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
  /** The font the live text is set in, when the replica can't ship it. How much room that text takes isn't verified. */
  foreignFont?: string;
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
  /** Draw at a true 2x scale, where a 0.5px border stays 0.5px. An emulated 2x rounds it up to 1px. */
  trueScale?: boolean;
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
  /** Boxes only: the colour already showing underneath, so a clear box and one filled to match its surface read the same. */
  behind?: string;
  /** Boxes only: the shadow of a layer laid over the whole box, which rings it as its own shadow would. */
  over?: string;
  /** Boxes only: the paint of a pseudo-element laid over the whole box, the same as a child that fills it. */
  layer?: Record<string, string>;
  /** Icons only: the svg source, so a replica can copy the exact shape. */
  svg?: string;
  /** Icons only: how much ink falls in each cell of a 12x12 grid over the drawn bounds, 0 to 9. */
  shape?: string;
};

export type Fingerprint = {
  box: Box;
  styles: Record<string, string>;
  pseudo: Record<string, Record<string, string>>;
  layout?: { children: number; text: boolean };
  fonts: string[];
  /** The page colour the component stands on. The replica is put on the same one before it is measured. */
  ground?: string;
  marks?: Mark[];
};

export type Animation = {
  property: string;
  duration: number;
  delay: number;
  easing: string;
  from: string;
  to: string;
  frames?: Frame[];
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
  pixels?: { ratio: number; size: string; patches?: { count: number; from: number[]; to: number[] } };
};
