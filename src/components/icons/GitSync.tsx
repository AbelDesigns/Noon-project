import type { SVGProps } from "react";

// Git sync / branching illustration — About "Code ownership" card.
export default function GitSync(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx="20" cy="20" r="5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="20" cy="76" r="5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="76" cy="48" r="5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M20 25v46" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M20 30c0 12 10 18 56 18"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M20 66c0-12 10-18 56-18"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="m69 41 7 7-7 7M76 41l-7 7 7 7"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
