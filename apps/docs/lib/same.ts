const PROPERTIES = [
  "color", "background-color", "background-image", "box-shadow", "opacity", "transform", "translate", "scale", "filter", "visibility",
  "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "border-top-width", "border-left-width",
  "outline-style", "outline-width", "outline-color", "outline-offset", "text-decoration-line", "text-decoration-color",
  "font-weight", "fill", "stroke", "width", "height",
];

// Drawn only when there is something to draw, so a clear outline or border doesn't count as a difference.
function look(el: Element, pseudo?: string) {
  const css = getComputedStyle(el, pseudo);
  if (pseudo && (css.content === "none" || css.content === "normal")) return "";
  const outlined = css.outlineStyle !== "none" && css.outlineWidth !== "0px";
  return PROPERTIES.map((name) => (name.startsWith("outline") && !outlined ? "" : css.getPropertyValue(name))).join("|");
}

/** Everything about how a cell looks, to tell whether two of them look the same. */
export const lookOf = (cell: Element) =>
  [cell.textContent, ...[...cell.querySelectorAll("*")].flatMap((el) => [look(el), look(el, "::before"), look(el, "::after")])].join("\n");
