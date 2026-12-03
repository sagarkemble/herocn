// Compatibility aliases for HeroUI v3.2.8, Apache-2.0.
// Source and attribution: reference/heroui/shared.md.
export const heroTheme = {
  "color-hero-primary-hover": "color-mix(in oklab, var(--primary) 90%, var(--primary-foreground) 10%)",
  "color-hero-default-hover": "color-mix(in oklab, var(--default) 96%, var(--default-foreground) 4%)",
  "color-hero-outline-hover": "color-mix(in srgb, var(--default) 60%, transparent)",
  "color-hero-danger-hover": "color-mix(in oklab, var(--destructive) 90%, var(--destructive-foreground) 10%)",
  "color-hero-danger-soft-hover": "color-mix(in oklab, var(--destructive) 20%, transparent)",
  "color-hero-field-hover": "color-mix(in oklab, var(--input) 90%, var(--foreground) 2%)",
  "color-hero-field-border-hover": "color-mix(in oklab, transparent 88%, var(--foreground) 10%)",
  "color-hero-field-border-focus": "color-mix(in oklab, transparent 74%, var(--foreground) 22%)",
  "color-hero-overlay": "var(--surface)",
  "color-hero-backdrop": "var(--hero-backdrop)",
  "shadow-hero-field": "var(--hero-field-shadow)",
  "shadow-hero-surface": "var(--hero-surface-shadow)",
  "shadow-hero-overlay": "var(--hero-overlay-shadow)",
};

const elevation = "0 2px 4px 0 rgb(0 0 0 / .04), 0 1px 2px 0 rgb(0 0 0 / .06), 0 0 1px 0 rgb(0 0 0 / .06)";
const noElevation = "0 0 0 0 transparent inset";

export const heroLight = {
  "ease-smooth": "ease",
  "hero-ease-out-quad": "cubic-bezier(.25, .46, .45, .94)",
  "hero-ease-out-fluid": "cubic-bezier(.32, .72, 0, 1)",
  "hero-ease-out-quart": "cubic-bezier(.165, .84, .44, 1)",
  "hero-backdrop": "rgb(0 0 0 / .5)",
  "hero-field-shadow": elevation,
  "hero-surface-shadow": elevation,
  "hero-overlay-shadow": "0 2px 8px 0 rgb(0 0 0 / .06), 0 -6px 12px 0 rgb(0 0 0 / .03), 0 14px 28px 0 rgb(0 0 0 / .08)",
  foreground: "var(--eclipse)",
  "card-foreground": "var(--foreground)",
  "popover-foreground": "var(--foreground)",
  "primary-foreground": "var(--snow)",
  "muted-foreground": "oklch(0.5517 0.0138 285.94)",
  segment: "white",
};

export const heroDark = {
  "hero-backdrop": "rgb(0 0 0 / .6)",
  "hero-field-shadow": noElevation,
  "hero-surface-shadow": noElevation,
  "hero-overlay-shadow": "0 0 1px 0 rgb(255 255 255 / .3) inset",
  background: "oklch(12% 0.005 285.823)",
  foreground: "var(--snow)",
  "card-foreground": "var(--foreground)",
  "popover-foreground": "var(--foreground)",
  "primary-foreground": "var(--snow)",
};
