import { PROPERTIES, PSEUDO_PROPERTIES, probe } from "./lib/probe.ts";

const source = `(() => {
  const probe = ${probe.toString()};
  const options = { properties: ${JSON.stringify(PROPERTIES)}, pseudoProperties: ${JSON.stringify(PSEUDO_PROPERTIES)} };
  const capture = (parts) => Object.fromEntries(Object.entries(parts).map(([name, selector]) => {
    const [, css, pseudoElement] = selector.match(/^(.*?)(::before|::after)?$/);
    const el = document.querySelector(css);
    return [name, el ? { ...probe(el, { ...options, pseudoElement }), fonts: [] } : null];
  }));
  const entries = (window.__fidelity && window.__fidelity.entries) || [];
  window.__fidelity = {
    entries,
    capture,
    add(slug, state, theme, parts) {
      const captured = capture(parts);
      const index = entries.findIndex((entry) => entry.slug === slug && entry.state === state && entry.theme === theme);
      const entry = { slug, state, theme, source: location.href, capturedAt: new Date().toISOString(), parts: captured };
      if (index === -1) entries.push(entry); else entries[index] = entry;
      return Object.fromEntries(Object.entries(captured).map(([name, part]) => [name, part ? part.box : "not found"]));
    },
    dump: () => JSON.stringify(entries),
  };
  return true;
})()`;

process.stdout.write(`${source}\n`);
