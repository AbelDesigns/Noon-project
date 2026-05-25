import type { SVGProps } from "react";

// Isometric server stack — used in About "Enterprise-ready" card.
export default function ServerIso(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {[0, 22, 44].map((dy) => (
        <g key={dy}>
          <path
            d={`M14 ${30 + dy} 48 ${14 + dy} 82 ${30 + dy} 48 ${46 + dy} Z`}
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
            fill="rgba(232,237,247,0.02)"
          />
          <path
            d={`M14 ${30 + dy} 14 ${36 + dy} 48 ${52 + dy} 48 ${46 + dy}`}
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d={`M82 ${30 + dy} 82 ${36 + dy} 48 ${52 + dy}`}
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx={32} cy={31 + dy} r="1" fill="currentColor" />
          <circle cx={37} cy={33.5 + dy} r="1" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
