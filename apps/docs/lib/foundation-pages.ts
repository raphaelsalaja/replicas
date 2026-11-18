export const foundationPages = {
  brand: { title: "Brand", subtitle: "How each brand writes its name, draws its logo and picks its colours." },
  colors: { title: "Colors", subtitle: "Every colour token in the style, as it resolves in the current theme." },
  typography: { title: "Typography", subtitle: "Typefaces, sizes, weights and line heights." },
  radius: { title: "Radius", subtitle: "Corner radii for controls, menus, dialogs and pills." },
  shadows: { title: "Shadows", subtitle: "Elevation and outline shadows for surfaces and popups." },
  motion: { title: "Motion", subtitle: "Easing curves, durations, keyframes and the transitions each component runs." },
};

export type FoundationSlug = keyof typeof foundationPages;

export const isFoundationSlug = (value: string): value is FoundationSlug => value in foundationPages;
