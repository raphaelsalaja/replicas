import { useSyncExternalStore } from "react";
import { inspect, partName, toCss } from "./inspect";
import { conceptNote } from "./concept";
import { type StyleId, styles } from "./styles";

/** One cell of a grid, such as the small danger button. */
export type Version = { id: string; item: string; style: StyleId; title: string; labels: string[]; code: string; css: string };

let current: Version | undefined;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Says whether there was one to let go of.
export function pickVersion(version?: Version) {
  const had = Boolean(current);
  current = version;
  if (had || version) for (const listener of listeners) listener();
  return had;
}

export const getVersion = () => current;
export const useVersion = () => useSyncExternalStore(subscribe, getVersion, () => undefined);
export const usePickedVersion = (id: string) => useSyncExternalStore(subscribe, () => current?.id === id, () => false);

const seen = (el: Element) => el.getClientRects().length > 0 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });

// Every part in a cell with the values it really has, each written once.
export function cssOf(cell: Element, style: StyleId) {
  const parts = [...cell.querySelectorAll<HTMLElement>('[class*="ui-"]')].filter(seen);
  const rules = parts.map((el) => {
    const name = [...el.classList].find((own) => own.startsWith("ui-"));
    return `/* ${partName(el)} */\n.${name} {\n${toCss(inspect(el, style)).replace(/^/gm, "  ")}\n}`;
  });
  return [...new Set(rules)].join("\n\n");
}

export const versionPrompt = ({ style, title, labels, code, css }: Version, component: string, spec: string, concept?: boolean) => {
  const { name } = styles[style];
  const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  return [
    `# ${name} ${title}`,
    labels.length > 0 && labels.map((label) => `- ${label}`).join("\n"),
    concept && conceptNote(style, component),
    `Build only this version of ${concept ? `the ${name}-style` : `${name}'s`} ${component} in this project. Keep every value exact, and use the project's own component library for behaviour.`,
    `## Example\n\n\`\`\`tsx\n${code}\n\`\`\``,
    `## CSS\n\nThe values it has in the ${theme} theme, with the token each one comes from.\n\n\`\`\`css\n${css}\n\`\`\``,
    `The other theme, states and versions are in the full spec: ${spec}`,
  ]
    .filter(Boolean)
    .join("\n\n");
};
