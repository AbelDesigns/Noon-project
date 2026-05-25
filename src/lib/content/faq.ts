export type FAQItem = {
  question: string;
  answer: string;
};

// "Common questions" — appears on /about and /contact (same content).
export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How does Noon work?",
    answer:
      "Start with your idea in Maxwell or Contact. Noon reviews the first direction, refines it when needed, and then moves into proposal, payment activation, and phased delivery when the scope calls for it.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most projects move from scope to first working version in 4–8 weeks. Larger systems run in phases — each phase ships something usable before the next begins.",
  },
  {
    question: "What does code-first mean?",
    answer:
      "Every deliverable is real, ownable code in a repository you control. No proprietary editors, no platform lock-in, no fragile no-code dependencies.",
  },
  {
    question: "How is AI used in the process?",
    answer:
      "Maxwell handles scoping conversations and helps with first-pass architecture. Internal tools accelerate generation, but all production code is reviewed and validated by senior engineers.",
  },
  {
    question: "What types of projects do you build?",
    answer:
      "Internal tools, customer portals, platforms, automations, dashboards, integrations, and products that need a real codebase. We don't ship marketing sites built on no-code stacks.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Pricing depends on scope, phase structure, and ownership model. Routes are made explicit during the proposal step so you know what you're paying for before anything starts.",
  },
];
