export const styles = {
  linear: { name: "Linear" },
  geist: { name: "Geist" },
  palermo: { name: "Palermo" },
  cursor: { name: "Cursor" },
  interfere: { name: "Interfere" },
  clerk: { name: "Clerk" },
  aave: { name: "Aave Pro" },
  mintlify: { name: "Mintlify" },
  codex: { name: "Codex" },
} satisfies Record<string, { name: string }>;

export type StyleId = keyof typeof styles;
export type Theme = "light" | "dark";

export const defaultStyle: StyleId = "linear";

export const isStyleId = (value: string | undefined): value is StyleId =>
  value !== undefined && value in styles;
