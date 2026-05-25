import { ACCENT } from "../tokens";

export const OPPORTUNITIES_HERO = {
  heading: "Four ways to be part of the Noon ecosystem.",
  description:
    "Invest, sell, build, or partner with Noon. Pick the path that matches what you bring — funding, products, engineering, or distribution.",
  cta: { label: "Explore areas", href: "#areas" },
} as const;

export type OpportunityArea = {
  title: string;
  description: string;
  tags: string[];
  accent: string;
};

export const AREAS: OpportunityArea[] = [
  {
    title: "Invest",
    description:
      "Capital partnerships for projects with proven business logic, real users, and an operational base that can scale.",
    tags: ["Equity", "Revenue share", "Acquisition"],
    accent: ACCENT.blue,
  },
  {
    title: "Sellers",
    description:
      "Bring digital products, internal tools, or specialized systems to a network that values working software over polished demos.",
    tags: ["Direct", "Revenue share", "Distribution"],
    accent: ACCENT.orange,
  },
  {
    title: "Developers",
    description:
      "Engineering work on real production systems. Remote, project-based, with clear scope and explicit ownership of contributions.",
    tags: ["Project-based", "Remote", "Contributor agreement"],
    accent: ACCENT.teal,
  },
  {
    title: "Partners",
    description:
      "Operational partnerships for service delivery, infrastructure, or distribution channels where alignment matters more than scale.",
    tags: ["Revenue share", "Distribution", "Services", "Long-term"],
    accent: ACCENT.violet,
  },
];

export const HOW_IT_WORKS = {
  pill: "How it works",
  heading: "One contact route for all paths",
  description:
    "Every path uses the same intake form. Pick the closest category, describe what you bring, and Noon routes the request to the right conversation.",
  note: "If your case doesn't fit a category, send it as a general question. The review still happens — the routing just takes one extra step.",
} as const;
