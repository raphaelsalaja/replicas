export const styles = {
  linear: { name: "Linear", url: "https://linear.app" },
  geist: { name: "Geist", url: "https://vercel.com/geist" },
  palermo: { name: "Palermo", url: "https://palermo.tryprofound.com" },
  cursor: { name: "Cursor", url: "https://cursor.com" },
  interfere: { name: "Interfere", url: "https://interfere.com" },
  clerk: { name: "Clerk", url: "https://clerk.com" },
  aave: { name: "Aave Pro", url: "https://pro.aave.com" },
  mintlify: { name: "Mintlify", url: "https://mintlify.design" },
  codex: { name: "Codex", url: "https://openai.com/codex" },
  kumo: { name: "Kumo", url: "https://kumo-ui.com" },
  notion: { name: "Notion", url: "https://www.notion.com" },
  lens: { name: "Lens", url: "https://developer.lens.xyz" },
  family: { name: "Family", url: "https://app.family.co" },
  shopify: { name: "Shopify", url: "https://admin.shopify.com" },
  stripe: { name: "Stripe", url: "https://dashboard.stripe.com" },
  visitors: { name: "Visitors", url: "https://visitors.now" },
  grok: { name: "Grok", url: "https://grok.com" },
  laravel: { name: "Laravel Cloud", url: "https://cloud.laravel.com" },
} satisfies Record<string, { name: string; url: string }>;

export type StyleId = keyof typeof styles;
export type Theme = "light" | "dark";

export const defaultStyle: StyleId = "linear";

export const styleIds = Object.keys(styles) as StyleId[];

export const isStyleId = (value: string | undefined): value is StyleId =>
  value !== undefined && Object.hasOwn(styles, value);

export const styledPath = (style: StyleId, path: string) => `/${style}${path === "/" ? "" : path}`;
