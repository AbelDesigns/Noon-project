export const CONTACT_ASIDE = {
  pill: "Contact Noon",
  heading: "Tell us what you need.",
  description:
    "Use the form to send a structured request. The fields below help route your message to the right person on the first response.",
  cta: { label: "Start with Maxwell", href: "#" },
} as const;

export const HOW_IT_MOVES = [
  {
    n: "1",
    title: "Route",
    description:
      "Pick the closest request type so it reaches the right review path.",
  },
  {
    n: "2",
    title: "Review",
    description: "We usually respond within 1–2 business days.",
  },
  {
    n: "3",
    title: "Next step",
    description:
      "Noon replies with clarification, proposal direction, or direct guidance.",
  },
] as const;

export const OTHER_CHANNELS = [
  { label: "Email", href: "mailto:noon.message@gmail.com" },
  { label: "TikTok", href: "#" },
  { label: "LinkedIn", href: "#" },
] as const;

export const REQUEST_CATEGORIES = ["General Question", "Custom Development", "Upgrade", "Engineering Support", "Business Technology Audit"] as const;
export const SPECIFIC_ROUTES = ["General Question", "Project proposal", "Audit conversation", "Partnership"] as const;

export const PIPELINE_STATS = [
  {
    label: "PIPELINE SPEED",
    value: "3x Faster",
    description:
      "Maxwell's orchestration (GPT-4 + V0 + Opus) accelerates the generation of functional bases.",
  },
  {
    label: "DEVELOPMENT",
    value: "0% No-Code.",
    description:
      "All software is real code, eliminating dependencies on limited and fragile platforms.",
  },
  {
    label: "VALIDATION",
    value: "100% Human QA.",
    description:
      "Each line of AI-generated code is validated and refined by senior engineers before deployment.",
  },
] as const;
