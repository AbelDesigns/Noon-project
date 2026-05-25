import { ACCENT } from "../tokens";

export const ABOUT_HERO = {
  heading: "A technology development company built around real delivery.",
  description:
    "You have a business problem that needs software. We define exactly what to build, build it, and deliver it in code you own.",
  primaryCta: { label: "Start with Maxwell", href: "#" },
  secondaryCta: { label: "View services", href: "/" },
} as const;

export type ValueProp = {
  iconSrc: string;
  title: string;
  description: string;
  variant: "feature" | "compact" | "wide";
  accent: string;
  badge?: string;
};

// 5 cards in a 2-row grid:
// Row 1: Turn ambiguity (7 cols) | [Clear process + AI-accelerated stacked] (5 cols)
// Row 2: Enterprise-ready (6 cols) | Code ownership (6 cols)
export const VALUE_PROPS: ValueProp[] = [
  {
    iconSrc: "/figma/icons/icon-feature.svg",
    title: "Turn ambiguity into real delivery.",
    description:
      "Noon is for businesses that know they need software but aren't sure what to build first. We turn that starting point into a clear scope, then deliver it.",
    variant: "feature",
    accent: ACCENT.blue,
  },
  {
    iconSrc: "/figma/icons/icon-clear-process.svg",
    title: "Clear process",
    description:
      "From initial conversation to deployment, every step is transparent and audit-proof.",
    variant: "compact",
    accent: ACCENT.teal,
    badge: "Step 1/4",
  },
  {
    iconSrc: "/figma/icons/icon-ai.svg",
    title: "AI-accelerated",
    description:
      "Maxwell handles scoping, and our internal tool suite accelerates development without sacrificing human code quality.",
    variant: "compact",
    accent: ACCENT.violet,
    badge: "AI-powered",
  },
  {
    iconSrc: "/figma/icons/icon-enterprise.svg",
    title: "Enterprise-ready",
    description:
      "Built for scale, security, and long-term maintainability. Our designs use production architecture schemas designed for infinite loads.",
    variant: "wide",
    accent: ACCENT.orange,
  },
  {
    iconSrc: "/figma/icons/icon-ownership.svg",
    title: "Code ownership",
    description:
      "Ownership depends on the engagement model, while client data and full IP rights remain completely your properties since day one.",
    variant: "wide",
    accent: ACCENT.blue,
  },
];

export const LAUNCH_STEPS = [
  { n: "01", title: "Define project scope" },
  { n: "02", title: "Working software, not documentation" },
  { n: "03", title: "Explicit exclusions" },
  { n: "04", title: "Judgment, not blind execution" },
] as const;

export const TERMINAL_LINES = [
  { type: "command", text: "$ npx create-noon-app@latest init" },
  { type: "log", text: "→ [Maxwell AI] Analyzing system architecture requirements..." },
  {
    type: "muted",
    text: "Direction is defined and agreed before production code is written. Ambiguity is resolved at the start, not during development.",
  },
  { type: "success", text: "✔ Direction is defined and agreed before production code." },
  { type: "success", text: "✔ Core pipeline generated in workspace.json" },
  { type: "info", text: "🚀 Initializing git repository... Done." },
] as const;

export const OPERATING_STEPS = [
  {
    n: "01",
    title: "Start from the problem",
    description:
      "Most valuable conversations start with operational friction, not a stack wishlist.",
  },
  {
    n: "02",
    title: "Start from the problem",
    description:
      "The path becomes explicit enough to scope and deliver: internal system, product, workflow, or custom architecture.",
  },
  {
    n: "03",
    title: "Start from the problem",
    description:
      "AI compresses repetitive work but does not remove the need for architecture or product judgment.",
  },
] as const;

export const BOUNDARIES = [
  "No-code shortcuts that collapse when logic gets serious",
  "Generic marketplace for every kind of interest",
  "Product theater hiding weak delivery behind polish",
] as const;
