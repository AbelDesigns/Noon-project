import type { SVGProps } from "react";

// Isometric house-stack illustration — Opportunities "How it works" section.
export default function EcosystemHouse(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 405 343"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M82 61 202.5 1 323 61 202.5 121 82 61Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M82 61V181L202.5 241V121L82 61Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M323 61V181L202.5 241V121L323 61Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M121 79V199M162 99V219M243 99V219M284 79V199"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M82 181V255L202.5 315M323 181V255L202.5 315"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        opacity="0.6"
      />
      <path
        d="m0 220 120 70M405 220l-120 70"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
