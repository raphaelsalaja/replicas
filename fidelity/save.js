// Saves the page that's open, as it looks right now, to a file that can be measured offline. See "Saved pages" in README.md.
// Paste this into the browser's console on the real app, open whatever should be captured, then run: savePage("issues")
(() => {
  const absolute = (css, base) =>
    css.replace(/url\((['"]?)(?!data:|blob:|#|https?:)([^'")]+)\1\)/g, (whole, _quote, url) => {
      try {
        return `url("${new URL(url, base).href}")`;
      } catch {
        return whole;
      }
    });
  const rulesOf = (sheet) => {
    try {
      return [...sheet.cssRules].map((rule) => rule.cssText).join("\n");
    } catch {
      return null;
    }
  };
  // The written source is kept where there is one, because reading rules back rewrites some values.
  const textOf = async (sheet) => {
    const base = sheet.href ?? location.href;
    const rules = rulesOf(sheet);
    if (sheet.href) {
      try {
        return absolute(await (await fetch(sheet.href)).text(), base);
      } catch {
        return rules === null ? `@import url("${sheet.href}");` : absolute(rules, base);
      }
    }
    const own = sheet.ownerNode?.textContent?.trim();
    if (own) {
      const read = new CSSStyleSheet();
      read.replaceSync(own);
      if (read.cssRules.length === sheet.cssRules.length) return absolute(own, base);
    }
    return absolute(rules ?? "", base);
  };

  window.savePage = async (name) => {
    await document.fonts.ready;
    const css = [];
    for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets]) if (!sheet.disabled) css.push({ media: sheet.media?.mediaText ?? "", text: await textOf(sheet) });

    // What the markup alone doesn't hold is written onto a copy of it: scroll, typed values, focus and open layers.
    const notes = [];
    for (const el of document.querySelectorAll("html, html *")) {
      const note = (key, value) => {
        notes.push([el, `data-snap-${key}`]);
        el.setAttribute(`data-snap-${key}`, value);
      };
      if (el.scrollTop || el.scrollLeft) note("scroll", `${el.scrollLeft},${el.scrollTop}`);
      if (el === document.activeElement && el !== document.body) note("focus", el.matches(":focus-visible") ? "visible" : "pointer");
      if (el.matches("input, textarea")) {
        note("value", el.type === "password" || el.type === "hidden" ? "" : el.value);
        if (el.checked) note("checked", "");
      }
      if (el.matches("dialog:modal")) note("modal", "");
      if (el.matches(":popover-open")) note("popover", "");
    }
    const copy = document.documentElement.cloneNode(true);
    for (const [el, key] of notes) el.removeAttribute(key);
    for (const el of copy.querySelectorAll("script, style, noscript, link, meta, base, iframe, input[type=hidden]")) el.remove();

    const theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const file = new Blob([JSON.stringify({ name, url: location.href, at: new Date().toISOString(), size: [innerWidth, innerHeight, devicePixelRatio], html: copy.outerHTML, css })], { type: "application/json" });
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(file), download: `${name}-${theme}.json` });
    link.click();
    URL.revokeObjectURL(link.href);
    return `${link.download}, ${Math.round(file.size / 1024)} KB. Move it to .match/fidelity/pages/<style>/`;
  };
  // Every frame of a part as it opens and closes, for fidelity/motion/<style>.json. See "Recorded motion" in README.md.
  window.recordMotion = (name, selector) => {
    const frames = [];
    const start = performance.now();
    let on = true;
    let last;
    const tick = () => {
      // A part on its way out may already have lost what the selector looks for.
      const el = document.querySelector(selector) ?? (last?.isConnected ? last : undefined);
      if (el) {
        last = el;
        const { opacity, scale, transform } = getComputedStyle(el);
        const own = scale === "none" ? 1 : parseFloat(scale);
        frames.push([performance.now() - start, Number(opacity), new DOMMatrix(transform === "none" ? undefined : transform).a * own]);
      }
      if (on) requestAnimationFrame(tick);
    };
    tick();
    window.recordMotion.stop = () => {
      on = false;
      const moves = (i) => frames[i][1] !== frames[i - 1][1] || frames[i][2] !== frames[i - 1][2];
      // A pause of 200 ms or more parts the opening from the closing.
      const runs = [];
      for (let i = 1; i < frames.length; i++) {
        if (!moves(i)) continue;
        const run = runs.at(-1);
        if (run && frames[i][0] - frames[run[1]][0] < 200) run[1] = i;
        else runs.push([i - 1, i]);
      }
      const [open, close] = runs.map(([from, to]) =>
        frames.slice(from, to + 1).map(([t, opacity, scale]) => [Math.round((t - frames[from][0]) * 10) / 10, Math.round(opacity * 1e4) / 1e4, Math.round(scale * 1e5) / 1e5]),
      );
      return JSON.stringify({ [name]: { open, close } });
    };
    return "Recording. Open the part, wait, close it, then run recordMotion.stop().";
  };
  return 'Ready. Run savePage("a-name") or recordMotion("a-name", "a selector").';
})();
