export const theme = {
  light: {
    background: "#f9fbfc",
    surface: "#eff4f6",
    surfaceRaised: "#ffffff",
    foreground: "#0a1a2c",
    muted: "#485e70",
    border: "#d6e0e6",
    accent: "#006957",
    accentContrast: "#ffffff",
  },
  dark: {
    background: "#07121f",
    surface: "#0e1d2e",
    surfaceRaised: "#112436",
    foreground: "#f4f9fe",
    muted: "#a8bbcb",
    border: "#253849",
    accent: "#66efca",
    accentContrast: "#04251e",
  },
  tokens: {
    "font-body": "var(--font-geist-sans), Arial, Helvetica, sans-serif",
    "font-display": "var(--font-body)",
    "font-editorial": "Georgia, 'Times New Roman', serif",
    "font-label": "var(--font-geist-mono), Consolas, monospace",
    container: "1350px",
    "page-gutter": "clamp(1.25rem, 3.125vw, 2.8125rem)",
    "section-space": "clamp(4.25rem, 7.2vw, 7rem)",
    radius: "1.125rem",
    "card-radius": "1.25rem",
    duration: "220ms",
    ease: "cubic-bezier(.2,.7,.2,1)",
    "header-height": "clamp(4.5rem, 6.3vw, 5.75rem)",
  },
};
function vars(values: Record<string, string>) {
  return Object.entries(values)
    .map(
      ([key, value]) =>
        "--" +
        key.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase()) +
        ":" +
        value,
    )
    .join(";");
}
export const themeCSS =
  ":root{" +
  vars(theme.tokens) +
  ";" +
  vars(theme.light) +
  '}[data-theme="dark"],.night{' +
  vars(theme.dark) +
  "}";
