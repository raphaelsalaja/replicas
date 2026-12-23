import type { StyleId } from "@/lib/styles";
import { styleTiles } from "./style-tiles";

export function StyleIcon({ id }: { id: StyleId }) {
  return <img className="style-icon" src={`data:image/svg+xml,${encodeURIComponent(styleTiles[id])}`} alt="" />;
}
