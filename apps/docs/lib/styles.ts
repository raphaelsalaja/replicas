export const styles = {
  linear: { name: "Linear", url: "https://linear.app" },
  geist: { name: "Geist", url: "https://vercel.com/geist" },
  palermo: { name: "Palermo", url: "https://palermo.tryprofound.com" },
  cursor: { name: "Cursor", url: "https://cursor.com" },
  interfere: { name: "Interfere", url: "https://interfere.com" },
  clerk: { name: "Clerk", url: "https://clerk.com" },
  aave: { name: "Aave Pro", url: "https://pro.aave.com" },
  mintlify: { name: "Mintlify", url: "https://mintlify.com" },
  codex: { name: "Codex", url: "https://openai.com/codex" },
  kumo: { name: "Kumo", url: "https://kumo-ui.com" },
  shadcn: { name: "shadcn/ui", url: "https://ui.shadcn.com" },
} satisfies Record<string, { name: string; url: string }>;

export type StyleId = keyof typeof styles;
export type Theme = "light" | "dark";

export const defaultStyle: StyleId = "linear";

export const styleIds = Object.keys(styles) as StyleId[];

export const isStyleId = (value: string | undefined): value is StyleId =>
  value !== undefined && Object.hasOwn(styles, value);
