// Design tokens — accent colors per service/category
// Matches Figma variables for Custom Development / Upgrade / Engineering Support / Business Audit.

export const ACCENT = {
  blue: "#0155f0",
  orange: "#f0a127",
  teal: "#45dec4",
  violet: "#7c5cff",
  brand: "#1200c5", // Maxwell CTA background
} as const;

export type AccentName = keyof typeof ACCENT;
