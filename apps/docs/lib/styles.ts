export const styles = {
  linear: { name: "Linear" },
  geist: { name: "Geist" },
  palermo: { name: "Palermo" },
  cursor: { name: "Cursor" },
  codex: { name: "Codex" },
  interfere: { name: "Interfere" },
  github: { name: "GitHub" },
  stripe: { name: "Stripe" },
  supabase: { name: "Supabase" },
  resend: { name: "Resend" },
  raycast: { name: "Raycast" },
  notion: { name: "Notion" },
  figma: { name: "Figma" },
  dia: { name: "Dia" },
} satisfies Record<string, { name: string }>;

export type StyleId = keyof typeof styles;
export type Theme = "light" | "dark";

export const defaultStyle: StyleId = "linear";

export const isStyleId = (value: string | undefined): value is StyleId =>
  value !== undefined && value in styles;
