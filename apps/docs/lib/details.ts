import { getFoundation, getTokens, type Token } from "./foundations";
import { getRecipe } from "./recipe";
import type { StyleId } from "./styles";

export type TokenSection = { title: string; tokens: Token[]; swatches?: boolean };

// The tokens a component's CSS uses, sorted the way the foundations are.
export async function getTokensUsed(style: StyleId, slug: string): Promise<TokenSection[]> {
  const [css, { colors, typography, radius, shadows, motion }, { resolved }] = await Promise.all([
    getRecipe(style, slug),
    getFoundation(style),
    getTokens(style),
  ]);
  const used = new Set([...css.matchAll(/var\((--[\w-]+)/g)].map(([, name]) => name));
  const pick = (tokens: Token[]) => tokens.filter(({ name }) => used.has(name)).map(resolved);
  const { families, sizes, weights, lineHeights, tracking } = typography;

  return [
    { title: "Colors", tokens: pick(colors.flatMap(({ tokens }) => tokens)), swatches: true },
    { title: "Typography", tokens: pick([...families, ...sizes, ...weights, ...lineHeights, ...tracking]) },
    { title: "Radius", tokens: pick(radius) },
    { title: "Shadows", tokens: pick(shadows) },
    { title: "Motion", tokens: pick([...motion.durations, ...motion.easings]) },
  ].filter(({ tokens }) => tokens.length > 0);
}
