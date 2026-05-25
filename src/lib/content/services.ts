import { ACCENT } from "../tokens";

export type Service = {
  title: string;
  description: string;
  bullets: [string, string];
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  accent: string;
  imagePosition: "left" | "right";
};

export const SERVICES: Service[] = [
  {
    title: "Custom Development",
    description:
      "New software built around your business logic, users, workflows, and operational constraints.",
    bullets: [
      "Best for internal tools, customer portals, platforms, automations, dashboards, and products that need a real codebase.",
      "Noon helps clarify the problem, shape the scope, and turn the work into production-minded software.",
    ],
    ctaLabel: "Discuss custom development",
    imageSrc: "/figma/card-custom-dev.svg",
    imageAlt: "Isometric stacked cubes",
    accent: ACCENT.blue,
    imagePosition: "right",
  },
  {
    title: "Upgrade",
    description:
      "Improve an existing website or product surface when the current version is underperforming, unclear, or dated.",
    bullets: [
      "Use this when you already have something live and need a stronger version, not a vague redesign request.",
      "The existing Upgrade flow remains available as the structured starting point for this service.",
    ],
    ctaLabel: "Open Upgrade",
    imageSrc: "/figma/card-upgrade.svg",
    imageAlt: "Isometric cube with arrow",
    accent: ACCENT.orange,
    imagePosition: "left",
  },
  {
    title: "Engineering Support",
    description:
      "Technical support capacity for software, hardware, infrastructure, and technology operations.",
    bullets: [
      "Support can involve one person or several, depending on the need and scope.",
      "Engagements may be remote, on-site, or hybrid. Physical interventions are handled by request and availability.",
    ],
    ctaLabel: "Open Upgrade",
    imageSrc: "/figma/card-engineering-support.svg",
    imageAlt: "Wireframe headphones",
    accent: ACCENT.teal,
    imagePosition: "right",
  },
  {
    title: "Business Technology Audit",
    description:
      "A diagnostic review of the business technology and operational setup before deciding what should change.",
    bullets: [
      "Best when the problem is real but the right technical move is not yet clear.",
      "The audit looks at technology, operations, constraints, and practical next steps. It uses the general contact route.",
    ],
    ctaLabel: "Request an audit conversation",
    imageSrc: "/figma/card-audit.svg",
    imageAlt: "Clipboard with checkmarks",
    accent: ACCENT.violet,
    imagePosition: "left",
  },
];
