// Shared by CSS variables, animation components, and both color themes.
export const theme = {
  light: {
    background: "#f8f7f4",
    surface: "#eeede8",
    surfaceRaised: "#fffefa",
    foreground: "#252522",
    muted: "#696963",
    border: "#deded6",
    accent: "#ed4c2d",
    accentContrast: "#ffffff",
  },
  dark: {
    background: "#20211e",
    surface: "#2d2e29",
    surfaceRaised: "#30312c",
    foreground: "#f3f1e9",
    muted: "#b8b8ad",
    border: "#45463f",
    accent: "#ff7354",
    accentContrast: "#20211e",
  },
  tokens: {
    "font-body": "Arial, Helvetica, sans-serif",
    "font-display": "Arial, Helvetica, sans-serif",
    "font-editorial": "Georgia, 'Times New Roman', serif",
    container: "92rem",
    "page-gutter": "clamp(1.25rem, 4.8vw, 5.5rem)",
    "section-space": "clamp(4.5rem, 8vw, 9rem)",
    radius: "0.65rem",
    "card-radius": "0.45rem",
    duration: "280ms",
    ease: "cubic-bezier(.2,.7,.2,1)",
    "ribbon-highlight": "#ffd2a8",
    "ribbon-shadow": "#811c13",
    "ribbon-width": "clamp(6rem, 18vw, 16rem)",
    "ribbon-nav-width": "1.75rem",
    "ribbon-divider-width": "2rem",
    "ribbon-service-width": "2.75rem",
    "ribbon-compact-lift": "-0.12rem",
    "ribbon-duration": "800ms",
    "ribbon-rest-rotation": "-8deg",
    "ribbon-hover-rotation": "4deg",
    "ribbon-hover-lift": "-0.45rem",
    "header-height": "clamp(7rem, 14svh, 9rem)",
  },
  motion: { duration: 0.65, distance: 22 },
  neural: {
    nodes: 176,
    connections: 5,
    signalPeriod: 6.5,
    maxPixelRatio: 1.5,
  },
};
function vars(values: Record<string, string>) {
  return Object.entries(values)
    .map(
      ([key, value]) =>
        `--${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}:${value}`,
    )
    .join(";");
}
export const themeCSS = `:root{${vars(theme.tokens)};${vars(theme.light)}}[data-theme="dark"]{${vars(theme.dark)}}`;
