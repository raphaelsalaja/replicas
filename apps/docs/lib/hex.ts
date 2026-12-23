let context: CanvasRenderingContext2D | null | undefined;

// How Figma writes a colour: six digits, then the opacity when it isn't solid. Anything the browser can't read, or that
// isn't a colour, comes back as it was.
export function toHex(value: string) {
  if (!CSS.supports("color", value) || /^(currentcolor|var\()/i.test(value)) return value;
  context ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  if (!context) return value;
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
  const hex = [red, green, blue].map((part) => part.toString(16).padStart(2, "0")).join("").toUpperCase();
  return alpha === 255 ? hex : `${hex} ${Math.round(alpha / 2.55)}%`;
}
