import { styleIds } from "@/lib/styles";

/** Every style's CSS, for pages that show more than one style. */
export function StyleSheets() {
  return styleIds.map((id) => <link key={id} rel="stylesheet" href={`/styles/${id}.css`} precedence="style" />);
}
