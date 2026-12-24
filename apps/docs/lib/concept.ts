import { type StyleId, styles } from "./styles";

// Said wherever a component is shown or copied that isn't in the app it is styled after.
export const conceptNote = (style: StyleId, title: string) =>
  `A concept. We found no ${title} in ${styles[style].name}, so this one is designed in its style.`;
