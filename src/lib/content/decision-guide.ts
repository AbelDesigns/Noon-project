import { ACCENT } from "../tokens";

export type DecisionItem = {
  n: string;
  title: string;
  desc: string;
  accent: string;
};

export const DECISION_ITEMS: DecisionItem[] = [
  {
    n: "01",
    title: "You need Custom Development",
    desc: "when the business needs a new system, workflow, platform, product, or integration built around specific logic.",
    accent: ACCENT.blue,
  },
  {
    n: "02",
    title: "You need Upgrade",
    desc: "when the business needs a new system, workflow, platform, product, or integration built around specific logic.",
    accent: ACCENT.orange,
  },
  {
    n: "03",
    title: "You need Engineering Support",
    desc: "when the business needs technical capacity across software, hardware, infrastructure, or operational technology.",
    accent: ACCENT.teal,
  },
  {
    n: "04",
    title: "You need Business Technology Audit",
    desc: "when the symptoms are visible but the real bottleneck, priority, or implementation path needs diagnosis first.",
    accent: ACCENT.violet,
  },
];
